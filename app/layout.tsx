import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "GhostPatch CLI — Cross-Engine Attack Chains, 100% Local",
    template: "%s | GhostPatch CLI",
  },
  description:
    "Run GhostPatch's native scanner alongside Semgrep, Gitleaks, and Trivy in parallel. Correlate isolated bugs into prioritized attack chains and propose safe JS/TS auto-patches—100% locally.",
  keywords: [
    "ghostpatch",
    "ghostpatch-cli",
    "security cli",
    "sast",
    "attack chains",
    "semgrep",
    "gitleaks",
    "trivy",
    "auto-patch",
  ],
  openGraph: {
    title: "GhostPatch CLI — One command. Cross-engine attack chains. 100% local.",
    description:
      "Orchestrate Native, Semgrep, Gitleaks, and Trivy in parallel to uncover real attack chains and apply safe JS/TS auto-patches locally.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="relative min-h-full flex flex-col bg-[#07050F] text-[#F8FAFC] selection:bg-purple-500/35 selection:text-purple-100 overflow-x-hidden">
        {/* Soft blurred ambient radial glows floating behind the page */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#07050F]"
        >
          <div className="absolute -top-40 left-1/2 h-[34rem] w-[48rem] -translate-x-1/2 rounded-full bg-[#7C3AED]/20 blur-[140px]" />
          <div className="absolute top-[28%] -left-40 h-[28rem] w-[28rem] rounded-full bg-[#9333EA]/16 blur-[130px]" />
          <div className="absolute top-[52%] -right-36 h-[30rem] w-[30rem] rounded-full bg-[#4F46E5]/18 blur-[140px]" />
          <div className="absolute -bottom-32 left-1/3 h-[26rem] w-[38rem] rounded-full bg-[#7C3AED]/16 blur-[140px]" />
        </div>
        {children}
      </body>
    </html>
  );
}
