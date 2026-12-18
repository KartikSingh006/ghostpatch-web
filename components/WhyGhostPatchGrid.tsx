"use client";

import { useState } from "react";
import { WHY_CARDS } from "@/lib/rules";

export function WhyGhostPatchGrid() {
  const [activeNumber, setActiveNumber] = useState<string>("04");

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {WHY_CARDS.map((card) => {
        const isActive = activeNumber === card.number;
        const isSolution = card.number === "04";

        return (
          <button
            key={card.number}
            type="button"
            onClick={() => setActiveNumber(card.number)}
            onMouseEnter={() => setActiveNumber(card.number)}
            className={`group flex flex-col justify-between rounded-2xl backdrop-blur-xl border p-6 text-left transition-all duration-200 cursor-pointer ${
              isActive
                ? isSolution
                  ? "border-purple-400/55 bg-purple-500/[0.12] shadow-[0_10px_36px_rgba(168,85,247,0.24)] ring-1 ring-purple-400/25"
                  : "border-purple-400/40 bg-white/[0.07] shadow-[0_10px_36px_rgba(124,58,237,0.2)] ring-1 ring-white/10"
                : "border-white/10 bg-white/[0.04] shadow-[0_8px_32px_rgba(124,58,237,0.12)] hover:border-purple-400/30 hover:bg-white/[0.06]"
            }`}
            aria-pressed={isActive}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`font-mono text-xs font-bold tracking-wider ${
                    isActive
                      ? isSolution
                        ? "text-[#C4B5FD]"
                        : "text-[#A855F7]"
                      : "text-[#A1A1AA]"
                  }`}
                >
                  {card.number}
                </span>
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${
                    isSolution
                      ? "bg-purple-500/20 text-[#C4B5FD] border border-purple-400/35"
                      : isActive
                        ? "bg-white/10 text-white border border-white/20"
                        : "bg-white/[0.05] text-[#A1A1AA] border border-white/10"
                  }`}
                >
                  {card.tag}
                </span>
              </div>

              <h3 className="mt-4 text-base font-semibold leading-snug text-[#F8FAFC]">
                {card.headline}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                {card.description}
              </p>
            </div>

            <div
              className={`mt-5 rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed transition-colors ${
                isActive
                  ? isSolution
                    ? "border-purple-400/30 bg-[#0D091A]/75 text-[#E9D5FF]"
                    : "border-white/15 bg-[#0D091A]/75 text-[#F8FAFC]"
                  : "border-white/10 bg-white/[0.03] text-[#A1A1AA]"
              }`}
            >
              {card.highlight}
            </div>
          </button>
        );
      })}
    </div>
  );
}
