"use client";

import { useEffect, useState } from "react";
import { GITHUB_URL, NPM_URL } from "@/lib/rules";
import { CpuIcon, DownloadIcon, LockIcon, StarIcon } from "./Icons";

interface MetricState {
  value: string;
  sublabel: string;
  loading: boolean;
}

export function LiveMetricsStrip() {
  const [npmDownloads, setNpmDownloads] = useState<MetricState>({
    value: "—",
    sublabel: "ghostpatch-cli · last 7 days",
    loading: true,
  });

  const [githubStars, setGithubStars] = useState<MetricState>({
    value: "—",
    sublabel: "KartikSingh006/ghostpatch",
    loading: true,
  });

  useEffect(() => {
    const controller = new AbortController();

    async function fetchMetrics() {
      const [npmResult, ghResult] = await Promise.allSettled([
        fetch(
          "https://api.npmjs.org/downloads/point/last-week/ghostpatch-cli",
          { signal: controller.signal }
        ).then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.json() as Promise<{ downloads?: number }>;
        }),
        fetch("https://api.github.com/repos/KartikSingh006/ghostpatch", {
          signal: controller.signal,
          headers: { Accept: "application/vnd.github+json" },
        }).then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.json() as Promise<{ stargazers_count?: number }>;
        }),
      ]);

      if (controller.signal.aborted) return;

      if (
        npmResult.status === "fulfilled" &&
        typeof npmResult.value.downloads === "number"
      ) {
        setNpmDownloads({
          value: npmResult.value.downloads.toLocaleString("en-US"),
          sublabel: "Live from npm registry",
          loading: false,
        });
      } else {
        setNpmDownloads({
          value: "Live on npm",
          sublabel: "npx ghostpatch-cli@latest",
          loading: false,
        });
      }

      if (
        ghResult.status === "fulfilled" &&
        typeof ghResult.value.stargazers_count === "number"
      ) {
        setGithubStars({
          value: ghResult.value.stargazers_count.toLocaleString("en-US"),
          sublabel: "Live on GitHub · Apache-2.0",
          loading: false,
        });
      } else {
        setGithubStars({
          value: "Open Source",
          sublabel: "KartikSingh006/ghostpatch",
          loading: false,
        });
      }
    }

    fetchMetrics();

    return () => controller.abort();
  }, []);

  return (
    <section
      aria-label="Live metrics and highlights"
      className="border-y border-white/10 bg-white/[0.02] backdrop-blur-md"
    >
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Weekly npm Downloads */}
          <a
            href={NPM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(124,58,237,0.12)] p-5 transition hover:border-purple-400/45 hover:bg-white/[0.07] hover:shadow-[0_12px_36px_rgba(168,85,247,0.22)]"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
                Weekly npm Downloads
              </span>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-purple-500/15 border border-purple-400/25 text-[#C4B5FD]">
                <DownloadIcon className="w-4 h-4" />
              </span>
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              {npmDownloads.loading ? (
                <span className="h-8 w-20 animate-pulse rounded-md bg-white/10" />
              ) : (
                <span className="text-2xl font-bold tracking-tight text-[#F8FAFC]">
                  {npmDownloads.value}
                </span>
              )}
            </div>
            <p className="mt-1 text-xs text-[#A1A1AA] group-hover:text-[#C4B5FD] transition">
              {npmDownloads.sublabel}
            </p>
          </a>

          {/* GitHub Stars */}
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(124,58,237,0.12)] p-5 transition hover:border-purple-400/45 hover:bg-white/[0.07] hover:shadow-[0_12px_36px_rgba(168,85,247,0.22)]"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
                GitHub Stars
              </span>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-indigo-500/15 border border-indigo-400/25 text-[#C4B5FD]">
                <StarIcon className="w-4 h-4" />
              </span>
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              {githubStars.loading ? (
                <span className="h-8 w-16 animate-pulse rounded-md bg-white/10" />
              ) : (
                <span className="text-2xl font-bold tracking-tight text-[#F8FAFC]">
                  {githubStars.value}
                </span>
              )}
            </div>
            <p className="mt-1 text-xs text-[#A1A1AA] group-hover:text-[#C4B5FD] transition">
              {githubStars.sublabel}
            </p>
          </a>

          {/* 4 Orchestrated Engines */}
          <div className="rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(124,58,237,0.12)] p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
                Orchestrated Engines
              </span>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-purple-500/15 border border-purple-400/25 text-[#C4B5FD]">
                <CpuIcon className="w-4 h-4" />
              </span>
            </div>
            <div className="mt-3 text-2xl font-bold tracking-tight text-[#F8FAFC]">
              4 Engines
            </div>
            <p className="mt-1 text-xs text-[#A1A1AA]">
              Native · Semgrep · Gitleaks · Trivy
            </p>
          </div>

          {/* 100% Local */}
          <div className="rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(124,58,237,0.12)] p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
                Privacy Guarantee
              </span>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-indigo-500/15 border border-indigo-400/25 text-[#C4B5FD]">
                <LockIcon className="w-4 h-4" />
              </span>
            </div>
            <div className="mt-3 text-2xl font-bold tracking-tight text-[#F8FAFC]">
              100% Local
            </div>
            <p className="mt-1 text-xs text-[#A1A1AA]">
              Zero code leaves your machine
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
