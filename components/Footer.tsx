import { CLI_COMMAND, GITHUB_URL, NPM_URL } from "@/lib/rules";
import { CopyButton } from "./CopyButton";

const FOOTER_LINKS = [
  {
    label: "GITHUB",
    href: GITHUB_URL,
  },
  {
    label: "NPM",
    href: NPM_URL,
  },
  {
    label: "ISSUES",
    href: `${GITHUB_URL}/issues`,
  },
  {
    label: "APACHE 2.0 LICENSE",
    href: `${GITHUB_URL}/blob/main/LICENSE`,
  },
  {
    label: "README",
    href: `${GITHUB_URL}#readme`,
  },
  {
    label: "LINKEDIN",
    href: "https://www.linkedin.com/in/kartik-singh-0109pk/",
  },
] as const;

export function Footer() {
  return (
    <footer className="mt-auto bg-[#0B0716]/80 backdrop-blur-xl text-[#F8FAFC]">
      {/* Row 1: Top 3px Purple-to-White Gradient Accent Bar */}
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-gradient-to-r from-[#7C3AED] via-[#A855F7] to-white/90"
      />

      {/* Row 2: CTA Banner with faint GHOSTPATCH watermark */}
      <div className="relative overflow-hidden border-b border-white/10 bg-white/[0.03] backdrop-blur-xl">
        {/* Massive, subtle background watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden"
        >
          <span className="whitespace-nowrap font-sans text-[clamp(4.5rem,16vw,12rem)] font-black uppercase tracking-[0.08em] text-white/[0.04] leading-none">
            GHOSTPATCH
          </span>
        </div>

        <div className="relative mx-auto flex max-w-6xl flex-col gap-8 px-4 py-14 sm:px-6 sm:py-16 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          {/* Left: Headline + Subtitle */}
          <div className="max-w-xl">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-3xl lg:text-[2.1rem]">
              <span className="mr-0.5 inline-flex items-center justify-center rounded-md bg-gradient-to-br from-[#A855F7] to-[#7C3AED] px-2 py-0.5 font-mono text-white leading-none shadow-[0_0_20px_rgba(168,85,247,0.5)]">
                S
              </span>
              tart scanning in 30 seconds.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              Zero config. Cross-engine attack chains. Apache 2.0 — free
              forever.
            </p>
          </div>

          {/* Right: Purple-bordered Glass Copy-Paste Command Box */}
          <div className="w-full max-w-md lg:w-auto lg:min-w-[400px]">
            <div className="flex items-center justify-between gap-3 rounded-full border border-purple-400/45 bg-[#0D091A]/90 px-4 py-2.5 shadow-[0_8px_32px_rgba(124,58,237,0.22)] backdrop-blur-xl">
              <div className="flex items-center gap-2.5 overflow-x-auto pl-1 font-mono text-sm text-[#F8FAFC]">
                <span className="select-none font-bold text-[#A855F7]">$</span>
                <code className="whitespace-nowrap font-medium">
                  {CLI_COMMAND}
                </code>
              </div>
              <CopyButton
                text={CLI_COMMAND}
                label="copy"
                copiedLabel="copied!"
                className="shrink-0 font-mono lowercase"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Row 3: Bordered Grid Link Strip */}
      <div className="border-b border-white/10 bg-[#07050F]/60">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-px border-x border-white/10 bg-white/10 sm:grid-cols-3 lg:flex lg:flex-row">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-2 bg-[#0B0716]/90 px-4 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#C4B5FD] transition hover:bg-purple-500/15 hover:text-white lg:flex-1 lg:justify-center"
              >
                <span className="truncate">{link.label}</span>
                <span
                  aria-hidden="true"
                  className="text-purple-400/70 transition-transform group-hover:translate-x-0.5 group-hover:text-white"
                >
                  ↗
                </span>
              </a>
            ))}

            {/* Far right [ EOF ] cell with blinking purple block cursor */}
            <div className="col-span-2 flex items-center justify-center gap-1.5 bg-[#0D091A]/95 px-5 py-3.5 font-mono text-xs font-semibold tracking-wider text-[#A1A1AA] sm:col-span-3 lg:col-span-1 lg:shrink-0">
              <span>[ EOF ]</span>
              <span
                aria-hidden="true"
                className="animate-terminal-blink text-[#A855F7] leading-none"
              >
                ▮
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Row 4: Bottom Legal Line */}
      <div className="bg-[#07050F]/80">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 font-mono text-xs text-[#A1A1AA] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© 2026 ghostpatch · Apache 2.0 License · by Kartik Singh</p>
          <p className="text-[#A1A1AA]">
            built with{" "}
            <span className="font-semibold text-[#C4B5FD]">ghostpatch</span> ·
            zero critical findings
          </p>
        </div>
      </div>
    </footer>
  );
}
