"use client";

import { useEffect, useState } from "react";
import { FileSpreadsheet, MessageCircle, ShoppingBag, Trash2, X } from "lucide-react";
import {
  MODE_COPY,
  TRANSPORT_OPTIONS,
  WHOLESALE_MOQ,
  buildRetailMessage,
  buildWholesaleMessage,
  formatINR,
  sizeDescription,
  whatsappLink,
  type OrderLine,
  type StoreMode,
} from "@/lib/store-mode";

type Errors = Partial<Record<"name" | "pin" | "address" | "state" | "transport" | "moq", string>>;

const PIN_PATTERN = /^[1-9]\d{5}$/;

const inputClass =
  "w-full rounded-md border border-[#CFC8B8] bg-[#FAF9F5] px-3 py-2 text-sm text-[#1C3122] outline-none transition placeholder:text-[#8A938A] focus:border-[#1B3B2B] focus:ring-2 focus:ring-[#1B3B2B]/20 aria-[invalid=true]:border-[#A23B2A]";
const labelClass = "flex flex-col gap-1 text-[11px] font-bold uppercase tracking-wider text-[#4E6352]";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <span id={id} className="text-[11px] font-medium normal-case tracking-normal text-[#A23B2A]">
      {message}
    </span>
  );
}

export function OrderDrawer({
  mode,
  lines,
  onClose,
  onQuantityChange,
  onRemove,
}: {
  mode: StoreMode;
  lines: OrderLine[];
  onClose: () => void;
  onQuantityChange: (key: string, quantity: number) => void;
  onRemove: (key: string) => void;
}) {
  const copy = MODE_COPY[mode];
  const isRetail = mode === "retail";

  const [name, setName] = useState("");
  const [pin, setPin] = useState("");
  const [address, setAddress] = useState("");
  const [state, setState] = useState("");
  const [transport, setTransport] = useState("");
  const [errors, setErrors] = useState<Errors>({});

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  useEffect(() => {
    setErrors({});
  }, [mode]);

  const totalPlants = lines.reduce((sum, line) => sum + line.quantity, 0);
  const subtotal = lines.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0);

  const validate = (): Errors => {
    const next: Errors = {};
    if (name.trim().length < 2) next.name = isRetail ? "Please enter your full name." : "Please enter your name or firm name.";
    if (!PIN_PATTERN.test(pin.trim())) next.pin = "Enter a valid 6-digit PIN code.";
    if (isRetail) {
      if (address.trim().length < 10) next.address = "Please enter your full shipping address.";
    } else {
      if (state.trim().length < 2) next.state = "Please enter the delivery state.";
      if (!transport) next.transport = "Choose a preferred transport.";
      if (totalPlants < WHOLESALE_MOQ) next.moq = `Wholesale indents need at least ${WHOLESALE_MOQ} plants in total (currently ${totalPlants}).`;
    }
    return next;
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const message = isRetail
      ? buildRetailMessage(lines, { name: name.trim(), pin: pin.trim(), address: address.trim() })
      : buildWholesaleMessage(lines, { name: name.trim(), state: state.trim(), pin: pin.trim(), transport });

    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  };

  const EmptyIcon = isRetail ? ShoppingBag : FileSpreadsheet;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#0E1A12]/40 backdrop-blur-sm" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-drawer-title"
        onClick={(event) => event.stopPropagation()}
        className="flex h-full w-full max-w-md flex-col border-l border-[#D4D0C4] bg-[#F2EFE9] shadow-2xl animate-in slide-in-from-right duration-200"
      >
        <div className="flex items-center justify-between bg-[#1B3B2B] p-4 text-[#FAF9F5]">
          <div>
            <h3 id="order-drawer-title" className="font-serif text-lg font-bold">{copy.drawerTitle}</h3>
            <p className="text-xs text-[#C9D6C7]">
              {lines.length} {lines.length === 1 ? "item" : "items"} · {totalPlants} {totalPlants === 1 ? "plant" : "plants"}
            </p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-full p-1.5 transition hover:bg-[#FAF9F5]/10">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="flex flex-col gap-3 p-4">
            {lines.length === 0 ? (
              <div className="py-12 text-center text-[#5C7060]">
                <EmptyIcon className="mx-auto mb-2 h-12 w-12 text-[#B6BFB4]" />
                <p className="text-sm font-semibold">{isRetail ? "Your bag is empty" : "Your indent is empty"}</p>
                <p className="mt-1 text-xs">
                  Browse the catalogue and tap &ldquo;{copy.addLabel}&rdquo; to start your {isRetail ? "order" : "indent"}.
                </p>
              </div>
            ) : (
              lines.map((line) => (
                <div key={line.key} className="flex items-start justify-between gap-3 rounded-lg border border-[#DDD7C9] bg-[#FAF9F5] p-3.5 shadow-sm">
                  <div className="min-w-0">
                    <h4 className="text-sm font-bold text-[#1C3122]">{line.name}</h4>
                    <p className="truncate font-mono text-[11px] italic text-[#6A776C]">{line.botanical}</p>
                    {isRetail && (
                      <p className="mt-1 text-[11px] font-semibold text-[#4E6352]">
                        Size: {sizeDescription(line.size)} · ₹{formatINR(line.unitPrice)} each
                      </p>
                    )}
                    <label className="mt-2 flex items-center gap-2 text-[11px] font-semibold text-[#526355]">
                      Quantity
                      <input
                        type="number"
                        min={1}
                        step={1}
                        inputMode="numeric"
                        value={line.quantity}
                        onChange={(event) => onQuantityChange(line.key, Math.max(1, Number.parseInt(event.target.value, 10) || 1))}
                        className="w-20 rounded-md border border-[#CFC8B8] bg-[#F2EFE9] px-2 py-1 text-sm text-[#1C3122] outline-none focus:border-[#1B3B2B] focus:ring-2 focus:ring-[#1B3B2B]/20"
                        aria-label={`Quantity for ${line.name}`}
                      />
                    </label>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <button
                      type="button"
                      onClick={() => onRemove(line.key)}
                      className="p-1.5 text-[#8A938A] transition hover:text-[#A23B2A]"
                      aria-label={`Remove ${line.name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                    {isRetail && (
                      <span className="text-sm font-bold text-[#1B3B2B]">₹{formatINR(line.unitPrice * line.quantity)}</span>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>

          {lines.length > 0 && (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3 border-t border-[#DCD6C7] bg-[#FAF9F5] p-4">
              <div className="flex items-baseline justify-between">
                <h4 className="font-serif text-base font-bold text-[#1B3B2B]">{isRetail ? "Delivery Details" : "Buyer Details"}</h4>
                {isRetail ? (
                  <p className="text-sm text-[#4E6352]">
                    Est. subtotal <span className="font-bold text-[#1B3B2B]">₹{formatINR(subtotal)}</span>
                  </p>
                ) : (
                  <p className={`text-sm font-semibold ${totalPlants >= WHOLESALE_MOQ ? "text-[#1B3B2B]" : "text-[#8A5A1C]"}`}>
                    {totalPlants} / {WHOLESALE_MOQ}+ MOQ
                  </p>
                )}
              </div>

              <label className={labelClass}>
                {isRetail ? "Full Name" : "Full Name / Nursery or Farm Name"}
                <input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  autoComplete={isRetail ? "name" : "organization"}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "err-name" : undefined}
                  className={`${inputClass} normal-case tracking-normal font-normal`}
                />
                <FieldError id="err-name" message={errors.name} />
              </label>

              {isRetail ? (
                <>
                  <label className={labelClass}>
                    Delivery PIN Code
                    <input
                      value={pin}
                      onChange={(event) => setPin(event.target.value.replace(/\D/g, "").slice(0, 6))}
                      inputMode="numeric"
                      autoComplete="postal-code"
                      aria-invalid={Boolean(errors.pin)}
                      aria-describedby={errors.pin ? "err-pin" : undefined}
                      className={`${inputClass} normal-case tracking-normal font-normal`}
                    />
                    <FieldError id="err-pin" message={errors.pin} />
                  </label>
                  <label className={labelClass}>
                    Full Shipping Address
                    <textarea
                      value={address}
                      onChange={(event) => setAddress(event.target.value)}
                      rows={3}
                      autoComplete="street-address"
                      aria-invalid={Boolean(errors.address)}
                      aria-describedby={errors.address ? "err-address" : undefined}
                      className={`${inputClass} resize-none normal-case tracking-normal font-normal`}
                    />
                    <FieldError id="err-address" message={errors.address} />
                  </label>
                </>
              ) : (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <label className={labelClass}>
                      Delivery State
                      <input
                        value={state}
                        onChange={(event) => setState(event.target.value)}
                        autoComplete="address-level1"
                        aria-invalid={Boolean(errors.state)}
                        aria-describedby={errors.state ? "err-state" : undefined}
                        className={`${inputClass} normal-case tracking-normal font-normal`}
                      />
                      <FieldError id="err-state" message={errors.state} />
                    </label>
                    <label className={labelClass}>
                      PIN Code
                      <input
                        value={pin}
                        onChange={(event) => setPin(event.target.value.replace(/\D/g, "").slice(0, 6))}
                        inputMode="numeric"
                        autoComplete="postal-code"
                        aria-invalid={Boolean(errors.pin)}
                        aria-describedby={errors.pin ? "err-pin" : undefined}
                        className={`${inputClass} normal-case tracking-normal font-normal`}
                      />
                      <FieldError id="err-pin" message={errors.pin} />
                    </label>
                  </div>
                  <label className={labelClass}>
                    Preferred Transport
                    <select
                      value={transport}
                      onChange={(event) => setTransport(event.target.value)}
                      aria-invalid={Boolean(errors.transport)}
                      aria-describedby={errors.transport ? "err-transport" : undefined}
                      className={`${inputClass} normal-case tracking-normal font-normal`}
                    >
                      <option value="">Select transport</option>
                      {TRANSPORT_OPTIONS.map((option) => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                    <FieldError id="err-transport" message={errors.transport} />
                  </label>
                  {errors.moq && (
                    <p role="alert" className="rounded-md bg-[#F1E4BC] px-3 py-2 text-xs font-medium text-[#6B541C]">{errors.moq}</p>
                  )}
                </>
              )}

              <button
                type="submit"
                className="mt-1 flex w-full items-center justify-center gap-2 rounded-lg bg-[#1B3B2B] py-3 text-sm font-bold text-[#FAF9F5] shadow-md transition hover:bg-[#14261A]"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Send Order for Approval on WhatsApp</span>
              </button>
              <p className="text-center text-[11px] leading-relaxed text-[#5C7060]">
                No online payment needed right now. We will confirm stock, packing/shipping charges, and share a UPI payment link on WhatsApp.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
