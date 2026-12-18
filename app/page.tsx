import Link from "next/link";
import {
  ARCHITECTURE_STEPS,
  CLI_COMMAND,
  GITHUB_URL,
} from "@/lib/rules";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CopyButton } from "@/components/CopyButton";
import { LiveMetricsStrip } from "@/components/LiveMetricsStrip";
import { WhyGhostPatchGrid } from "@/components/WhyGhostPatchGrid";
import { RuleDiffExplorer } from "@/components/RuleDiffExplorer";
import { EngineAccordion } from "@/components/EngineAccordion";
import {
  ArrowRightIcon,
  CpuIcon,
  GitHubIcon,
  GitMergeIcon,
  RadarIcon,
  ShieldIcon,
  WrenchIcon,
} from "@/components/Icons";

function getStepIcon(step: string) {
  switch (step) {
    case "01":
      return <RadarIcon className="w-5 h-5" />;
    case "02":
      return <CpuIcon className="w-5 h-5" />;
    case "03":
      return <GitMergeIcon className="w-5 h-5" />;
    default:
      return <WrenchIcon className="w-5 h-5" />;
  }
}

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col text-[#F8FAFC]">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section (Split 2-Column) */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-grid-slate opacity-40 [mask-image:linear-gradient(to_bottom,white,transparent_85%)]"
          />

          <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8 lg:pb-24 lg:pt-20">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
              {/* Left Column */}
              <div className="lg:col-span-6">
                <div className="inline-flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/35 bg-purple-500/15 px-3.5 py-1 text-xs font-semibold text-[#E9D5FF] backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#A855F7] shadow-[0_0_8px_rgba(168,85,247,0.9)]" />
                    Local-first AppSec CLI
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 font-mono text-xs font-medium text-[#C4B5FD] backdrop-blur-md">
                    Apache-2.0
                  </span>
                </div>

                <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-4xl lg:text-[2.85rem] lg:leading-[1.12]">
                  One command.{" "}
                  <span className="bg-gradient-to-r from-[#C4B5FD] via-[#A855F7] to-white bg-clip-text text-transparent">
                    Cross-engine attack chains.
                  </span>{" "}
                  100% local.
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
                  GhostPatch runs its built-in scanner alongside{" "}
                  <span className="font-medium text-[#F8FAFC]">Semgrep</span>,{" "}
                  <span className="font-medium text-[#F8FAFC]">Gitleaks</span>,
                  and{" "}
                  <span className="font-medium text-[#F8FAFC]">Trivy</span> in
                  parallel—linking isolated bugs into prioritized attack chains
                  and proposing safe JS/TS auto-patches without sending a single
                  line of code off your machine.
                </p>

                {/* Copy-paste Command Box */}
                <div className="mt-7 max-w-md rounded-full bg-white/[0.04] backdrop-blur-xl border border-white/15 p-1.5 shadow-[0_8px_32px_rgba(124,58,237,0.2)]">
                  <div className="flex items-center justify-between gap-2 rounded-full bg-[#0D091A]/90 pl-4 pr-1.5 py-1.5 border border-purple-500/20">
                    <div className="flex items-center gap-2.5 overflow-x-auto font-mono text-sm text-[#F8FAFC]">
                      <span className="select-none font-bold text-[#A855F7]">
                        $
                      </span>
                      <code className="whitespace-nowrap">{CLI_COMMAND}</code>
                    </div>
                    <CopyButton
                      text={CLI_COMMAND}
                      label="Copy"
                      copiedLabel="Copied!"
                    />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-liquid-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white active:scale-[0.98]"
                  >
                    <GitHubIcon className="w-4 h-4" />
                    <span>View on GitHub</span>
                  </a>

                  <Link
                    href="/fixes/GP-101"
                    className="btn-liquid-glass inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold text-[#F8FAFC] active:scale-[0.98]"
                  >
                    <span>Explore Rule Docs</span>
                    <ArrowRightIcon className="w-4 h-4 text-[#C4B5FD]" />
                  </Link>

                  <span className="inline-flex items-center gap-1.5 text-xs text-[#A1A1AA] sm:ml-1">
                    <ShieldIcon className="w-3.5 h-3.5 text-[#A855F7]" />
                    No account · No telemetry
                  </span>
                </div>
              </div>

              {/* Right Column: Translucent Charcoal-Purple Terminal Preview */}
              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-2xl border border-purple-500/25 bg-[#0D091A]/90 backdrop-blur-xl shadow-[0_16px_48px_rgba(124,58,237,0.22)]">
                  {/* Terminal Title Bar */}
                  <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#A855F7]" />
                      <span className="ml-2 font-mono text-xs text-[#A1A1AA]">
                        ghostpatch — ~/acme-api
                      </span>
                    </div>
                    <span className="rounded-full bg-purple-500/15 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#C4B5FD] border border-purple-400/30">
                      local scan
                    </span>
                  </div>

                  {/* Terminal Body */}
                  <div className="p-5 font-mono text-xs leading-relaxed text-slate-200 sm:p-6">
                    <div className="flex items-center gap-2 text-[#F8FAFC]">
                      <span className="text-[#A855F7]">$</span>
                      <span>npx ghostpatch-cli@latest .</span>
                    </div>

                    <div className="mt-4 space-y-1 text-[#A1A1AA]">
                      <p>
                        <span className="font-semibold text-[#C4B5FD]">
                          GhostPatch v1.4
                        </span>{" "}
                        · Scanning{" "}
                        <span className="text-[#F8FAFC]">42 files</span> locally
                        (1.8s)
                      </p>
                      <p>
                        <span className="text-zinc-500">Engines:</span>{" "}
                        <span className="text-[#C4B5FD]">native</span>
                        <span className="text-zinc-600"> · </span>
                        <span className="text-purple-300">gitleaks</span>
                        <span className="text-zinc-600"> · </span>
                        <span className="text-indigo-300">trivy</span>
                        <span className="text-zinc-600"> · </span>
                        <span className="text-fuchsia-300">semgrep</span>
                      </p>
                    </div>

                    {/* Correlated Chains Table */}
                    <div className="mt-5 overflow-x-auto rounded-xl border border-purple-500/20 bg-[#07050F]/80">
                      <div className="border-b border-white/10 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-wider text-[#A1A1AA] flex items-center justify-between">
                        <span>Prioritized Attack Chains (2)</span>
                        <span className="text-rose-300">2 CRITICAL</span>
                      </div>
                      <table className="w-full text-left text-[11px] sm:text-xs">
                        <thead>
                          <tr className="border-b border-white/10 text-zinc-500">
                            <th className="px-3.5 py-2 font-medium">Chain</th>
                            <th className="px-3.5 py-2 font-medium">Path</th>
                            <th className="px-3.5 py-2 font-medium">Route</th>
                            <th className="px-3.5 py-2 font-medium text-right">
                              Risk
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/[0.07]">
                          <tr>
                            <td className="px-3.5 py-2.5 font-semibold text-white whitespace-nowrap">
                              CHAIN-001
                            </td>
                            <td className="px-3.5 py-2.5 text-[#C4B5FD] whitespace-nowrap">
                              GP-101 <span className="text-zinc-500">-&gt;</span>{" "}
                              GP-102
                            </td>
                            <td className="px-3.5 py-2.5 text-zinc-300 whitespace-nowrap">
                              /api/preview
                            </td>
                            <td className="px-3.5 py-2.5 text-right whitespace-nowrap">
                              <span className="rounded-full border border-rose-400/35 bg-rose-500/20 px-2 py-0.5 text-[10px] font-semibold text-rose-200">
                                CRITICAL
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td className="px-3.5 py-2.5 font-semibold text-white whitespace-nowrap">
                              CHAIN-002
                            </td>
                            <td className="px-3.5 py-2.5 text-[#C4B5FD] whitespace-nowrap">
                              GP-101 <span className="text-zinc-500">-&gt;</span>{" "}
                              GP-103
                            </td>
                            <td className="px-3.5 py-2.5 text-zinc-300 whitespace-nowrap">
                              /api/orders/search
                            </td>
                            <td className="px-3.5 py-2.5 text-right whitespace-nowrap">
                              <span className="rounded-full border border-rose-400/35 bg-rose-500/20 px-2 py-0.5 text-[10px] font-semibold text-rose-200">
                                CRITICAL
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    {/* Auto-Patch Summary */}
                    <div className="mt-4 flex flex-col gap-1.5 rounded-xl border border-purple-400/25 bg-purple-500/10 px-3.5 py-3 text-[11px] sm:flex-row sm:items-center sm:justify-between">
                      <span className="text-[#E9D5FF]">
                        ✓ 4 safe JS/TS auto-patches ready ·{" "}
                        <span className="text-white">--fix</span> to apply
                      </span>
                      <Link
                        href="/fixes/GP-101"
                        className="text-[#C4B5FD] underline decoration-purple-400/50 underline-offset-2 hover:text-white transition"
                      >
                        /fixes/GP-101
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Live Metrics Strip */}
        <LiveMetricsStrip />

        {/* Interactive "Why GhostPatch" 4-Card Grid (01 to 04) */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#A855F7]">
              Why GhostPatch
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
              Built for modern velocity—without scanner fatigue
            </h2>
            <p className="mt-3 text-base text-[#A1A1AA]">
              Isolated static warnings drown teams in noise while missing the
              real exploit path. Select any card to inspect how GhostPatch
              closes the gap.
            </p>
          </div>

          <div className="mt-10">
            <WhyGhostPatchGrid />
          </div>
        </section>

        {/* 4-Step Architecture Flow (Detect → Run → Correlate → Patch) */}
        <section
          id="how-it-works"
          className="scroll-mt-20 border-y border-white/10 bg-white/[0.02] py-16 sm:py-20 backdrop-blur-sm"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#C4B5FD]">
                  How it works
                </span>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
                  Detect → Run → Correlate → Patch
                </h2>
                <p className="mt-2.5 text-base text-[#A1A1AA]">
                  A clean four-stage local pipeline from repository discovery to
                  reviewable JS/TS auto-fixes.
                </p>
              </div>
              <span className="inline-flex items-center self-start rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1 font-mono text-xs text-[#C4B5FD] backdrop-blur-md sm:self-auto">
                Avg. scan time: &lt; 3s
              </span>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
              {ARCHITECTURE_STEPS.map((item, idx) => (
                <div
                  key={item.step}
                  className="relative flex flex-col justify-between rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(124,58,237,0.12)] p-6 transition hover:border-purple-400/45 hover:bg-white/[0.06] hover:shadow-[0_12px_36px_rgba(168,85,247,0.2)]"
                >
                  {/* Subtle desktop connector arrow between cards */}
                  {idx < ARCHITECTURE_STEPS.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none hidden lg:flex absolute -right-3.5 top-1/2 z-10 h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-purple-400/35 bg-[#0B0716] text-[#C4B5FD] shadow-[0_0_16px_rgba(124,58,237,0.35)]"
                    >
                      <ArrowRightIcon className="w-3.5 h-3.5" />
                    </div>
                  )}

                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-full border ${
                          idx % 2 === 0
                            ? "border-purple-400/35 bg-purple-500/20 text-[#E9D5FF]"
                            : "border-indigo-400/35 bg-indigo-500/20 text-[#C4B5FD]"
                        }`}
                      >
                        {getStepIcon(item.step)}
                      </span>
                      <span className="font-mono text-xs font-bold text-[#A1A1AA]">
                        STEP {item.step}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-bold text-[#F8FAFC]">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-[#C4B5FD]">
                      {item.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-white/10 pt-3.5 font-mono text-[11px] font-medium text-[#C4B5FD]/80">
                    {item.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Rule & Diff Explorer */}
        <section
          id="rules"
          className="scroll-mt-20 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#A855F7]">
                Interactive Rule &amp; Diff Explorer
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
                Inspect real findings and safe auto-patches
              </h2>
              <p className="mt-2.5 text-base text-[#A1A1AA]">
                Click any rule below to compare vulnerable code against the
                GhostPatch CLI output and proposed fix—or open its dedicated fix
                documentation page.
              </p>
            </div>
          </div>

          <div className="mt-8">
            <RuleDiffExplorer />
          </div>
        </section>

        {/* Domain & Engine Accordion */}
        <section
          id="engines"
          className="scroll-mt-20 border-t border-white/10 bg-white/[0.02] py-16 sm:py-20 backdrop-blur-sm"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#C4B5FD]">
                  Orchestrated Engines
                </span>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
                  Four specialist scanners, one unified graph
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#A1A1AA]">
                  GhostPatch doesn&apos;t reinvent best-in-class open-source
                  scanners—it orchestrates them locally in parallel and connects
                  their findings across domains.
                </p>

                <div className="mt-6 rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(124,58,237,0.12)] p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#C4B5FD]">
                    Run locally in seconds
                  </p>
                  <div className="mt-3 flex items-center justify-between gap-2 rounded-full border border-purple-500/25 bg-[#0D091A]/90 pl-3.5 pr-1.5 py-1.5 font-mono text-xs text-[#F8FAFC]">
                    <span className="truncate">
                      <span className="text-[#A855F7]">$</span> {CLI_COMMAND}
                    </span>
                    <CopyButton
                      text={CLI_COMMAND}
                      variant="dark"
                      className="px-3 py-1 text-[11px]"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-8">
                <EngineAccordion />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
