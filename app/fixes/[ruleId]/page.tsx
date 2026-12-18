import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CLI_COMMAND, getRuleById, RULES } from "@/lib/rules";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CopyButton } from "@/components/CopyButton";
import { RemediationChecklist } from "@/components/RemediationChecklist";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ShieldIcon,
  TerminalIcon,
} from "@/components/Icons";

export function generateStaticParams() {
  return RULES.map((rule) => ({
    ruleId: rule.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ ruleId: string }>;
}): Promise<Metadata> {
  const { ruleId } = await params;
  const rule = getRuleById(ruleId);

  if (!rule) {
    return {
      title: "Rule Not Found",
    };
  }

  return {
    title: `${rule.id}: ${rule.shortLabel} Fix Guide`,
    description: `${rule.summary} Learn how GhostPatch detects ${rule.id} in attack chains and how to remediate it.`,
  };
}

export default async function RuleFixPage({
  params,
}: {
  params: Promise<{ ruleId: string }>;
}) {
  const { ruleId } = await params;
  const rule = getRuleById(ruleId);

  if (!rule) {
    notFound();
  }

  const currentIndex = RULES.findIndex((r) => r.id === rule.id);
  const prevRule = currentIndex > 0 ? RULES[currentIndex - 1] : null;
  const nextRule =
    currentIndex < RULES.length - 1 ? RULES[currentIndex + 1] : null;

  const severityBadgeClass =
    rule.severity === "CRITICAL"
      ? "border-rose-400/35 bg-rose-500/15 text-rose-300"
      : "border-amber-400/35 bg-amber-500/15 text-amber-300";

  return (
    <div className="flex min-h-screen flex-col text-[#F8FAFC]">
      <Navbar />

      <main className="flex-1">
        {/* Top Breadcrumb & Rule Switcher */}
        <div className="border-b border-white/10 bg-white/[0.02] backdrop-blur-md">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
            <Link
              href="/"
              className="btn-liquid-glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold text-[#F8FAFC] active:scale-[0.98]"
            >
              <ArrowLeftIcon className="w-3.5 h-3.5 text-[#C4B5FD]" />
              <span>Back to GhostPatch</span>
            </Link>

            <nav
              aria-label="Rule quick navigation"
              className="flex flex-wrap items-center gap-2"
            >
              {RULES.map((item) => {
                const active = item.id === rule.id;
                return (
                  <Link
                    key={item.id}
                    href={`/fixes/${item.id}`}
                    className={`rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold active:scale-[0.98] ${
                      active
                        ? "btn-liquid-primary text-white"
                        : "btn-liquid-glass text-[#C4B5FD] hover:text-white"
                    }`}
                  >
                    {item.id}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>

        <article className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          {/* Header & Severity Badges */}
          <header className="border-b border-white/10 pb-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full border border-purple-400/40 bg-purple-500/20 px-3 py-1 font-mono text-xs font-bold text-white">
                {rule.id}
              </span>
              <span
                className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-xs font-bold ${severityBadgeClass}`}
              >
                {rule.severity} SEVERITY
              </span>
              <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 font-mono text-xs text-[#C4B5FD]">
                {rule.cwe}
              </span>
              <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs text-[#A1A1AA]">
                {rule.owasp}
              </span>
              {rule.autoPatchable && (
                <span className="inline-flex items-center gap-1 rounded-full border border-purple-400/35 bg-purple-500/15 px-3 py-1 text-xs font-semibold text-[#E9D5FF]">
                  <ShieldIcon className="w-3.5 h-3.5 text-[#A855F7]" />
                  JS/TS Auto-Patch Available
                </span>
              )}
            </div>

            <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-4xl">
              {rule.title}
            </h1>

            <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              {rule.summary}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-[#A1A1AA]">
              <span>
                Detected by:{" "}
                <strong className="font-semibold text-[#F8FAFC]">
                  {rule.engine}
                </strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>
                Chain role:{" "}
                <strong className="font-semibold text-[#C4B5FD]">
                  {rule.chainBadge}
                </strong>
              </span>
            </div>
          </header>

          {/* Plain-English Attack Chain Risk Explanation */}
          <section className="mt-8 rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-purple-400/25 shadow-[0_8px_32px_rgba(124,58,237,0.16)] p-6 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-bold text-[#F8FAFC]">
                Why This Matters in an Attack Chain
              </h2>
              <span className="inline-flex items-center rounded-full border border-purple-400/35 bg-purple-500/15 px-3 py-0.5 font-mono text-xs font-semibold text-[#E9D5FF]">
                {rule.chainScenario.id}
              </span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#D4D4D8] sm:text-base">
              {rule.attackChainRisk}
            </p>

            <div className="mt-5 grid grid-cols-1 gap-4 rounded-xl border border-white/10 bg-[#0D091A]/80 p-4 sm:grid-cols-2">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#A1A1AA]">
                  Correlated Chain Path
                </p>
                <p className="mt-1 font-mono text-xs font-semibold text-[#C4B5FD] sm:text-sm">
                  {rule.chainScenario.path}
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#A1A1AA]">
                  Real-World Impact
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#E4E4E7] sm:text-sm">
                  {rule.chainScenario.impact}
                </p>
              </div>
            </div>
          </section>

          {/* CLI Output Preview */}
          <section className="mt-8">
            <h2 className="text-lg font-bold text-[#F8FAFC]">
              GhostPatch CLI Output
            </h2>
            <p className="mt-1 text-sm text-[#A1A1AA]">
              Run{" "}
              <code className="rounded-full bg-white/[0.06] border border-white/10 px-2.5 py-0.5 font-mono text-xs text-[#E9D5FF]">
                {CLI_COMMAND}
              </code>{" "}
              locally to detect {rule.id} and preview its correlated chains.
            </p>

            <div className="mt-3 overflow-hidden rounded-2xl border border-purple-500/20 bg-[#0D091A]/90 backdrop-blur-xl shadow-[0_8px_32px_rgba(124,58,237,0.14)]">
              <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-mono text-[#A1A1AA]">
                <span className="inline-flex items-center gap-2">
                  <TerminalIcon className="w-3.5 h-3.5 text-[#A855F7]" />
                  <span>terminal · {rule.id}</span>
                </span>
                <CopyButton
                  text={CLI_COMMAND}
                  label="Copy CLI"
                  copiedLabel="Copied"
                  variant="dark"
                  className="px-3 py-1 text-[11px]"
                />
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-xs leading-6 text-[#C4B5FD]">
                <code>{rule.cliOutput}</code>
              </pre>
            </div>
          </section>

          {/* Before vs. After Code Blocks */}
          <section className="mt-10">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-lg font-bold text-[#F8FAFC]">
                  Before vs. After Fix
                </h2>
                <p className="mt-1 text-sm text-[#A1A1AA]">
                  {rule.patchDiffSummary}
                </p>
              </div>
              <CopyButton
                text={rule.fixedCode}
                label="Copy fixed code"
                copiedLabel="Copied!"
              />
            </div>

            <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-2">
              {/* Before (Vulnerable) */}
              <div className="flex flex-col overflow-hidden rounded-2xl border border-purple-500/20 bg-[#0D091A]/90 backdrop-blur-xl">
                <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-2.5">
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-rose-300">
                    <span className="h-2 w-2 rounded-full bg-rose-400 shadow-[0_0_8px_rgba(251,113,133,0.7)]" />
                    Before · Vulnerable
                  </span>
                  <span className="font-mono text-[11px] text-[#A1A1AA]">
                    {rule.filePath}
                  </span>
                </div>
                <pre className="flex-1 overflow-x-auto p-4 font-mono text-xs leading-6 text-slate-200">
                  <code>{rule.vulnerableCode}</code>
                </pre>
              </div>

              {/* After (Patched) */}
              <div className="flex flex-col overflow-hidden rounded-2xl border border-purple-500/25 bg-[#0D091A]/90 backdrop-blur-xl shadow-[0_8px_32px_rgba(124,58,237,0.16)]">
                <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-2.5">
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#E9D5FF]">
                    <span className="h-2 w-2 rounded-full bg-[#A855F7] shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
                    After · Patched
                  </span>
                  <CopyButton
                    text={rule.fixedCode}
                    label="Copy"
                    copiedLabel="Copied"
                    variant="dark"
                    className="px-3 py-1 text-[11px]"
                  />
                </div>
                <pre className="flex-1 overflow-x-auto p-4 font-mono text-xs leading-6 text-slate-100">
                  <code>{rule.fixedCode}</code>
                </pre>
              </div>
            </div>
          </section>

          {/* Manual Remediation Checklist */}
          <section className="mt-10">
            <h2 className="text-lg font-bold text-[#F8FAFC]">
              Verify Your Remediation
            </h2>
            <p className="mt-1 mb-4 text-sm text-[#A1A1AA]">
              Use this checklist after applying the GhostPatch diff (or patching
              manually) to make sure the underlying attack chain is fully closed.
            </p>
            <RemediationChecklist items={rule.checklist} />
          </section>

          {/* Previous / Next Rule Navigation + Back to Home */}
          <nav
            aria-label="Rule pagination"
            className="mt-12 grid grid-cols-1 gap-4 border-t border-white/10 pt-8 sm:grid-cols-2"
          >
            {prevRule ? (
              <Link
                href={`/fixes/${prevRule.id}`}
                className="group flex flex-col rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(124,58,237,0.12)] p-5 transition hover:border-purple-400/45 hover:bg-white/[0.07]"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A1A1AA] group-hover:text-[#C4B5FD]">
                  <ArrowLeftIcon className="w-3.5 h-3.5" />
                  Previous Rule
                </span>
                <span className="mt-2 font-mono text-sm font-bold text-[#F8FAFC]">
                  {prevRule.id} · {prevRule.shortLabel}
                </span>
              </Link>
            ) : (
              <Link
                href="/"
                className="group flex flex-col rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(124,58,237,0.12)] p-5 transition hover:border-purple-400/45 hover:bg-white/[0.07]"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A1A1AA] group-hover:text-[#C4B5FD]">
                  <ArrowLeftIcon className="w-3.5 h-3.5" />
                  Overview
                </span>
                <span className="mt-2 text-sm font-bold text-[#F8FAFC]">
                  Back to GhostPatch Home
                </span>
              </Link>
            )}

            {nextRule ? (
              <Link
                href={`/fixes/${nextRule.id}`}
                className="group flex flex-col items-end rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(124,58,237,0.12)] p-5 text-right transition hover:border-purple-400/45 hover:bg-white/[0.07]"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A1A1AA] group-hover:text-[#C4B5FD]">
                  Next Rule
                  <ArrowRightIcon className="w-3.5 h-3.5" />
                </span>
                <span className="mt-2 font-mono text-sm font-bold text-[#F8FAFC]">
                  {nextRule.id} · {nextRule.shortLabel}
                </span>
              </Link>
            ) : (
              <Link
                href="/"
                className="group flex flex-col items-end rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(124,58,237,0.12)] p-5 text-right transition hover:border-purple-400/45 hover:bg-white/[0.07]"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A1A1AA] group-hover:text-[#C4B5FD]">
                  Done reviewing rules
                  <ArrowRightIcon className="w-3.5 h-3.5" />
                </span>
                <span className="mt-2 text-sm font-bold text-[#F8FAFC]">
                  Return to GhostPatch Home
                </span>
              </Link>
            )}
          </nav>
        </article>
      </main>

      <Footer />
    </div>
  );
}
