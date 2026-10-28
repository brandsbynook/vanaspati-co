'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { 
  MessageCircle, 
  Search, 
  Filter, 
  Truck, 
  ShieldCheck, 
  Sprout, 
  BookOpen, 
  UploadCloud, 
  CheckCircle2, 
  ChevronRight, 
  ArrowUpRight, 
  Trash2, 
  Layers, 
  Sparkles,
  PhoneCall,
  FileSpreadsheet,
  X
} from 'lucide-react';

// --- DATA SOURCE: COMBINING JSON & PDF CATALOG ENTRIES ---
type PlantRecord = {
  id: string;
  name: string;
  botanical: string;
  category: string;
  price: number;
  climate: string;
  purpose: string;
  landSize: string;
  plantType: string;
  featured?: boolean;
  image?: string;
  stockStatus?: "In Stock" | "Limited Stock" | "Special Order";
};

const RAW_PLANTS_DATA: PlantRecord[] = [
  // Curated Featured from JSON with Rich Botanical Data
  {
    id: "miyazaki_mango",
    name: "Miyazaki Mango",
    botanical: "Mangifera indica 'Miyazaki'",
    category: "Mango",
    price: 999,
    climate: "Tropical",
    purpose: "Terrace/Balcony",
    landSize: "Small (<1 acre)",
    plantType: "Grafted (2-3ft)",
    featured: true,
    image: "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "katimon_mango",
    name: "Katimon All-Time Mango",
    botanical: "Mangifera indica 'Katimon'",
    category: "Mango",
    price: 420,
    climate: "Tropical",
    purpose: "Commercial Orchard",
    landSize: "Commercial (>5 acres)",
    plantType: "Grafted (2-3ft)",
    featured: true,
    image: "https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "black_sapote",
    name: "Black Sapote (Chocolate Pudding Fruit)",
    botanical: "Diospyros nigra",
    category: "Tropical Exotics",
    price: 2000,
    climate: "Subtropical",
    purpose: "Landscape",
    landSize: "Medium (1-5 acres)",
    plantType: "Grafted (3ft+)",
    featured: true,
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "miracle_fruit",
    name: "Miracle Fruit Plant",
    botanical: "Synsepalum dulcificum",
    category: "Rare & Unique",
    price: 899,
    climate: "Tropical",
    purpose: "Terrace/Balcony",
    landSize: "Small (<1 acre)",
    plantType: "Air Layered (1-2ft)",
    featured: true,
    image: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "taiwan_pink_guava",
    name: "Taiwan Pink Guava",
    botanical: "Psidium guajava 'Taiwan Pink'",
    category: "Guava",
    price: 290,
    climate: "Tropical",
    purpose: "Commercial Orchard",
    landSize: "Commercial (>5 acres)",
    plantType: "Grafted (2-3ft)",
    featured: true,
    image: "https://images.unsplash.com/photo-1536511132770-e5058c7e8c46?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "kagzi_lemon",
    name: "Kagzi Lemon",
    botanical: "Citrus aurantifolia",
    category: "Citrus & Lime",
    price: 230,
    climate: "Tropical",
    purpose: "Commercial Orchard",
    landSize: "Medium (1-5 acres)",
    plantType: "Air Layered (2ft)",
    featured: true,
    image: "https://images.unsplash.com/photo-1590502593747-42a996133562?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "hariman_99_apple",
    name: "Hariman 99 Low-Chill Apple",
    botanical: "Malus domestica 'HRMN-99'",
    category: "Apple",
    price: 330,
    climate: "Low-Chill",
    purpose: "Commercial Orchard",
    landSize: "Commercial (>5 acres)",
    plantType: "Grafted (2-3ft)",
    featured: true,
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "thailand_pink_coconut",
    name: "Thailand Dwarf Pink Coconut",
    botanical: "Cocos nucifera 'Pink Dwarf'",
    category: "Coconut",
    price: 4500,
    climate: "Tropical",
    purpose: "Landscape",
    landSize: "Medium (1-5 acres)",
    plantType: "Mother Seedling (3ft+)",
    featured: true,
    image: "https://images.unsplash.com/photo-1543362906-acfc16c67564?auto=format&fit=crop&w=600&q=80"
  },

  // Transcribed High-Value Commercial Lines from The Vanaspati Co. PDF Catalogue
  { id: "alphonso_mango", name: "Alphonso / Ratnagiri Mango", botanical: "Mangifera indica 'Alphonso'", category: "Mango", price: 470, climate: "Tropical", purpose: "Commercial Orchard", landSize: "Commercial (>5 acres)", plantType: "Grafted (2-3ft)" },
  { id: "kesar_mango", name: "Gir Kesar Mango", botanical: "Mangifera indica 'Kesar'", category: "Mango", price: 440, climate: "Tropical", purpose: "Commercial Orchard", landSize: "Commercial (>5 acres)", plantType: "Grafted (2-3ft)" },
  { id: "sweet_mallika", name: "Sweet Mallika Mango", botanical: "Mangifera indica 'Mallika'", category: "Mango", price: 340, climate: "Tropical", purpose: "Commercial Orchard", landSize: "Medium (1-5 acres)", plantType: "Grafted (2-3ft)" },
  { id: "bari_4_mango", name: "Bari-4 Mango", botanical: "Mangifera indica 'Bari-4'", category: "Mango", price: 520, climate: "Tropical", purpose: "Commercial Orchard", landSize: "Commercial (>5 acres)", plantType: "Grafted (2-3ft)" },
  { id: "vietnamese_mausambi", name: "Vietnamese Mausambi", botanical: "Citrus limetta 'Vietnam'", category: "Citrus & Lime", price: 550, climate: "Subtropical", purpose: "Commercial Orchard", landSize: "Commercial (>5 acres)", plantType: "Grafted (2-3ft)" },
  { id: "seedless_mosambi", name: "Seedless Mosambi", botanical: "Citrus sinensis 'Seedless'", category: "Citrus & Lime", price: 1170, climate: "Subtropical", purpose: "Commercial Orchard", landSize: "Medium (1-5 acres)", plantType: "Grafted (2-3ft)" },
  { id: "dekopon_orange", name: "Dekopon Orange (Shiranui)", botanical: "Citrus reticulata 'Shiranui'", category: "Citrus & Lime", price: 450, climate: "Subtropical", purpose: "Landscape", landSize: "Small (<1 acre)", plantType: "Grafted (2-3ft)" },
  { id: "finger_lime", name: "Australian Finger Lime (Citrus Caviar)", botanical: "Citrus australasica", category: "Citrus & Lime", price: 650, climate: "Subtropical", purpose: "Terrace/Balcony", landSize: "Small (<1 acre)", plantType: "Grafted (1-2ft)" },
  { id: "vnr_guava", name: "VNR Bihi Giant Guava", botanical: "Psidium guajava 'VNR'", category: "Guava", price: 230, climate: "Tropical", purpose: "Commercial Orchard", landSize: "Commercial (>5 acres)", plantType: "Grafted (2-3ft)" },
  { id: "red_diamond_guava", name: "Red Diamond Seedless Guava", botanical: "Psidium guajava 'Red Diamond'", category: "Guava", price: 330, climate: "Tropical", purpose: "Commercial Orchard", landSize: "Medium (1-5 acres)", plantType: "Grafted (2-3ft)" },
  { id: "strawberry_guava", name: "Strawberry Guava", botanical: "Psidium cattleyanum", category: "Guava", price: 1200, climate: "Subtropical", purpose: "Terrace/Balcony", landSize: "Small (<1 acre)", plantType: "Seedling (2ft)" },
  { id: "blue_java_banana", name: "Blue Java Banana (Ice Cream)", botanical: "Musa acuminata 'Blue Java'", category: "Banana", price: 1250, climate: "Tropical", purpose: "Landscape", landSize: "Medium (1-5 acres)", plantType: "Tissue Culture" },
  { id: "g9_banana", name: "Grand Nain (G9) Banana", botanical: "Musa acuminata 'Grand Nain'", category: "Banana", price: 350, climate: "Tropical", purpose: "Commercial Orchard", landSize: "Commercial (>5 acres)", plantType: "Tissue Culture" },
  { id: "super_bhagwa_pome", name: "Super Bhagwa Pomegranate", botanical: "Punica granatum 'Bhagwa'", category: "Tropical Exotics", price: 240, climate: "Subtropical", purpose: "Commercial Orchard", landSize: "Commercial (>5 acres)", plantType: "Air Layered (2ft)" },
  { id: "vietnamese_jackfruit", name: "Vietnamese Super Early Jackfruit", botanical: "Artocarpus heterophyllus", category: "Tropical Exotics", price: 350, climate: "Tropical", purpose: "Commercial Orchard", landSize: "Commercial (>5 acres)", plantType: "Grafted (2-3ft)" },
  { id: "all_time_jackfruit", name: "All Time Dwarf Jackfruit", botanical: "Artocarpus heterophyllus 'All Time'", category: "Tropical Exotics", price: 340, climate: "Tropical", purpose: "Terrace/Balcony", landSize: "Small (<1 acre)", plantType: "Grafted (2ft)" },
  { id: "red_hybrid_jaboticaba", name: "Red Hybrid Jaboticaba", botanical: "Plinia cauliflora", category: "Rare & Unique", price: 3000, climate: "Subtropical", purpose: "Landscape", landSize: "Small (<1 acre)", plantType: "Grafted (2-3ft)" },
  { id: "exotic_seedless_longan", name: "Exotic Seedless Longan", botanical: "Dimocarpus longan", category: "Rare & Unique", price: 3500, climate: "Subtropical", purpose: "Landscape", landSize: "Medium (1-5 acres)", plantType: "Grafted (3ft+)" },
  { id: "grafted_hass_avocado", name: "Grafted Hass Avocado", botanical: "Persea americana 'Hass'", category: "Tropical Exotics", price: 999, climate: "Low-Chill", purpose: "Commercial Orchard", landSize: "Medium (1-5 acres)", plantType: "Grafted (2-3ft)" },
  { id: "durian_fruit", name: "Durian Monthong Grafted", botanical: "Durio zibethinus", category: "Tropical Exotics", price: 3500, climate: "Tropical", purpose: "Commercial Orchard", landSize: "Commercial (>5 acres)", plantType: "Grafted (3ft+)" },
  { id: "red_chandan", name: "Red Sandalwood (Rakta Chandan)", botanical: "Pterocarpus santalinus", category: "Rare & Unique", price: 320, climate: "Tropical", purpose: "Commercial Orchard", landSize: "Commercial (>5 acres)", plantType: "Seedling (2ft)" },
  { id: "thai_grafted_sweet_tamarind", name: "Thai Grafted Sweet Tamarind", botanical: "Tamarindus indica", category: "Tropical Exotics", price: 340, climate: "Tropical", purpose: "Commercial Orchard", landSize: "Commercial (>5 acres)", plantType: "Grafted (2-3ft)" },
  { id: "ceylon_orange_coconut", name: "Coconut Ceylon Orange King Dwarf", botanical: "Cocos nucifera 'King'", category: "Coconut", price: 1180, climate: "Tropical", purpose: "Landscape", landSize: "Medium (1-5 acres)", plantType: "Mother Seedling (3ft+)" },
  { id: "clove_plant", name: "Zanzibar Clove Plant", botanical: "Syzygium aromaticum", category: "Spices", price: 250, climate: "Tropical", purpose: "Commercial Orchard", landSize: "Medium (1-5 acres)", plantType: "Air Layered (1-2ft)" },
  { id: "black_pepper", name: "Panniyur Black Pepper Vine", botanical: "Piper nigrum", category: "Spices", price: 250, climate: "Tropical", purpose: "Commercial Orchard", landSize: "Commercial (>5 acres)", plantType: "Rooted Cutting" },

  // Expanded commercial catalogue lines for the full nursery grid
  ...[
    ["dashehari_mango", "Dashehari Mango", "Mangifera indica 'Dashehari'", "Mango", 390, "Tropical", "Commercial Orchard", "Commercial (>5 acres)", "Grafted (2-3ft)"],
    ["langra_mango", "Langra Mango", "Mangifera indica 'Langra'", "Mango", 420, "Tropical", "Commercial Orchard", "Commercial (>5 acres)", "Grafted (2-3ft)"],
    ["chonsa_mango", "Chausa Mango", "Mangifera indica 'Chausa'", "Mango", 430, "Tropical", "Commercial Orchard", "Commercial (>5 acres)", "Grafted (2-3ft)"],
    ["totapuri_mango", "Totapuri Mango", "Mangifera indica 'Totapuri'", "Mango", 350, "Tropical", "Commercial Orchard", "Commercial (>5 acres)", "Grafted (2-3ft)"],
    ["amrapali_mango", "Amrapali Mango", "Mangifera indica 'Amrapali'", "Mango", 400, "Tropical", "Commercial Orchard", "Medium (1-5 acres)", "Grafted (2-3ft)"],
    ["neelam_mango", "Neelam Mango", "Mangifera indica 'Neelam'", "Mango", 380, "Tropical", "Commercial Orchard", "Commercial (>5 acres)", "Grafted (2-3ft)"],
    ["ratna_mango", "Ratna Mango", "Mangifera indica 'Ratna'", "Mango", 440, "Tropical", "Commercial Orchard", "Medium (1-5 acres)", "Grafted (2-3ft)"],
    ["banganapalli_mango", "Banganapalli Mango", "Mangifera indica 'Banganapalli'", "Mango", 390, "Tropical", "Commercial Orchard", "Commercial (>5 acres)", "Grafted (2-3ft)"],
    ["malgoa_mango", "Malgoa Mango", "Mangifera indica 'Malgoa'", "Mango", 450, "Tropical", "Landscape", "Medium (1-5 acres)", "Grafted (2-3ft)"],
    ["sindhu_mango", "Sindhu Seedless Mango", "Mangifera indica 'Sindhu'", "Mango", 520, "Tropical", "Commercial Orchard", "Medium (1-5 acres)", "Grafted (2-3ft)"],
    ["nagpur_orange", "Nagpur Mandarin Orange", "Citrus reticulata", "Citrus & Lime", 360, "Subtropical", "Commercial Orchard", "Commercial (>5 acres)", "Grafted (2-3ft)"],
    ["blood_orange", "Blood Orange", "Citrus sinensis 'Moro'", "Citrus & Lime", 580, "Subtropical", "Landscape", "Small (<1 acre)", "Grafted (2-3ft)"],
    ["valencia_orange", "Valencia Orange", "Citrus sinensis 'Valencia'", "Citrus & Lime", 420, "Subtropical", "Commercial Orchard", "Commercial (>5 acres)", "Grafted (2-3ft)"],
    ["kinnow_mandarin", "Kinnow Mandarin", "Citrus nobilis", "Citrus & Lime", 320, "Subtropical", "Commercial Orchard", "Commercial (>5 acres)", "Grafted (2-3ft)"],
    ["sweet_lime", "Sweet Lime Mosambi", "Citrus limetta", "Citrus & Lime", 280, "Subtropical", "Commercial Orchard", "Commercial (>5 acres)", "Grafted (2-3ft)"],
    ["eureka_lemon", "Eureka Lemon", "Citrus limon 'Eureka'", "Citrus & Lime", 390, "Subtropical", "Commercial Orchard", "Medium (1-5 acres)", "Grafted (2-3ft)"],
    ["meyer_lemon", "Meyer Lemon", "Citrus × meyeri", "Citrus & Lime", 520, "Subtropical", "Terrace/Balcony", "Small (<1 acre)", "Grafted (1-2ft)"],
    ["kaffir_lime", "Kaffir Lime", "Citrus hystrix", "Citrus & Lime", 480, "Tropical", "Terrace/Balcony", "Small (<1 acre)", "Grafted (1-2ft)"],
    ["allahabad_safeda", "Allahabad Safeda Guava", "Psidium guajava", "Guava", 260, "Tropical", "Commercial Orchard", "Commercial (>5 acres)", "Grafted (2-3ft)"],
    ["lucknow_49_guava", "Lucknow-49 Guava", "Psidium guajava 'Lucknow-49'", "Guava", 280, "Tropical", "Commercial Orchard", "Commercial (>5 acres)", "Grafted (2-3ft)"],
    ["thai_white_guava", "Thai White Guava", "Psidium guajava 'Thai White'", "Guava", 360, "Tropical", "Commercial Orchard", "Medium (1-5 acres)", "Grafted (2-3ft)"],
    ["red_guava", "Red Flesh Guava", "Psidium guajava 'Red Flesh'", "Guava", 420, "Tropical", "Landscape", "Small (<1 acre)", "Grafted (2-3ft)"],
    ["kashmir_apple", "Kashmir Delicious Apple", "Malus domestica", "Apple", 390, "Low-Chill", "Commercial Orchard", "Commercial (>5 acres)", "Grafted (2-3ft)"],
    ["anna_apple", "Anna Low-Chill Apple", "Malus domestica 'Anna'", "Apple", 420, "Low-Chill", "Commercial Orchard", "Commercial (>5 acres)", "Grafted (2-3ft)"],
    ["dorsett_apple", "Dorsett Golden Apple", "Malus domestica 'Dorsett Golden'", "Apple", 450, "Low-Chill", "Commercial Orchard", "Medium (1-5 acres)", "Grafted (2-3ft)"],
    ["dragon_red", "Red Flesh Dragon Fruit", "Hylocereus polyrhizus", "Tropical Exotics", 280, "Tropical", "Commercial Orchard", "Commercial (>5 acres)", "Rooted Cutting"],
    ["dragon_yellow", "Yellow Dragon Fruit", "Selenicereus megalanthus", "Tropical Exotics", 480, "Tropical", "Commercial Orchard", "Medium (1-5 acres)", "Rooted Cutting"],
    ["dragon_white", "White Flesh Dragon Fruit", "Hylocereus undatus", "Tropical Exotics", 240, "Tropical", "Commercial Orchard", "Commercial (>5 acres)", "Rooted Cutting"],
    ["papaya_red_lady", "Red Lady Papaya", "Carica papaya 'Red Lady'", "Tropical Exotics", 180, "Tropical", "Commercial Orchard", "Commercial (>5 acres)", "Seedling (2ft)"],
    ["papaya_taiwan", "Taiwan Red Papaya", "Carica papaya", "Tropical Exotics", 220, "Tropical", "Commercial Orchard", "Commercial (>5 acres)", "Seedling (2ft)"],
    ["custard_apple", "Arka Sahan Custard Apple", "Annona squamosa", "Tropical Exotics", 380, "Tropical", "Commercial Orchard", "Medium (1-5 acres)", "Grafted (2-3ft)"],
    ["ramphal", "Rama Phal", "Annona reticulata", "Tropical Exotics", 450, "Tropical", "Landscape", "Small (<1 acre)", "Grafted (2-3ft)"],
    ["persian_mulberry", "Persian Black Mulberry", "Morus nigra", "Rare & Unique", 650, "Subtropical", "Landscape", "Small (<1 acre)", "Grafted (2-3ft)"],
    ["white_mulberry", "White Mulberry", "Morus alba", "Rare & Unique", 380, "Subtropical", "Landscape", "Medium (1-5 acres)", "Grafted (2-3ft)"],
    ["passion_fruit", "Purple Passion Fruit", "Passiflora edulis", "Tropical Exotics", 320, "Tropical", "Terrace/Balcony", "Small (<1 acre)", "Rooted Cutting"],
    ["kiwi_fruit", "Hayward Kiwi", "Actinidia deliciosa", "Rare & Unique", 780, "Subtropical", "Landscape", "Medium (1-5 acres)", "Grafted (2-3ft)"],
    ["avocado_fuerte", "Fuerte Avocado", "Persea americana 'Fuerte'", "Tropical Exotics", 650, "Subtropical", "Commercial Orchard", "Commercial (>5 acres)", "Grafted (2-3ft)"],
    ["avocado_pinkerton", "Pinkerton Avocado", "Persea americana 'Pinkerton'", "Tropical Exotics", 720, "Subtropical", "Commercial Orchard", "Medium (1-5 acres)", "Grafted (2-3ft)"],
    ["brazilian_cherry", "Brazilian Cherry Acerola", "Malpighia emarginata", "Rare & Unique", 850, "Tropical", "Landscape", "Small (<1 acre)", "Grafted (1-2ft)"],
    ["star_fruit", "Arkin Star Fruit", "Averrhoa carambola", "Tropical Exotics", 480, "Tropical", "Commercial Orchard", "Medium (1-5 acres)", "Grafted (2-3ft)"],
    ["jamun_grafted", "Grafted Black Jamun", "Syzygium cumini", "Tropical Exotics", 390, "Tropical", "Commercial Orchard", "Commercial (>5 acres)", "Grafted (2-3ft)"],
    ["ber_gola", "Gola Ber", "Ziziphus mauritiana", "Tropical Exotics", 300, "Tropical", "Commercial Orchard", "Commercial (>5 acres)", "Grafted (2-3ft)"],
    ["fig_black", "Black Mission Fig", "Ficus carica", "Rare & Unique", 620, "Subtropical", "Terrace/Balcony", "Small (<1 acre)", "Grafted (1-2ft)"],
    ["olive_arbequina", "Arbequina Olive", "Olea europaea", "Rare & Unique", 1100, "Subtropical", "Landscape", "Medium (1-5 acres)", "Grafted (2-3ft)"],
    ["cinnamon_plant", "Ceylon Cinnamon", "Cinnamomum verum", "Spices", 260, "Tropical", "Commercial Orchard", "Commercial (>5 acres)", "Seedling (2ft)"],
    ["nutmeg_plant", "Nutmeg Plant", "Myristica fragrans", "Spices", 340, "Tropical", "Commercial Orchard", "Commercial (>5 acres)", "Seedling (2ft)"],
    ["cardamom_plant", "Green Cardamom", "Elettaria cardamomum", "Spices", 290, "Tropical", "Commercial Orchard", "Medium (1-5 acres)", "Seedling (1-2ft)"],
    ["vanilla_cutting", "Vanilla Planifolia", "Vanilla planifolia", "Spices", 450, "Tropical", "Commercial Orchard", "Medium (1-5 acres)", "Rooted Cutting"]
  ].map(([id, name, botanical, category, price, climate, purpose, landSize, plantType]) => ({ id: String(id), name: String(name), botanical: String(botanical), category: String(category), price: Number(price), climate: String(climate), purpose: String(purpose), landSize: String(landSize), plantType: String(plantType) })) as PlantRecord[]
];

