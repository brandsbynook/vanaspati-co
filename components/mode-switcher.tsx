"use client";

import { STORE_MODES, type StoreMode } from "@/lib/store-mode";

const LABELS: Record<StoreMode, string> = { retail: "Retail", wholesale: "Wholesale" };

export function ModeSwitcher({
  mode,
  onChange,
  className = "",
}: {
  mode: StoreMode;
  onChange: (mode: StoreMode) => void;
  className?: string;
}) {
  return (
    <div
      role="radiogroup"
      aria-label="Shopping mode"
      className={`inline-flex shrink-0 items-center rounded-full border border-[#D5CFC0] bg-[#F2EFE9] p-1 ${className}`}
    >
      {STORE_MODES.map((option) => {
        const isActive = option === mode;
        return (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={isActive}
            onClick={() => onChange(option)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B3B2B]/40 ${
              isActive ? "bg-[#1B3B2B] text-[#FAF9F5] shadow-sm" : "text-[#4E6352] hover:text-[#1B3B2B]"
            }`}
          >
            {LABELS[option]}
          </button>
        );
      })}
    </div>
  );
}
