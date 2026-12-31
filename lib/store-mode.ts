export type StoreMode = "retail" | "wholesale";

export const STORE_MODES: StoreMode[] = ["retail", "wholesale"];
export const DEFAULT_STORE_MODE: StoreMode = "retail";
export const STORE_MODE_STORAGE_KEY = "vanaspati-store-mode";

export const PHONE_DISPLAY = "+91 76793 55609";
export const PHONE_TEL = "+917679355609";
export const WHATSAPP_NUMBER = "917679355609";
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export const WHOLESALE_MOQ = 25;

export function isStoreMode(value: unknown): value is StoreMode {
  return value === "retail" || value === "wholesale";
}

export function whatsappLink(message?: string) {
  return message ? `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}` : WHATSAPP_BASE_URL;
}

export type SizeCode = "S" | "M" | "L";

export const RETAIL_SIZES: { code: SizeCode; label: string; height: string; multiplier: number }[] = [
  { code: "S", label: "Small", height: "1–2 ft", multiplier: 0.8 },
  { code: "M", label: "Medium", height: "2–3 ft", multiplier: 1 },
  { code: "L", label: "Large", height: "3–4 ft", multiplier: 1.5 },
];

export function plantHasSizeOptions(plantType: string) {
  return plantType.startsWith("Grafted") || plantType.startsWith("Air Layered");
}

export function retailUnitPrice(basePrice: number, size?: SizeCode) {
  const multiplier = RETAIL_SIZES.find((option) => option.code === size)?.multiplier ?? 1;
  return Math.round((basePrice * multiplier) / 10) * 10;
}

export function sizeDescription(size?: SizeCode) {
  const option = RETAIL_SIZES.find((entry) => entry.code === size);
  return option ? `${option.label}, ${option.height}` : "Standard";
}

export const WHOLESALE_TIERS = [
  { label: "25–49", multiplier: 0.82 },
  { label: "50–99", multiplier: 0.76 },
  { label: "100–499", multiplier: 0.7 },
  { label: "500+", multiplier: 0.64 },
];

export function wholesaleTierPrice(basePrice: number, multiplier: number) {
  return Math.round((basePrice * multiplier) / 5) * 5;
}

export const TRANSPORT_OPTIONS = ["Rail", "Lorry", "Full Truckload"] as const;
export type TransportOption = (typeof TRANSPORT_OPTIONS)[number];

export type OrderLine = {
  key: string;
  plantId: string;
  name: string;
  botanical: string;
  stockStatus?: string;
  size?: SizeCode;
  unitPrice: number;
  quantity: number;
};

export const formatINR = (value: number) => value.toLocaleString("en-IN");

export function buildRetailMessage(
  lines: OrderLine[],
  customer: { name: string; pin: string; address: string },
) {
  const items = lines
    .map((line) => `• ${line.quantity}x ${line.name} (${sizeDescription(line.size)}) – ₹${formatINR(line.unitPrice * line.quantity)}`)
    .join("\n");
  const subtotal = lines.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0);

  return [
    "*NEW RETAIL ORDER — THE VANASPATI CO.*",
    "",
    items,
    "",
    `*Estimated Subtotal:* ₹${formatINR(subtotal)} (+ Ventilated PVC Packing & Courier)`,
    "",
    `*Customer:* ${customer.name}`,
    `*PIN Code:* ${customer.pin}`,
    `*Address:* ${customer.address}`,
    "",
    "Please confirm plant availability & share the final total with UPI details.",
  ].join("\n");
}

export function buildWholesaleMessage(
  lines: OrderLine[],
  buyer: { name: string; state: string; pin: string; transport: string },
) {
  const items = lines.map((line) => `• ${line.quantity}x ${line.name}`).join("\n");
  const totalPlants = lines.reduce((sum, line) => sum + line.quantity, 0);

  return [
    "*NEW WHOLESALE INDENT — THE VANASPATI CO.*",
    "",
    items,
    "",
    `*Total Plants:* ${totalPlants}`,
    `*Buyer / Firm:* ${buyer.name}`,
    `*Location / PIN:* ${buyer.state} / ${buyer.pin}`,
    `*Transport Pref:* ${buyer.transport}`,
    "",
    "Please confirm stock, freight estimate & payment details.",
  ].join("\n");
}

export const MODE_COPY = {
  retail: {
    announcement: ["Home Garden & Single Plants", "Pan-India Ventilated Courier"],
    heroBadge: "Direct from Habra Nursery",
    heroHeading: "Healthy Grafted Fruit Plants for Your Home Garden.",
    heroBody:
      "Hand-picked grafted and air-layered fruit plants for terraces, balconies, and backyard gardens. Order a single plant, packed in ventilated boxes and couriered across India.",
    heroPrimaryCta: "Shop Home Garden Plants",
    bagLabel: "Order Bag",
    navOrderLabel: "Quick Order",
    floatingLabel: "Plant Care & Order Desk",
    addLabel: "Add to Bag",
    drawerTitle: "Your Order Bag",
    whatsappGreeting: "Hi The Vanaspati Co., I would like help choosing fruit plants for my home garden.",
    catalogueEyebrow: "Home Garden Selection",
    catalogueTitleFeatured: "Featured Garden Favourites",
    catalogueTitleFull: "Choose Plants for Your Garden",
    catalogueCountFeatured: "8 popular varieties, ship from a single plant",
  },
  wholesale: {
    announcement: ["B2B Direct Nursery Supply: Commercial Fruit Trees & Rare Grafted Mother Cultivars", `MOQ: ${WHOLESALE_MOQ}+ Units`],
    heroBadge: "Direct-To-Farm Wholesale Propagation",
    heroHeading: "India's Premium Wholesale Nursery for Grafted Fruit Plants.",
    heroBody:
      "Direct from master growers. 300+ rare and commercial varieties engineered for maximum yield, high orchard viability, and elite architectural landscaping.",
    heroPrimaryCta: "Chat on WhatsApp",
    bagLabel: "Draft Indent",
    navOrderLabel: "Submit Indent Sheet",
    floatingLabel: "Wholesale Desk",
    addLabel: "Add to Indent",
    drawerTitle: "Draft Wholesale Indent",
    whatsappGreeting: "Hi The Vanaspati Co., I want to inquire about fruit plant bulk wholesale rates.",
    catalogueEyebrow: "Curated Commercial Selection",
    catalogueTitleFeatured: "Featured Best Sellers",
    catalogueTitleFull: "Select Cultivars for Quote",
    catalogueCountFeatured: "8 high-demand varieties for commercial buyers",
  },
} as const;