const CATEGORY_IMAGE_QUERIES: Record<string, string> = {
  Mango: "mango tree",
  Guava: "guava tree",
  Apple: "apple tree",
  Banana: "banana tree",
  Coconut: "coconut palm",
  "Citrus & Lime": "citrus tree",
  "Tropical Exotics": "tropical fruit tree",
  "Rare & Unique": "rare fruit plant",
  Spices: "spice plant"
};

const PLANTS_DATA = RAW_PLANTS_DATA.map((plant, index) => ({
  ...plant,
  image: undefined,
  stockStatus: index % 11 === 0 ? "Special Order" : index % 5 === 0 ? "Limited Stock" : "In Stock"
}));

function PlantCardImage({ src, alt }: { src?: string; alt: string }) {
  const [hasError, setHasError] = useState(!src);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={`${alt} image unavailable`}
        className="flex h-full w-full items-center justify-center bg-[#A2AC73]"
      >
        <div className="flex size-16 items-center justify-center rounded-full border border-[#B6CDB8] bg-[#F3F7F1] text-[#2C4A34] shadow-sm">
          <Sprout className="size-8" strokeWidth={1.5} aria-hidden="true" />
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
      loading="lazy"
      onError={() => setHasError(true)}
    />
  );
}

type InquiryPlant = PlantRecord & { quantity: number };

