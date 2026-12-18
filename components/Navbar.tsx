"use client";

import { useState } from "react";
import Link from "next/link";
import { CLI_COMMAND, GITHUB_URL } from "@/lib/rules";
import { CopyButton } from "./CopyButton";
import { CloseIcon, ExternalLinkIcon, MenuIcon } from "./Icons";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07050F]/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Wordmark with glowing purple shield dot */}
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 font-semibold tracking-tight text-[#F8FAFC] hover:opacity-90 transition"
        >
          <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-purple-500/15 border border-purple-400/30 shadow-[0_0_16px_rgba(168,85,247,0.3)]">
            <svg
              className="w-4 h-4 text-[#A855F7]"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 2L4 5.2v6.1c0 5.1 3.4 9.8 8 11.2 4.6-1.4 8-6.1 8-11.2V5.2L12 2z" />
            </svg>
            <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[#A855F7] ring-2 ring-[#07050F]" />
          </span>
          <span className="text-[15px] font-bold text-[#F8FAFC]">
            GhostPatch
          </span>
          <span className="hidden sm:inline-flex items-center rounded-full bg-white/[0.06] border border-white/10 px-2 py-0.5 font-mono text-[11px] font-medium text-[#C4B5FD]">
            cli
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A1A1AA]"
        >
          <Link
            href="/#how-it-works"
            className="hover:text-[#F8FAFC] transition-colors"
          >
            How it works
          </Link>
          <Link
            href="/#engines"
            className="hover:text-[#F8FAFC] transition-colors"
          >
            Engines
          </Link>
          <Link
            href="/#rules"
            className="hover:text-[#F8FAFC] transition-colors"
          >
            Rules
          </Link>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[#F8FAFC] transition-colors"
          >
            GitHub
            <ExternalLinkIcon className="w-3 h-3 text-[#C4B5FD]/70" />
          </a>
        </nav>

        {/* Right Copy Pill + Mobile Trigger */}
        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <CopyButton text={CLI_COMMAND} variant="pill" />
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="btn-liquid-glass inline-flex md:hidden items-center justify-center rounded-full p-2 text-[#C4B5FD] hover:text-white active:scale-[0.98] cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#0B0716]/95 px-4 pb-5 pt-3 backdrop-blur-xl shadow-[0_12px_32px_rgba(7,5,15,0.75)]">
          <nav className="flex flex-col gap-2 text-sm font-medium text-[#C4B5FD]">
            <Link
              href="/#how-it-works"
              onClick={() => setMobileOpen(false)}
              className="rounded-full px-3 py-2 hover:bg-white/[0.06] hover:text-white transition"
            >
              How it works
            </Link>
            <Link
              href="/#engines"
              onClick={() => setMobileOpen(false)}
              className="rounded-full px-3 py-2 hover:bg-white/[0.06] hover:text-white transition"
            >
              Engines
            </Link>
            <Link
              href="/#rules"
              onClick={() => setMobileOpen(false)}
              className="rounded-full px-3 py-2 hover:bg-white/[0.06] hover:text-white transition"
            >
              Rules
            </Link>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 hover:bg-white/[0.06] hover:text-white transition"
            >
              GitHub
              <ExternalLinkIcon className="w-3.5 h-3.5 text-[#C4B5FD]/70" />
            </a>
            <div className="pt-3 mt-1 border-t border-white/10">
              <CopyButton
                text={CLI_COMMAND}
                variant="pill"
                className="w-full justify-between"
              />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
