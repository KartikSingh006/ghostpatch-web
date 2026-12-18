import Link from "next/link";
import { RULES } from "@/lib/rules";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArrowLeftIcon } from "@/components/Icons";

export default function RuleNotFound() {
  return (
    <div className="flex min-h-screen flex-col text-[#F8FAFC]">
      <Navbar />
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-4 py-20 text-center">
        <span className="rounded-full border border-purple-400/30 bg-purple-500/15 px-3.5 py-1 font-mono text-xs font-semibold text-[#C4B5FD] backdrop-blur-md">
          404 · Unknown Rule ID
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#F8FAFC]">
          Rule documentation not found
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-[#A1A1AA]">
          That GhostPatch rule ID isn&apos;t in the current catalog yet. Choose
          one of the documented rules below or return to the landing page.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          {RULES.map((rule) => (
            <Link
              key={rule.id}
              href={`/fixes/${rule.id}`}
              className="btn-liquid-glass rounded-full px-4 py-2 font-mono text-xs font-semibold text-[#F8FAFC] active:scale-[0.98]"
            >
              {rule.id} · {rule.shortLabel}
            </Link>
          ))}
        </div>

        <Link
          href="/"
          className="btn-liquid-primary mt-8 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white active:scale-[0.98]"
        >
          <ArrowLeftIcon className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </main>
      <Footer />
    </div>
  );
}
