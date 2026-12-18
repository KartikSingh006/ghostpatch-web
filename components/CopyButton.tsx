"use client";

import { useState } from "react";
import { CheckIcon, CopyIcon } from "./Icons";

interface CopyButtonProps {
  text: string;
  label?: string;
  copiedLabel?: string;
  variant?: "light" | "dark" | "pill";
  className?: string;
}

export function CopyButton({
  text,
  label = "Copy",
  copiedLabel = "Copied",
  variant = "light",
  className = "",
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback for non-secure contexts
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  }

  if (variant === "pill") {
    return (
      <button
        type="button"
        onClick={handleCopy}
        className={`btn-liquid-glass group inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-xs text-[#F8FAFC] active:scale-[0.98] cursor-pointer ${
          copied ? "border-purple-400/60 text-purple-100" : ""
        } ${className}`}
        aria-label={`Copy command: ${text}`}
      >
        <span className="text-[#A855F7] select-none">$</span>
        <span className="truncate">{text}</span>
        <span className="ml-0.5 inline-flex items-center text-[#C4B5FD] group-hover:text-white transition">
          {copied ? (
            <CheckIcon className="w-3.5 h-3.5 text-[#C4B5FD]" />
          ) : (
            <CopyIcon className="w-3.5 h-3.5" />
          )}
        </span>
      </button>
    );
  }

  const stateClasses = copied
    ? "border-purple-400/60 bg-purple-500/25 text-white shadow-[0_0_20px_rgba(168,85,247,0.4)]"
    : variant === "dark"
      ? "text-[#F8FAFC] hover:text-white"
      : "text-[#F8FAFC] hover:text-white";

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`btn-liquid-glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium active:scale-[0.98] cursor-pointer ${stateClasses} ${className}`}
      aria-label={copied ? copiedLabel : `${label}: ${text}`}
    >
      {copied ? (
        <>
          <CheckIcon className="w-3.5 h-3.5 text-[#C4B5FD]" />
          <span>{copiedLabel}</span>
        </>
      ) : (
        <>
          <CopyIcon className="w-3.5 h-3.5 text-[#C4B5FD]" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
