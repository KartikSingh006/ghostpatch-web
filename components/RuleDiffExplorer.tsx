"use client";

import { useState } from "react";
import Link from "next/link";
import { RULES } from "@/lib/rules";
import { CopyButton } from "./CopyButton";
import { ArrowRightIcon, ShieldIcon, TerminalIcon } from "./Icons";

export function RuleDiffExplorer() {
  const [selectedId, setSelectedId] = useState<string>(RULES[0].id);
  const activeRule = RULES.find((r) => r.id === selectedId) ?? RULES[0];

  const severityStyles =
    activeRule.severity === "CRITICAL"
      ? "bg-rose-500/15 text-rose-300 border-rose-400/35"
      : "bg-amber-500/15 text-amber-300 border-amber-400/35";

  return (
    <div className="rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(124,58,237,0.12)] overflow-hidden">
      {/* Tab Bar */}
      <div
        role="tablist"
        aria-label="GhostPatch security rules"
        className="flex flex-wrap items-center gap-2 border-b border-white/10 bg-white/[0.03] p-3.5 sm:px-5"
      >
        {RULES.map((rule) => {
          const isSelected = rule.id === activeRule.id;
          return (
            <button
              key={rule.id}
              role="tab"
              type="button"
              aria-selected={isSelected}
              onClick={() => setSelectedId(rule.id)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium active:scale-[0.98] cursor-pointer ${
                isSelected
                  ? "btn-liquid-primary text-white"
                  : "btn-liquid-glass text-[#C4B5FD] hover:text-white"
              }`}
            >
              <span
                className={`font-mono text-xs font-semibold ${
                  isSelected ? "text-white" : "text-[#A855F7]"
                }`}
              >
                {rule.id}
              </span>
              <span>{rule.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Rule Meta Header */}
      <div className="flex flex-col gap-4 border-b border-white/10 bg-white/[0.02] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${severityStyles}`}
            >
              {activeRule.severity}
            </span>
            <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-0.5 font-mono text-[11px] text-[#C4B5FD]">
              {activeRule.cwe}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-purple-400/30 bg-purple-500/15 px-2.5 py-0.5 text-[11px] font-medium text-[#E9D5FF]">
              {activeRule.chainBadge}
            </span>
          </div>
          <h3 className="text-lg font-semibold text-[#F8FAFC]">
            {activeRule.title}
          </h3>
          <p className="max-w-3xl text-sm text-[#A1A1AA]">
            {activeRule.summary}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          <CopyButton
            text={activeRule.fixedCode}
            label="Copy fix"
            copiedLabel="Fix copied"
          />
          <Link
            href={`/fixes/${activeRule.id}`}
            className="btn-liquid-primary inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white active:scale-[0.98]"
          >
            <span>Open /fixes/{activeRule.id}</span>
            <ArrowRightIcon className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Side-by-Side Code & Fix Panels */}
      <div className="grid grid-cols-1 divide-y divide-white/10 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
        {/* Left: Vulnerable Code */}
        <div className="flex flex-col bg-white/[0.015] p-5 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-rose-400 shadow-[0_0_8px_rgba(251,113,133,0.7)]" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[#F8FAFC]">
                Vulnerable Code
              </span>
            </div>
            <span className="font-mono text-xs text-[#A1A1AA]">
              {activeRule.filePath}
            </span>
          </div>

          <div className="flex-1 overflow-hidden rounded-2xl border border-purple-500/20 bg-[#0D091A]/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-[11px] font-mono text-[#A1A1AA]">
              <span>before · {activeRule.filePath}</span>
              <span className="text-rose-400">{activeRule.id} detected</span>
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-xs leading-6 text-slate-200">
              <code>{activeRule.vulnerableCode}</code>
            </pre>
          </div>

          {/* CLI Finding Output */}
          <div className="mt-4 overflow-hidden rounded-2xl border border-purple-500/20 bg-[#0D091A]/90">
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2 text-[11px] font-mono text-[#A1A1AA]">
              <TerminalIcon className="w-3.5 h-3.5 text-[#A855F7]" />
              <span>ghostpatch output</span>
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-xs leading-6 text-[#C4B5FD]">
              <code>{activeRule.cliOutput}</code>
            </pre>
          </div>
        </div>

        {/* Right: GhostPatch Output & Fix */}
        <div className="flex flex-col bg-white/[0.025] p-5 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#A855F7] shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[#F8FAFC]">
                GhostPatch Output &amp; Fix
              </span>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#C4B5FD]">
              <ShieldIcon className="w-3.5 h-3.5 text-[#A855F7]" />
              Auto-patchable JS/TS
            </span>
          </div>

          <div className="flex-1 overflow-hidden rounded-2xl border border-purple-500/20 bg-[#0D091A]/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-[11px] font-mono text-[#A1A1AA]">
              <span>after · {activeRule.filePath}</span>
              <CopyButton
                text={activeRule.fixedCode}
                label="Copy"
                copiedLabel="Copied"
                variant="dark"
                className="py-1 px-3 text-[11px]"
              />
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-xs leading-6 text-slate-100">
              <code>{activeRule.fixedCode}</code>
            </pre>
          </div>

          <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-purple-400/25 bg-purple-500/[0.08] p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-relaxed text-[#E9D5FF]">
              <span className="font-semibold text-white">What changed: </span>
              {activeRule.patchDiffSummary}
            </p>
            <Link
              href={`/fixes/${activeRule.id}`}
              className="btn-liquid-glass inline-flex shrink-0 items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-semibold text-white active:scale-[0.98]"
            >
              <span>Full fix guide</span>
              <ArrowRightIcon className="w-3.5 h-3.5 text-[#C4B5FD]" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
