"use client";

import { useState } from "react";
import { ENGINE_GROUPS } from "@/lib/rules";
import {
  ChevronDownIcon,
  CodeSearchIcon,
  KeyIcon,
  PackageIcon,
  ShieldIcon,
} from "./Icons";

function getDomainIcon(id: string) {
  switch (id) {
    case "secrets":
      return <KeyIcon className="w-4 h-4" />;
    case "deps-iac":
      return <PackageIcon className="w-4 h-4" />;
    case "sast":
      return <CodeSearchIcon className="w-4 h-4" />;
    default:
      return <ShieldIcon className="w-4 h-4" />;
  }
}

export function EngineAccordion() {
  const [openId, setOpenId] = useState<string>("native");

  return (
    <div className="space-y-3">
      {ENGINE_GROUPS.map((group) => {
        const isOpen = openId === group.id;
        const isNative = group.id === "native";

        return (
          <div
            key={group.id}
            className={`overflow-hidden rounded-2xl backdrop-blur-xl border transition-all ${
              isOpen
                ? "border-purple-400/45 bg-white/[0.06] shadow-[0_10px_36px_rgba(124,58,237,0.2)]"
                : "border-white/10 bg-white/[0.04] shadow-[0_8px_32px_rgba(124,58,237,0.12)] hover:border-purple-400/30 hover:bg-white/[0.055]"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? "" : group.id)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 cursor-pointer"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${
                    isNative
                      ? "border-purple-400/40 bg-purple-500/20 text-[#E9D5FF] shadow-[0_0_16px_rgba(168,85,247,0.3)]"
                      : "border-white/15 bg-white/[0.06] text-[#C4B5FD]"
                  }`}
                >
                  {getDomainIcon(group.id)}
                </span>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-base font-semibold text-[#F8FAFC]">
                      {group.domain}
                    </span>
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-xs font-medium ${
                        isNative
                          ? "bg-purple-500/20 text-[#E9D5FF] border border-purple-400/35"
                          : "bg-indigo-500/15 text-[#C4B5FD] border border-indigo-400/30"
                      }`}
                    >
                      {group.engine}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-xs text-[#A1A1AA]">
                    {group.badge}
                  </p>
                </div>
              </div>

              <ChevronDownIcon
                className={`w-5 h-5 shrink-0 text-[#A1A1AA] transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-[#C4B5FD]" : ""
                }`}
              />
            </button>

            {isOpen && (
              <div className="border-t border-white/10 bg-[#0D091A]/50 px-5 py-5 sm:px-6">
                <p className="text-sm leading-relaxed text-[#E4E4E7]">
                  {group.summary}
                </p>

                <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#C4B5FD]">
                      Coverage &amp; Signals
                    </h4>
                    <ul className="mt-2.5 space-y-2 text-sm text-[#D4D4D8]">
                      {group.whatItFinds.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A855F7]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-[#C4B5FD]">
                        Role in Attack-Chain Graph
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#D4D4D8]">
                        {group.chainRole}
                      </p>
                    </div>
                    <div className="rounded-xl border border-purple-500/20 bg-[#0D091A]/90 px-3.5 py-2.5 font-mono text-xs text-[#C4B5FD]">
                      {group.exampleSignal}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
