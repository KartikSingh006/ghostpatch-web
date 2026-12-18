"use client";

import { useState } from "react";
import { CheckIcon } from "./Icons";

interface ChecklistItem {
  title: string;
  detail: string;
}

interface RemediationChecklistProps {
  items: ChecklistItem[];
}

export function RemediationChecklist({ items }: RemediationChecklistProps) {
  const [checked, setChecked] = useState<Record<number, boolean>>({});

  const completedCount = Object.values(checked).filter(Boolean).length;

  function toggle(index: number) {
    setChecked((prev) => ({ ...prev, [index]: !prev[index] }));
  }

  return (
    <div className="rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(124,58,237,0.12)] overflow-hidden">
      <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-5 py-3.5">
        <span className="text-sm font-semibold text-[#F8FAFC]">
          Manual Remediation Checklist
        </span>
        <span className="font-mono text-xs text-[#C4B5FD]">
          {completedCount}/{items.length} verified
        </span>
      </div>

      <ul className="divide-y divide-white/10">
        {items.map((item, idx) => {
          const isChecked = Boolean(checked[idx]);
          return (
            <li key={item.title}>
              <button
                type="button"
                onClick={() => toggle(idx)}
                className="flex w-full items-start gap-3.5 px-5 py-4 text-left transition hover:bg-white/[0.04] cursor-pointer"
                aria-pressed={isChecked}
              >
                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition ${
                    isChecked
                      ? "border-purple-400 bg-[#7C3AED] text-white shadow-[0_0_12px_rgba(168,85,247,0.6)]"
                      : "border-white/25 bg-white/[0.04] text-transparent"
                  }`}
                >
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <div>
                  <p
                    className={`text-sm font-semibold transition ${
                      isChecked
                        ? "text-[#A1A1AA] line-through"
                        : "text-[#F8FAFC]"
                    }`}
                  >
                    {item.title}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#A1A1AA]">
                    {item.detail}
                  </p>
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