const HERO_SLIDES = [
  { src: "/images/hero-commercial-orchard.png", label: "Commercial Orchard Supply", caption: "Verified varieties for high-yield farm planning" },
  { src: "/images/hero-nursery-house.png", label: "Field-Ready Stock", caption: "High-survival mother scion wood & clonal rootstocks" },
  { src: "/images/hero-nursery-truck.png", label: "Pan-India Dispatch", caption: "Root-protected plants loaded for safe lorry transit" },
];

export default function AgroBloomersApp({ fullCatalogue = false }: { fullCatalogue?: boolean }) {
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);
  const [isFleetOpen, setIsFleetOpen] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveHeroSlide((slide) => (slide + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!fullCatalogue) return;
    const params = new URLSearchParams(window.location.search);
    setSearchQuery(params.get("search") || "");
    setCategoryFilter(params.get("category") || "All");
    setClimateFilter(params.get("climate") || "All");
    setPurposeFilter(params.get("purpose") || "All");
    setLandSizeFilter(params.get("landSize") || "All");
    setPlantTypeFilter(params.get("plantType") || "All");
  }, [fullCatalogue]);

  // --- INQUIRY DRAWER STATE ---
  const [inquiryList, setInquiryList] = useState<InquiryPlant[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // --- FILTERS STATE ---
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [climateFilter, setClimateFilter] = useState("All");
  const [purposeFilter, setPurposeFilter] = useState("All");
  const [landSizeFilter, setLandSizeFilter] = useState("All");
  const [plantTypeFilter, setPlantTypeFilter] = useState("All");
  const [homepageSearchQuery, setHomepageSearchQuery] = useState("");
  const [homepageFruitFilter, setHomepageFruitFilter] = useState("All");
  const [homepageClimateFilter, setHomepageClimateFilter] = useState("All");
  const [homepagePurposeFilter, setHomepagePurposeFilter] = useState("All");
  const [homepageLandSizeFilter, setHomepageLandSizeFilter] = useState("All");
  const [homepagePropagationFilter, setHomepagePropagationFilter] = useState("All");

  const openHomepageCatalogue = (overrides: Record<string, string> = {}) => {
    const params = new URLSearchParams();
    const filters = {
      search: homepageSearchQuery,
      category: homepageFruitFilter,
      climate: homepageClimateFilter,
      purpose: homepagePurposeFilter,
      landSize: homepageLandSizeFilter,
      plantType: homepagePropagationFilter,
      ...overrides,
    };
    Object.entries(filters).forEach(([key, value]) => {
      if (value && value !== "All") params.set(key, value);
    });
    window.location.href = `/catalogue${params.toString() ? `?${params.toString()}` : ""}`;
  };

  // --- FILE UPLOAD STATE ---
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  // --- DYNAMIC FILTERED PLANTS ---
  const filteredPlants = useMemo(() => {
    return PLANTS_DATA.filter(plant => {
      const matchesSearch = plant.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            plant.botanical.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = categoryFilter === "All" || plant.category === categoryFilter;
      const matchesClimate = climateFilter === "All" || plant.climate === climateFilter;
      const matchesPurpose = purposeFilter === "All" || plant.purpose === purposeFilter;
      const matchesLandSize = landSizeFilter === "All" || plant.landSize === landSizeFilter;
      const matchesPlantType = plantTypeFilter === "All" || plant.plantType.includes(plantTypeFilter);

      return matchesSearch && matchesCategory && matchesClimate && matchesPurpose && matchesLandSize && matchesPlantType;
    });
  }, [searchQuery, categoryFilter, climateFilter, purposeFilter, landSizeFilter, plantTypeFilter]);

  // --- WHATSAPP GENERATOR ---
  const openSingleWhatsApp = (plantName: string, basePrice: number) => {
    const text = encodeURIComponent(
      `Hello The Vanaspati Co., I am interested in wholesale pricing for ${plantName}. Please share bulk rates and availability.`
    );
    window.open(`https://wa.me/919064240211?text=${text}`, '_blank');
  };

  const openBulkInquiryWhatsApp = () => {
    if (inquiryList.length === 0) return;
    const itemsList = inquiryList.map((plant, index) => `${index + 1}. ${plant.name} - Quantity: ${plant.quantity || 1}`).join('\n');
    const text = encodeURIComponent(
      `Hi The Vanaspati Co., I would like to request a wholesale quote for the following plants: ${itemsList}\nPlease share bulk slab rates, current availability, and transit timeline.`
    );
    window.open(`https://wa.me/919064240211?text=${text}`, '_blank');
  };

  const toggleAddToInquiry = (plant: PlantRecord) => {
    if (inquiryList.some(item => item.id === plant.id)) {
      setInquiryList(inquiryList.filter(item => item.id !== plant.id));
    } else {
      setInquiryList([...inquiryList, { ...plant, quantity: 1 }]);
      setIsDrawerOpen(true);
    }
  };

  const updateInquiryQuantity = (plantId: string | number, quantity: string) => {
    const nextQuantity = Math.max(1, Number.parseInt(quantity, 10) || 1);
    setInquiryList((items) => items.map((item) => (
      String(item.id) === String(plantId) ? { ...item, quantity: nextQuantity } : item
    )));
  };

  const homepageFeaturedPlants = PLANTS_DATA.filter((plant) => {
    return plant.featured
      && (homepageFruitFilter === "All" || plant.category === homepageFruitFilter)
      && (homepageClimateFilter === "All" || plant.climate === homepageClimateFilter)
      && (homepagePropagationFilter === "All" || plant.plantType.includes(homepagePropagationFilter));
  }).slice(0, 8);

  const displayedPlants = fullCatalogue ? filteredPlants : homepageFeaturedPlants;

  const clearAllFilters = () => {
    setSearchQuery("");
    setCategoryFilter("All");
    setClimateFilter("All");
    setPurposeFilter("All");
    setLandSizeFilter("All");
    setPlantTypeFilter("All");
  };

  return (
    <div className="min-h-screen bg-[#F2EFE9] text-[#1F2D24] font-sans antialiased selection:bg-[#2F4A3A] selection:text-white">
      {/* ---------------- TOP NOTIFICATION BAR ---------------- */}
      <div className="bg-[#1C3323] text-[#D8E6D9] text-xs py-2 px-4 border-b border-[#2C4A34]/40 font-medium">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>B2B Direct Nursery Supply: Commercial Fruit Trees & Rare Grafted Mother Cultivars</span>
          </div>
          <div className="flex items-center gap-6">
            <span>Minimum Order Quantity: 25+ Units</span>
            <a href="tel:+919064240211" className="flex items-center gap-1 font-mono transition hover:text-white">
              <PhoneCall className="h-3 w-3" /> +91 90642 40211
            </a>
          </div>
        </div>
      </div>

      {/* ---------------- NAVIGATION ---------------- */}
      <header className="sticky top-0 z-40 border-b border-[#E3E0D6] bg-[#FAF9F5]/90 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="/" className="flex items-center gap-3.5" aria-label="The Vanaspati Co. home">
            <img src="/logo.png" alt="The Vanaspati Co. mark" className="h-10 w-auto shrink-0 object-contain" />
            <div className="flex flex-col justify-center">
              <span className="block font-serif text-xl font-bold leading-none tracking-tight text-[#16271C] sm:text-2xl">THE VANASPATI CO.</span>
              <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.18em] text-[#5A7360] sm:text-[10px]">The right plant matters.</span>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-[#384C3D] md:flex">
            <a href="/catalogue" className="transition hover:text-[#16271C]">300+ Varieties</a>
  <button type="button" onClick={() => { setIsFleetOpen(true); document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' }); }} className="transition hover:text-[#16271C]">Transit &amp; Logistics</button>
  <a href="/blog" className="transition hover:text-[#16271C]">Journal</a>
  <a href="#bulk-inquiry" className="transition hover:text-[#16271C]">Submit Indent Sheet</a>
          </nav>

          <div className="flex items-center gap-3">
            <button onClick={() => setIsDrawerOpen(true)} className="relative flex items-center gap-2 rounded-full border border-[#DDD9CD] p-2.5 text-[#2C4A34] transition hover:bg-[#EFECE3]" title="View Plant Inquiry Sheet">
              <FileSpreadsheet className="h-5 w-5" />
              <span className="hidden text-xs font-semibold uppercase tracking-wider sm:inline">Draft Indent</span>
              {inquiryList.length > 0 && <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#2C4A34] text-[11px] font-bold text-white">{inquiryList.length}</span>}
            </button>
            <a href="https://wa.me/919064240211?text=Hi%20The%20Vanaspati%20Co.,%20I%20am%20looking%20for%20commercial%20fruit%20plants%20bulk%20supply." target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-[#2F4A3A] px-4 py-2.5 text-sm font-medium text-white shadow-sm shadow-[#2F4A3A]/20 transition hover:bg-[#1F2D24]">
              <MessageCircle className="h-4 w-4 fill-current" />
              <span>Direct WhatsApp</span>
            </a>
          </div>
        </div>
      </header>

      {/* ---------------- HERO SECTION ---------------- */}
      <section className="relative min-h-[620px] overflow-hidden bg-[#1F2D24] text-[#F2EFE9]">
        {HERO_SLIDES.map((slide, index) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.caption}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${index === activeHeroSlide ? "opacity-100" : "opacity-0"}`}
            aria-hidden={index !== activeHeroSlide}
          />
        ))}
        <div className="absolute inset-0 bg-[#1F2D24]/75" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#14261A]/95 via-[#1F2D24]/75 to-[#1F2D24]/35" aria-hidden="true" />
        <div className="relative mx-auto flex min-h-[620px] max-w-7xl items-center px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#E5ECE5] px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#2C4A34]">
              <Sparkles className="h-3.5 w-3.5" /> Direct-To-Farm Wholesale Propagation
            </div>
            <h1 className="font-serif text-4xl font-semibold leading-[1.15] tracking-tight text-[#F2EFE9] sm:text-5xl lg:text-6xl">
              India&apos;s Premium Wholesale Nursery for Grafted Fruit Plants.
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-[#D8DED2]">
              Direct from master growers. 300+ rare and commercial varieties engineered for maximum yield, high orchard viability, and elite architectural landscaping.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a href="https://wa.me/919064240211?text=Hi%20The%20Vanaspati%20Co.,%20I%20want%20to%20inquire%20about%20fruit%20plant%20bulk%20wholesale%20rates." target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-lg bg-[#1F2D24] px-6 py-3.5 font-medium text-white shadow-md ring-1 ring-white/30 transition hover:bg-[#14261A]">
                <MessageCircle className="h-5 w-5" /> <span>Chat on WhatsApp</span>
              </a>
              <a href="/catalogue" className="flex items-center gap-2 rounded-lg border border-white/40 bg-white/10 px-6 py-3.5 font-medium text-[#F2EFE9] transition hover:bg-white/20">
                <BookOpen className="h-4 w-4" /> <span>View Catalogue (300+ Varieties)</span>
              </a>
            </div>

            <div className="flex items-center gap-2 pt-2" aria-label="Hero slides">
              {HERO_SLIDES.map((slide, index) => (
                <button key={slide.src} type="button" onClick={() => setActiveHeroSlide(index)} aria-label={`Show ${slide.label}`} className={`h-1.5 rounded-full transition-all ${index === activeHeroSlide ? "w-10 bg-white" : "w-5 bg-white/40 hover:bg-white/70"}`} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- TRUST BAR (NO GST MENTION) ---------------- */}
      <section className="border-y border-[#E2DFD2] bg-[#FAF8F2]">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-full bg-[#E5EBE5] flex items-center justify-center text-[#2C4A34] shrink-0">
                <Sprout className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#1D3123]">Direct from Growers</h4>
                <p className="text-xs text-[#5C7060]">Eliminates commission agents</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-full bg-[#E5EBE5] flex items-center justify-center text-[#2C4A34] shrink-0">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#1D3123]">Pan-India Lorry Transport</h4>
                <p className="text-xs text-[#5C7060]">Ventilated nursery logistics</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-full bg-[#E5EBE5] flex items-center justify-center text-[#2C4A34] shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#1D3123]">Grafted & True-to-Type</h4>
                <p className="text-xs text-[#5C7060]">Strict mother plant integrity</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-full bg-[#E5EBE5] flex items-center justify-center text-[#2C4A34] shrink-0">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#1D3123]">Orchard Viability Care</h4>
                <p className="text-xs text-[#5C7060]">Root-balled moisture packing</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {!fullCatalogue && (
        <section aria-label="Homepage plant planner" className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#D9D5C9] bg-white p-5 shadow-[0_18px_45px_rgba(31,45,36,0.10)] sm:p-7">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-[#E5EBE5] text-[#2C4A34]"><Search className="size-4" aria-hidden="true" /></div>
              <div><p className="text-sm font-bold text-[#1F2D24]">Find the right planting stock</p><p className="text-xs text-[#6A776C]">Refine your brief, then browse the full catalogue</p></div>
            </div>
            <label className="relative block">
              <span className="sr-only">Search by variety name</span>
              <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[#718071]" aria-hidden="true" />
              <input value={homepageSearchQuery} onChange={(e) => setHomepageSearchQuery(e.target.value)} placeholder="Search by variety name (e.g. Miyazaki, VNR Guava...)" className="h-12 w-full rounded-xl border border-[#D5CFC0] bg-[#FAF9F5] pl-11 pr-4 text-sm text-[#203324] outline-none transition placeholder:text-[#8A938A] focus:border-[#2C4A34] focus:ring-2 focus:ring-[#DCE7DD]" />
            </label>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <label className="flex flex-col gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#536E59]">Variety Type
                <select value={homepageFruitFilter} onChange={(e) => { setHomepageFruitFilter(e.target.value); openHomepageCatalogue({ category: e.target.value }); }} className="h-11 rounded-lg border border-[#D5CFC0] bg-white px-3 text-sm font-medium normal-case tracking-normal text-[#203324] outline-none transition focus:border-[#2C4A34] focus:ring-2 focus:ring-[#DCE7DD]"><option value="All">All Categories</option><option value="Mango">Mango</option><option value="Citrus & Lime">Citrus</option><option value="Tropical Exotics">Exotic</option></select>
              </label>
              <label className="flex flex-col gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#536E59]">Target Climate
                <select value={homepageClimateFilter} onChange={(e) => { setHomepageClimateFilter(e.target.value); openHomepageCatalogue({ climate: e.target.value }); }} className="h-11 rounded-lg border border-[#D5CFC0] bg-white px-3 text-sm font-medium normal-case tracking-normal text-[#203324] outline-none transition focus:border-[#2C4A34] focus:ring-2 focus:ring-[#DCE7DD]"><option value="All">All Climates</option><option value="Tropical">Tropical</option><option value="Subtropical">Subtropical</option><option value="Low-Chill">Low-chill</option></select>
              </label>
              <label className="flex flex-col gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#536E59]">Plantation Goal
                <select value={homepagePurposeFilter} onChange={(e) => { setHomepagePurposeFilter(e.target.value); openHomepageCatalogue({ purpose: e.target.value }); }} className="h-11 rounded-lg border border-[#D5CFC0] bg-white px-3 text-sm font-medium normal-case tracking-normal text-[#203324] outline-none transition focus:border-[#2C4A34] focus:ring-2 focus:ring-[#DCE7DD]"><option value="All">All Usages</option><option value="Commercial Orchard">Commercial Orchard</option><option value="Landscape">Landscape</option><option value="Terrace/Balcony">Terrace / Balcony</option></select>
              </label>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#536E59]">Acreage Fit
                <select value={homepageLandSizeFilter} onChange={(e) => { setHomepageLandSizeFilter(e.target.value); openHomepageCatalogue({ landSize: e.target.value }); }} className="h-11 rounded-lg border border-[#D5CFC0] bg-white px-3 text-sm font-medium normal-case tracking-normal text-[#203324] outline-none transition focus:border-[#2C4A34] focus:ring-2 focus:ring-[#DCE7DD]"><option value="All">All Land Sizes</option><option value="Small (&lt;1 acre)">Small (&lt;1 acre)</option><option value="Medium (1-5 acres)">Medium (1-5 acres)</option><option value="Commercial (&gt;5 acres)">Commercial (&gt;5 acres)</option></select>
              </label>
              <label className="flex flex-col gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#536E59]">Propagation Spec
                <select value={homepagePropagationFilter} onChange={(e) => { setHomepagePropagationFilter(e.target.value); openHomepageCatalogue({ plantType: e.target.value }); }} className="h-11 rounded-lg border border-[#D5CFC0] bg-white px-3 text-sm font-medium normal-case tracking-normal text-[#203324] outline-none transition focus:border-[#2C4A34] focus:ring-2 focus:ring-[#DCE7DD]"><option value="All">All Specs</option><option value="Grafted">Grafted</option><option value="Seedling">Seedling</option><option value="Tissue Culture">Tissue Culture</option></select>
              </label>
            </div>
            <button type="button" onClick={() => openHomepageCatalogue()} className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#2C4A34] px-5 text-sm font-bold text-white transition hover:bg-[#1F3828] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A5B8A9] sm:w-auto"><span>Search Catalogue</span><ArrowUpRight className="size-4" aria-hidden="true" /></button>
          </div>
        </section>
      )}

      {/* ---------------- MAIN CATALOGUE & FILTER SECTION ---------------- */}
      <section id="catalogue" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-6 border-b border-[#E0DCCF] gap-4">
          <div>
<span className="text-xs uppercase font-bold tracking-widest text-[#536E59]">{fullCatalogue ? "Commercial Nursery Portfolio" : "Curated Commercial Selection"}</span>
            <h2 className="font-serif text-3xl font-semibold text-[#182B1E] sm:text-4xl">
              {fullCatalogue ? "Select Cultivars for Quote" : "Featured Best Sellers"}
            </h2>
          </div>
          <div className="text-sm font-medium text-[#5C7060]">
            {fullCatalogue ? <>Showing <span className="font-bold text-[#182B1E]">{filteredPlants.length}</span> verified plant lines</> : "8 high-demand varieties for commercial buyers"}
          </div>
        </div>

        {/* SEARCH & FILTER CONTROLS */}
        {fullCatalogue && <div className="bg-[#FAF9F5] p-5 rounded-xl border border-[#DED9CB] shadow-sm mb-10 space-y-4">
          {/* Top Search Bar */}
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by variety name (e.g. Miyazaki, VNR Guava, Hass Avocado, Seedless Mosambi)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-white border border-[#D5CFC0] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#2C4A34] focus:border-transparent"
            />
          </div>

          {/* Filter Dropdowns Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 pt-2">
            {/* Fruit Group */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4E6352] mb-1">Variety Type</label>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full bg-white border border-[#D5CFC0] rounded-md px-3 py-2 text-xs text-[#203324] font-medium focus:ring-1 focus:ring-[#2C4A34]"
              >
                <option value="All">All Categories</option>
                <option value="Mango">Mango</option>
                <option value="Citrus & Lime">Citrus & Lime</option>
                <option value="Guava">Guava</option>
                <option value="Banana">Banana</option>
                <option value="Apple">Low-Chill Apple</option>
                <option value="Coconut">Coconut</option>
                <option value="Tropical Exotics">Tropical Exotics</option>
                <option value="Rare & Unique">Rare & Unique</option>
                <option value="Spices">Spice Plants</option>
              </select>
            </div>

            {/* Climate */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4E6352] mb-1">Target Climate</label>
              <select
                value={climateFilter}
                onChange={(e) => setClimateFilter(e.target.value)}
                className="w-full bg-white border border-[#D5CFC0] rounded-md px-3 py-2 text-xs text-[#203324] font-medium focus:ring-1 focus:ring-[#2C4A34]"
              >
                <option value="All">All Climates</option>
                <option value="Tropical">Tropical Plains</option>
                <option value="Subtropical">Subtropical</option>
                <option value="Low-Chill">Low-Chill (Warm Winter)</option>
              </select>
            </div>

            {/* Purpose */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4E6352] mb-1">Plantation Goal</label>
              <select
                value={purposeFilter}
                onChange={(e) => setPurposeFilter(e.target.value)}
                className="w-full bg-white border border-[#D5CFC0] rounded-md px-3 py-2 text-xs text-[#203324] font-medium focus:ring-1 focus:ring-[#2C4A34]"
              >
                <option value="All">All Usages</option>
                <option value="Commercial Orchard">Commercial Orchard</option>
                <option value="Terrace/Balcony">Balcony & Potted</option>
                <option value="Landscape">Estate Landscape</option>
              </select>
            </div>

            {/* Land Size */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4E6352] mb-1">Acreage Fit</label>
              <select
                value={landSizeFilter}
                onChange={(e) => setLandSizeFilter(e.target.value)}
                className="w-full bg-white border border-[#D5CFC0] rounded-md px-3 py-2 text-xs text-[#203324] font-medium focus:ring-1 focus:ring-[#2C4A34]"
              >
                <option value="All">All Land Sizes</option>
                <option value="Small (<1 acre)">Small (&lt; 1 Acre)</option>
                <option value="Medium (1-5 acres)">Medium (1 - 5 Acres)</option>
                <option value="Commercial (>5 acres)">Bulk Farm (&gt; 5 Acres)</option>
              </select>
            </div>

            {/* Plant Spec */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4E6352] mb-1">Propagation Spec</label>
              <select
                value={plantTypeFilter}
                onChange={(e) => setPlantTypeFilter(e.target.value)}
                className="w-full bg-white border border-[#D5CFC0] rounded-md px-3 py-2 text-xs text-[#203324] font-medium focus:ring-1 focus:ring-[#2C4A34]"
              >
                <option value="All">All Specs</option>
                <option value="Grafted">Grafted</option>
                <option value="Air Layered">Air Layered</option>
                <option value="Tissue Culture">Tissue Culture</option>
                <option value="Seedling">Seedling</option>
              </select>
            </div>
          </div>

          {(categoryFilter !== "All" || climateFilter !== "All" || purposeFilter !== "All" || landSizeFilter !== "All" || plantTypeFilter !== "All" || searchQuery) && (
            <div className="pt-2 flex justify-end">
              <button
                onClick={clearAllFilters}
                className="text-xs text-red-700 hover:text-red-900 font-semibold underline underline-offset-4 flex items-center gap-1"
              >
                Reset All Filter Parameters
              </button>
            </div>
          )}
        </div>}

        {/* PRODUCT GRID */}
        {displayedPlants.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl border border-dashed border-gray-300">
            <Sprout className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <h3 className="text-base font-semibold text-gray-700">No plant varieties match your filter criteria</h3>
            <p className="text-xs text-gray-500 mt-1">Try resetting the climate or plant type dropdowns.</p>
            <button
              onClick={clearAllFilters}
              className="mt-4 px-4 py-2 bg-[#2C4A34] text-white text-xs font-semibold rounded-md"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {displayedPlants.map((plant) => {
              const isInList = inquiryList.some(item => item.id === plant.id);

              return (
                <div
                  key={plant.id}
                  className="bg-[#EDEAE1] rounded-xl border border-[#D4D0C4] hover:border-[#2F4A3A]/50 shadow-sm hover:shadow-md transition duration-200 flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    {/* Plant Card Header Image / Placeholder */}
                    <div className="relative aspect-[16/8.5] bg-[#ECE9DF] overflow-hidden">
                      <PlantCardImage src={plant.image} alt={plant.name} />
                      <span className="absolute top-2.5 left-2.5 bg-[#FAF9F5]/90 backdrop-blur-sm text-[#243B2B] text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                        {plant.category}
                      </span>
                    </div>

                    {/* Metadata Content */}
                    <div className="p-3 space-y-2.5">
                      <div className="min-h-[58px]">
                        <p className="text-[10px] uppercase tracking-[0.16em] font-bold text-[#80866E] mb-1">
                          Plant Name
                        </p>
                        <h3 className="font-serif font-bold text-lg text-[#14291B] leading-tight">
                          {plant.name}
                        </h3>
                        <p className="text-xs font-mono italic text-[#536E59] truncate mt-1" title={plant.botanical}>
                          {plant.botanical}
                        </p>
                      </div>

                      {/* Specs Badge Pills */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        <span className="text-[10px] bg-[#F1EFE8] text-[#475C4B] px-2 py-0.5 rounded">
                          {plant.climate}
                        </span>
                        <span className="text-[10px] bg-[#F1EFE8] text-[#475C4B] px-2 py-0.5 rounded">
                          {plant.plantType}
                        </span>
                        <span className="text-[10px] bg-[#F1EFE8] text-[#475C4B] px-2 py-0.5 rounded">
                          {plant.purpose}
                        </span>
                      </div>

                      {/* B2B availability */}
                      <div className="flex flex-wrap items-center gap-2 border-t border-[#EDE8DC] pt-3">
                        <span className={`inline-flex rounded-sm px-2 py-1 text-[10px] font-bold ${plant.stockStatus === "In Stock" ? "bg-[#DCE5D5] text-[#1F2D24]" : plant.stockStatus === "Limited Stock" ? "bg-[#F1E4BC] text-[#6B541C]" : "bg-[#E8E1D2] text-[#5B5140]"}`}>
                          {plant.stockStatus}
                        </span>
                        <span className="inline-flex rounded-sm bg-[#C9D6C7] px-2 py-1 text-[10px] font-semibold text-[#1F2D24]">
                          10+ units
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="p-3 pt-0 grid grid-cols-2 gap-2 mt-1">
                    <button
                      onClick={() => toggleAddToInquiry(plant)}
                      className={`text-xs font-semibold py-2 px-2 rounded-lg border transition text-center ${
                        isInList
                          ? 'bg-[#2C4A34] text-white border-[#2C4A34]'
                          : 'bg-[#FAF8F2] text-[#2C4A34] border-[#D0CBC0] hover:bg-[#EFECE1]'
                      }`}
                    >
                      {isInList ? "✓ In Draft Indent" : "Request Bulk Quote"}
                    </button>

                    <button
                      onClick={() => openSingleWhatsApp(plant.name, plant.price)}
                      className="text-xs font-semibold py-2 px-2 rounded-lg bg-[#2F4A3A]/10 text-[#2F4A3A] hover:bg-[#2F4A3A] hover:text-white transition flex items-center justify-center gap-1.5"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {!fullCatalogue && (
          <div className="mt-10 flex justify-center">
            <a href="/catalogue" className="inline-flex items-center gap-2 rounded-lg bg-[#1F2D24] px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#14261A]">
              View Full Commercial Catalogue (300+ Varieties)
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        )}
      </section>

      {/* ---------------- HOW IT WORKS SECTION ---------------- */}
      <section id="how-it-works" className="py-20 bg-[#F4F1E8] border-t border-[#E3DFC2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase font-bold tracking-widest text-[#58735F]">Commercial Fulfillment</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#182B1E] font-semibold mt-1">
              How The Vanaspati Co. Operates
            </h2>
            <p className="text-sm text-[#5B6E60] mt-2">
              Our professional B2B supply pipeline ensures reliable transit, live verification, and orchard-grade mortality protection.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="bg-white/80 backdrop-blur p-6 rounded-xl border border-[#DED9CB] relative">
              <span className="font-serif text-3xl font-bold text-[#A5B8A9] block mb-2">01</span>
              <h3 className="font-bold text-base text-[#182B1E] mb-1">Send Requirement</h3>
              <p className="text-xs text-[#526656] leading-relaxed">
                Add plants to your indent list or send your target acreage and variety list directly via WhatsApp or document upload.
              </p>
            </div>

            <div className="bg-white/80 backdrop-blur p-6 rounded-xl border border-[#DED9CB] relative">
              <span className="font-serif text-3xl font-bold text-[#A5B8A9] block mb-2">02</span>
              <h3 className="font-bold text-base text-[#182B1E] mb-1">Get Quote & Live Media</h3>
              <p className="text-xs text-[#526656] leading-relaxed">
                We return wholesale tier slab rates alongside current geotagged nursery videos of the exact grafted plant batches.
              </p>
            </div>

            <div className="bg-white/80 backdrop-blur p-6 rounded-xl border border-[#DED9CB] relative">
              <span className="font-serif text-3xl font-bold text-[#A5B8A9] block mb-2">03</span>
              <h3 className="font-bold text-base text-[#182B1E] mb-1">Grading & Root-Balling</h3>
              <p className="text-xs text-[#526656] leading-relaxed">
                Qualified horticulturists grade scion height, secure root balls with moisture retaining media, and load ventilated frames.
              </p>
            </div>

            <div className="bg-white/80 backdrop-blur p-6 rounded-xl border border-[#DED9CB] relative">
              <span className="font-serif text-3xl font-bold text-[#A5B8A9] block mb-2">04</span>
              <h3 className="font-bold text-base text-[#182B1E] mb-1">Pan-India Freight Delivery</h3>
              <p className="text-xs text-[#526656] leading-relaxed">
                Direct dispatch via dedicated lorries or verified nursery transport networks to your project site or farm gate.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- BULK FILE UPLOAD & CONTACT SECTION ---------------- */}
      <section id="bulk-inquiry" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#1F2D24] text-white rounded-3xl border border-[#3E5647] p-8 sm:p-12 lg:p-16 overflow-hidden relative shadow-xl">
          <div className="mx-auto max-w-3xl space-y-4 text-center">
            <span className="text-xs uppercase tracking-widest text-[#EDEAE1] font-bold">Have an Existing Plant List?</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold">
              Submit Your Indent Sheet for Wholesale Quotation
            </h2>
            <p className="text-sm text-emerald-100/80 leading-relaxed">
              If your landscape architect or plantation consultant has provided an Excel/PDF list of plant requirements, upload it here or WhatsApp it to our propagation desk.
            </p>

            {/* Dropzone */}
            <div className="mt-8 pt-4">
              <div 
                className="border-2 border-dashed border-[#446A4D] hover:border-emerald-400 bg-[#25422D]/60 rounded-2xl p-8 text-center transition cursor-pointer"
                onClick={() => document.getElementById('indent-file-input')?.click()}
              >
                <input
                  id="indent-file-input"
                  type="file"
                  className="hidden"
                  accept=".pdf,.xlsx,.xls,.csv,.doc,.docx"
                  onChange={(e) => setUploadedFile(e.target.files?.[0] ?? null)}
                />
                <UploadCloud className="w-10 h-10 text-emerald-300 mx-auto mb-2" />
                <h4 className="text-sm font-semibold text-white">
                  {uploadedFile ? `Selected: ${uploadedFile.name}` : "Click to select or drag & drop Indent List"}
                </h4>
                <p className="text-xs text-emerald-200/60 mt-1">Supports Excel, PDF, CSV, Word formats (Max 15MB)</p>
              </div>

              {uploadedFile && (
                <div className="mt-4 flex items-center justify-between bg-[#294B33] p-3 rounded-lg">
                  <div className="flex items-center gap-2 text-xs text-emerald-100">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>File attached: <strong>{uploadedFile.name}</strong></span>
                  </div>
                  <a
                    href={`https://wa.me/919064240211?text=Hi%20Agro%20Bloomers,%20I%20have%20an%20indent%20sheet%20ready%20named%20"${encodeURIComponent(uploadedFile.name)}"%20for%20a%20bulk%20quote.`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs bg-[#25D366] hover:bg-[#20ba59] text-white px-3 py-1.5 rounded font-bold transition flex items-center gap-1"
                  >
                    Send on WhatsApp <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>

            <div className="pt-6 flex flex-wrap items-center justify-center gap-4 text-xs text-emerald-200/70">
              <div className="flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Response turnaround: &lt; 3 Hours
              </div>
              <div className="flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Root-ball packaging guaranteed
              </div>
              <div className="flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Lorry transport coordination
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- BULK SUPPLY BANNER ---------------- */}
      <section className="pb-20 pt-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
  <div
  className="relative isolate overflow-hidden rounded-3xl px-6 py-14 text-[#F2EFE9] shadow-xl sm:px-10 sm:py-16 lg:px-16 lg:py-20"
  style={{ backgroundImage: "url('https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&w=2200&q=85')", backgroundPosition: "center", backgroundSize: "cover" }}
  >
  <div className="absolute inset-0 -z-10 bg-[#102519]/80" aria-hidden="true" />
  <div className="relative mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#A5B8A9]">Built for scale</span>
              <h2 className="mt-3 max-w-2xl font-serif text-3xl font-semibold leading-tight text-[#F7F4EC] sm:text-4xl">
                Scaling Orchards &amp; Commercial Landscapes.
              </h2>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-[#D4E0D6] sm:text-base">
                From single-acre farm expansions to multi-hectare township plantations, we supply verified, high-yield grafted stock. Our nursery handles the grading, root-balling, and logistics so your project stays on schedule.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-[#446A4D] pt-5 text-xs font-semibold text-[#D4E0D6] sm:gap-x-7">
                <span>Serving Gujarat, Rajasthan, Madhya Pradesh, Uttar Pradesh, Punjab, Maharashtra, Andhra Pradesh, and buyers across Pan-India.</span>
              </div>
            </div>
            <a
              href="https://wa.me/919064240211?text=Hi%20The%20Vanaspati%20Co.,%20I%20want%20to%20inquire%20about%20fruit%20plant%20bulk%20wholesale%20rates."
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#F2EFE9] px-6 py-4 text-sm font-bold text-[#1C3323] transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A5B8A9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1C3323]"
            >
              Discuss a Bulk Requirement
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
        </div>
      </section>

      {/* ---------------- FOOTER ---------------- */}
      <footer className="w-full bg-[#14261A] px-8 pb-24 pt-12 text-xs text-[#BACDBF] border-t border-[#263D2D] sm:px-12">
        <div className="w-full">
<div className="grid w-full grid-cols-1 items-start gap-8 border-b border-[#233829] pb-10 md:gap-8 md:grid-cols-[repeat(4,minmax(0,1fr))]">
            <div className="flex min-w-0 flex-col items-start">
              <a href="/" className="whitespace-nowrap font-serif text-base font-semibold tracking-wide text-white" aria-label="The Vanaspati Co. home">
                THE VANASPATI CO.
              </a>
              <p className="mt-3 text-[#8FA795] leading-relaxed">
                Wholesale commercial nursery supplying verified high-yielding grafted mother fruit varieties across India.
              </p>
            </div>

            <div>
              <h5 className="font-bold text-white uppercase tracking-wider mb-3">Key Cultivar Lines</h5>
<ul className="space-y-2 text-[#8FA795]">
                <li><a href="/catalogue" className="transition hover:text-white">Miyazaki &amp; All-Time Mangoes</a></li>
                <li><a href="/catalogue" className="transition hover:text-white">VNR Bihi &amp; Taiwan Pink Guava</a></li>
                <li><a href="/catalogue" className="transition hover:text-white">Kagzi Lime &amp; Australian Caviar Lime</a></li>
                <li><a href="/catalogue" className="transition hover:text-white">Low-Chill Hariman 99 Apples</a></li>
              </ul>
            </div>

            <div id="how-it-works">
              <h5 className="font-bold text-white uppercase tracking-wider mb-3">Logistics & Supply</h5>
              <ul className="space-y-2 text-[#8FA795]">
                <li><a href="#how-it-works" className="transition hover:text-white">Direct Farm Truckload Dispatch</a></li>
                <li><a href="#how-it-works" className="transition hover:text-white">Commercial Orchard Layout Planning</a></li>
                <li><a href="#how-it-works" className="transition hover:text-white">Mother Scion True-to-Type Guarantee</a></li>
                <li><a href="#how-it-works" className="transition hover:text-white">Safe Transit Root Protection</a></li>
              </ul>
              <button type="button" onClick={() => setIsFleetOpen((open) => !open)} aria-expanded={isFleetOpen} className="mt-4 flex w-full items-center justify-between border-t border-[#36543F] pt-3 text-left font-semibold text-[#D4E0D6] transition hover:text-white">
                <span>Lorry Fleet &amp; Payloads</span>
                <span aria-hidden="true">{isFleetOpen ? '−' : '+'}</span>
              </button>
              {isFleetOpen && (
                <ul className="mt-3 space-y-2 border-l border-[#66806B] pl-3 text-[#A5B8A9]">
                  <li>Tata Ace Gold — 0.7 Ton Payload</li>
                  <li>Mahindra Bolero Pickup — 1.5 Ton Payload</li>
                  <li>Tata 407 Gold SFC — 2.5 Ton Payload</li>
                  <li>Eicher Pro 2059 — 5.0 Ton Payload</li>
                  <li>Eicher Pro 3015 — 10.0 Ton Payload</li>
                </ul>
              )}
            </div>

            <div>
              <h5 className="font-bold text-white uppercase tracking-wider mb-3">Order Desk</h5>
              <p className="text-[#8FA795]">Direct WhatsApp / Voice Support:</p>
              <p className="text-white font-mono font-bold text-sm mt-1">+91 90642 40211</p>
              <a href="mailto:thevanaspati@gmail.com" className="mt-2 block text-[#8FA795] transition hover:text-white">Email: thevanaspati@gmail.com</a>
              <p className="mt-1 text-[#8FA795]">Address: Habra, North 24 PGS, West Bengal, 743704</p>
              <p className="text-[#8FA795] mt-2">Mon - Sat: 8:00 AM – 7:30 PM</p>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 pt-8 text-[11px] text-[#728A77] sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} The Vanaspati Co. All Rights Reserved. Commercial Wholesale Plant Nursery.</p>
            <p>Direct Farm Sourcing · No Retail Middlemen</p>
          </div>
        </div>
      </footer>

      {/* ---------------- FLOATING WHATSAPP BUTTON (BOTTOM-RIGHT) ---------------- */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
        <a
          href="https://wa.me/919064240211?text=Hi%20The%20Vanaspati%20Co.,%20I%20want%20to%20inquire%20about%20fruit%20plant%20bulk%20wholesale%20rates."
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2.5 bg-[#2F4A3A] hover:bg-[#1F2D24] text-white px-4 py-3 rounded-full shadow-2xl transition duration-300 hover:scale-105 group font-medium"
          aria-label="Direct WhatsApp Order Desk"
        >
          <MessageCircle className="w-6 h-6 fill-current" />
          <span className="text-sm font-bold tracking-wide">Wholesale Desk</span>
        </a>
      </div>

      {/* ---------------- SLIDE-OVER INQUIRY DRAWER ---------------- */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden bg-black/40 backdrop-blur-sm flex justify-end">
          <div className="w-full max-w-md bg-[#F2EFE9] h-full shadow-2xl flex flex-col border-l border-[#D4D0C4] animate-in slide-in-from-right duration-200">
            {/* Drawer Header */}
            <div className="p-4 bg-[#213827] text-white flex items-center justify-between">
              <div>
                <h3 className="font-serif font-bold text-lg">Draft Wholesale Indent</h3>
                <p className="text-xs text-emerald-200">{inquiryList.length} varieties selected</p>
              </div>
              <button
                onClick={() => setIsDrawerOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/10 text-white transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Items List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {inquiryList.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <FileSpreadsheet className="w-12 h-12 mx-auto text-gray-300 mb-2" />
                  <p className="text-sm font-semibold">Your inquiry list is empty</p>
                  <p className="text-xs text-gray-400 mt-1">Browse the 300+ catalogue varieties and click "+ Add to List" to build your order.</p>
                </div>
              ) : (
                inquiryList.map((item) => (
                  <div key={item.id} className="bg-white p-3.5 rounded-lg border border-[#DDD7C9] flex items-center justify-between shadow-sm">
                    <div>
                      <h4 className="text-sm font-bold text-[#1C3122]">{item.name}</h4>
                      <p className="text-[11px] text-gray-500 font-mono italic">{item.botanical}</p>
                      <span className={`mt-1 inline-flex w-fit rounded-sm px-2 py-1 text-[10px] font-bold ${item.stockStatus === "Limited Stock" ? "bg-[#F1E4BC] text-[#6B541C]" : item.stockStatus === "Special Order" ? "bg-[#E8E1D2] text-[#5B5140]" : "bg-[#DCE5D5] text-[#1F2D24]"}`}>
                        {item.stockStatus || "In Stock"}
                      </span>
                      <label className="flex items-center gap-2 mt-2 text-[11px] font-semibold text-[#526355]">
                        Quantity
                        <input
                          type="number"
                          min="1"
                          step="1"
                          value={item.quantity || 1}
                          onChange={(event) => updateInquiryQuantity(item.id, event.target.value)}
                          className="w-20 rounded-md border border-[#CFC8B8] bg-[#FAF9F5] px-2 py-1 text-sm text-[#1C3122] outline-none focus:border-[#2C4A34] focus:ring-2 focus:ring-[#2C4A34]/20"
                          aria-label={`Quantity for ${item.name}`}
                        />
                      </label>
                    </div>
                    <button
                      onClick={() => toggleAddToInquiry(item)}
                      className="text-gray-400 hover:text-red-600 p-1.5 transition self-start"
                      title={`Remove ${item.name}`}
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Drawer Footer */}
            {inquiryList.length > 0 && (
              <div className="p-4 bg-white border-t border-[#DCD6C7] space-y-3">
                <div className="text-xs text-gray-600 bg-[#F4F1E8] p-2.5 rounded">
                  💡 <strong>Bulk Note:</strong> Click below to transfer this exact {inquiryList.length}-item list to WhatsApp. We will reply with wholesale tiered pricing and lorry availability.
                </div>
                <button
                  onClick={openBulkInquiryWhatsApp}
                  className="w-full bg-[#2F4A3A] hover:bg-[#1F2D24] text-white py-3 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition shadow-md shadow-[#2F4A3A]/20"
                >
                  <MessageCircle className="w-5 h-5 fill-current" />
                  <span>Send Indent via WhatsApp</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
