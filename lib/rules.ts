export type Severity = "CRITICAL" | "HIGH" | "MEDIUM";

export interface RuleDoc {
  id: string;
  shortLabel: string;
  title: string;
  severity: Severity;
  cwe: string;
  owasp: string;
  engine: string;
  autoPatchable: boolean;
  chainBadge: string;
  summary: string;
  attackChainRisk: string;
  chainScenario: {
    id: string;
    path: string;
    impact: string;
  };
  filePath: string;
  vulnerableCode: string;
  cliOutput: string;
  fixedCode: string;
  patchDiffSummary: string;
  checklist: {
    title: string;
    detail: string;
  }[];
}

export const CLI_COMMAND = "npx ghostpatch-cli@latest .";
export const GITHUB_URL = "https://github.com/KartikSingh006/ghostpatch";
export const NPM_URL = "https://www.npmjs.com/package/ghostpatch-cli";

export const RULES: RuleDoc[] = [
  {
    id: "GP-101",
    shortLabel: "Missing Auth",
    title: "Missing Authentication Middleware on Sensitive Route",
    severity: "HIGH",
    cwe: "CWE-306",
    owasp: "A01:2021 Broken Access Control",
    engine: "GhostPatch Native + Semgrep",
    autoPatchable: true,
    chainBadge: "Entry Node in CHAIN-001 & CHAIN-002",
    summary:
      "An HTTP route handler exposes privileged actions, database queries, or outbound fetch calls without verifying a session, JWT, or auth middleware first.",
    attackChainRisk:
      "On its own, an unprotected route is already an access-control bug. When GhostPatch correlates it with downstream sinks in the same handler—like user-controlled outbound requests (GP-102) or dynamic SQL queries (GP-103)—an unauthenticated internet caller can exploit internal infrastructure or dump database tables with zero credentials.",
    chainScenario: {
      id: "CHAIN-001 / CHAIN-002",
      path: "GP-101 (Unauthenticated Route) → GP-102 (SSRF) / GP-103 (SQLi)",
      impact:
        "Elevates an authenticated-only sink into a CRITICAL unauthenticated remote exploit.",
    },
    filePath: "src/routes/admin.ts",
    vulnerableCode: `import express from "express";
import { db } from "../db";

const router = express.Router();

// GP-101: No auth middleware guards this sensitive route
router.get("/api/admin/export", async (req, res) => {
  const { region } = req.query;
  const rows = await db.query(
    "SELECT id, email, role FROM users WHERE region = $1",
    [region]
  );
  res.json({ users: rows.rows });
});

export default router;`,
    cliOutput: `[GP-101] HIGH · Missing Authentication Middleware
  file:   src/routes/admin.ts:7
  chain:  CHAIN-001 (CRITICAL) · GP-101 -> GP-102
  chain:  CHAIN-002 (CRITICAL) · GP-101 -> GP-103
  fix:    Inject requireAuth middleware & role check
  docs:   https://ghostpatch.dev/fixes/GP-101`,
    fixedCode: `import express from "express";
import { db } from "../db";
import { requireAuth, requireRole } from "../middleware/auth";

const router = express.Router();

// Patched by GhostPatch: enforce session verification & admin role
router.get(
  "/api/admin/export",
  requireAuth,
  requireRole("admin"),
  async (req, res) => {
    const { region } = req.query;
    const rows = await db.query(
      "SELECT id, email, role FROM users WHERE region = $1",
      [region]
    );
    res.json({ users: rows.rows });
  }
);

export default router;`,
    patchDiffSummary:
      "Imports `requireAuth` and `requireRole` and attaches them before the route handler so unauthenticated callers receive HTTP 401/403.",
    checklist: [
      {
        title: "Enforce authentication at the router or middleware boundary",
        detail:
          "Apply `requireAuth` (or framework-native session checks in Next.js middleware/route handlers) before any handler logic runs.",
      },
      {
        title: "Verify authorization (RBAC / ABAC), not just identity",
        detail:
          "Confirm the authenticated user has the required role or resource ownership (e.g., `requireRole('admin')`) to avoid horizontal/vertical privilege escalation.",
      },
      {
        title: "Default-deny new API routes",
        detail:
          "Mount auth middleware on entire `/api/admin/*` or `/api/internal/*` routers and explicitly allowlist public routes.",
      },
      {
        title: "Add an unauthenticated regression test",
        detail:
          "Assert that calling the endpoint without a cookie or Bearer token returns `401 Unauthorized` and never invokes downstream DB or fetch calls.",
      },
    ],
  },
  {
    id: "GP-102",
    shortLabel: "SSRF",
    title: "Server-Side Request Forgery (Unvalidated Outbound URL)",
    severity: "CRITICAL",
    cwe: "CWE-918",
    owasp: "A10:2021 Server-Side Request Forgery",
    engine: "GhostPatch Native + Semgrep",
    autoPatchable: true,
    chainBadge: "Sink in CHAIN-001 (GP-101 → GP-102)",
    summary:
      "User-controlled input from query parameters or request bodies is passed directly into `fetch`, `axios`, or `http.request`, allowing attackers to force the server to call arbitrary internal or cloud metadata URLs.",
    attackChainRisk:
      "When paired with GP-101 (missing auth), any anonymous visitor can probe `http://169.254.169.254/latest/meta-data/`, internal Kubernetes services, or localhost admin ports. GhostPatch links the unauthenticated entrypoint to the outbound fetch sink and surfaces it as CHAIN-001.",
    chainScenario: {
      id: "CHAIN-001",
      path: "GP-101 (Missing Auth) → GP-102 (SSRF)",
      impact:
        "Unauthenticated attacker can reach cloud instance metadata credentials and private VPC services.",
    },
    filePath: "src/routes/webhook.ts",
    vulnerableCode: `import express from "express";

const router = express.Router();

// GP-102: User-supplied URL passed straight to fetch()
router.post("/api/preview", async (req, res) => {
  const { targetUrl } = req.body;
  const response = await fetch(targetUrl);
  const body = await response.text();

  res.status(200).json({ preview: body.slice(0, 500) });
});

export default router;`,
    cliOutput: `[GP-102] CRITICAL · Server-Side Request Forgery (SSRF)
  file:   src/routes/webhook.ts:8
  chain:  CHAIN-001 (CRITICAL) · GP-101 -> GP-102
  fix:    Validate URL protocol & enforce strict hostname allowlist
  docs:   https://ghostpatch.dev/fixes/GP-102`,
    fixedCode: `import express from "express";
import { requireAuth } from "../middleware/auth";

const router = express.Router();

const ALLOWED_HOSTS = new Set(["api.github.com", "hooks.slack.com"]);

function assertSafeUrl(rawUrl: string): URL {
  const parsed = new URL(rawUrl);
  if (parsed.protocol !== "https:") {
    throw new Error("Only HTTPS URLs are permitted");
  }
  if (!ALLOWED_HOSTS.has(parsed.hostname)) {
    throw new Error("Target host is not in the allowlist");
  }
  return parsed;
}

// Patched by GhostPatch: auth guard + strict HTTPS hostname allowlist
router.post("/api/preview", requireAuth, async (req, res) => {
  const safeUrl = assertSafeUrl(String(req.body.targetUrl ?? ""));
  const response = await fetch(safeUrl.toString(), { redirect: "error" });
  const body = await response.text();

  res.status(200).json({ preview: body.slice(0, 500) });
});

export default router;`,
    patchDiffSummary:
      "Adds `assertSafeUrl` to restrict protocol to `https:` and enforce a strict hostname allowlist, and disables automatic redirects (`redirect: 'error'`).",
    checklist: [
      {
        title: "Enforce an explicit hostname allowlist",
        detail:
          "Parse the URL with the standard `URL` constructor and check `parsed.hostname` against a hardcoded set of trusted domains.",
      },
      {
        title: "Restrict protocol to HTTPS and disable redirects",
        detail:
          "Block `file://`, `gopher://`, and `http://`, and pass `{ redirect: 'error' }` so an allowed domain cannot redirect to `169.254.169.254`.",
      },
      {
        title: "Block private & link-local IP ranges at DNS resolution",
        detail:
          "If arbitrary public URLs must be fetched, resolve DNS first and reject `127.0.0.0/8`, `10.0.0.0/8`, `169.254.0.0/16`, `172.16.0.0/12`, `192.168.0.0/16`, and IPv6 ULA/loopback.",
      },
      {
        title: "Use IMDSv2 and egress network policies in production",
        detail:
          "Require session tokens for cloud metadata endpoints and enforce egress firewall rules on application containers.",
      },
    ],
  },
  {
    id: "GP-103",
    shortLabel: "SQL Injection",
    title: "Unsanitized String Interpolation in SQL Query",
    severity: "CRITICAL",
    cwe: "CWE-89",
    owasp: "A03:2021 Injection",
    engine: "GhostPatch Native + Semgrep",
    autoPatchable: true,
    chainBadge: "Sink in CHAIN-002 (GP-101 → GP-103)",
    summary:
      "Request parameters are interpolated directly into a SQL template literal instead of using parameterized bindings, letting attackers alter query structure and exfiltrate or modify database records.",
    attackChainRisk:
      "When an unauthenticated route (GP-101) feeds `req.query` or `req.params` directly into an interpolated SQL string (GP-103), GhostPatch flags CHAIN-002: a single crafted HTTP request can extract password hashes, API keys, or drop tables with no prior login.",
    chainScenario: {
      id: "CHAIN-002",
      path: "GP-101 (Missing Auth) → GP-103 (SQL Injection)",
      impact:
        "Full read/write database compromise reachable without authentication.",
    },
    filePath: "src/routes/orders.ts",
    vulnerableCode: `import express from "express";
import { pool } from "../db";

const router = express.Router();

// GP-103: Direct template interpolation into raw SQL
router.get("/api/orders/search", async (req, res) => {
  const status = req.query.status;
  const result = await pool.query(
    \`SELECT id, total, customer_email FROM orders WHERE status = '\${status}'\`
  );
  res.json(result.rows);
});

export default router;`,
    cliOutput: `[GP-103] CRITICAL · SQL Injection (Interpolated Query)
  file:   src/routes/orders.ts:9
  chain:  CHAIN-002 (CRITICAL) · GP-101 -> GP-103
  fix:    Convert template literal to parameterized query ($1)
  docs:   https://ghostpatch.dev/fixes/GP-103`,
    fixedCode: `import express from "express";
import { pool } from "../db";
import { requireAuth } from "../middleware/auth";

const router = express.Router();

// Patched by GhostPatch: parameterized query placeholder + auth check
router.get("/api/orders/search", requireAuth, async (req, res) => {
  const status = String(req.query.status ?? "open");
  const result = await pool.query(
    "SELECT id, total, customer_email FROM orders WHERE status = $1",
    [status]
  );
  res.json(result.rows);
});

export default router;`,
    patchDiffSummary:
      "Replaces the interpolated template literal with a positional placeholder (`$1`) and passes the user input through the driver's parameter array.",
    checklist: [
      {
        title: "Always use parameterized queries or prepared statements",
        detail:
          "Pass every dynamic value via bound parameters (`$1`, `?`, or ORM query builders like Drizzle/Prisma) rather than string concatenation or template literals.",
      },
      {
        title: "Allowlist dynamic identifiers (columns, tables, sort order)",
        detail:
          "SQL placeholders cannot parameterize column names or `ORDER BY` directions—validate those against an explicit `Set` of allowed strings.",
      },
      {
        title: "Validate and narrow input types at the boundary",
        detail:
          "Use schema validation (e.g., Zod) to verify expected enums, UUIDs, or numeric IDs before the query layer.",
      },
      {
        title: "Apply least-privilege database credentials",
        detail:
          "Ensure the application DB user only has `SELECT/INSERT/UPDATE` permissions on required tables and cannot run `DROP` or access system schemas.",
      },
    ],
  },
  {
    id: "GP-104",
    shortLabel: "Hardcoded Secret",
    title: "Hardcoded API Key or Signing Secret in Source Code",
    severity: "HIGH",
    cwe: "CWE-798",
    owasp: "A07:2021 Identification and Authentication Failures",
    engine: "Gitleaks + GhostPatch Native",
    autoPatchable: true,
    chainBadge: "Cross-Engine Credential Leak",
    summary:
      "A live API token, database password, or JWT signing secret is committed directly as a string literal in source code, exposing it to anyone with repository access, build logs, or bundled artifacts.",
    attackChainRisk:
      "Gitleaks detects the credential pattern and entropy across source and git history, while GhostPatch correlates where the secret is consumed (e.g., JWT signing or payment clients). A leaked JWT secret undermines every authenticated route in the application at once.",
    chainScenario: {
      id: "CHAIN-003",
      path: "GP-104 (Hardcoded JWT Secret) → Auth Bypass across all protected routes",
      impact:
        "Anyone reading the repo or client bundle can forge valid admin JWTs offline.",
    },
    filePath: "src/lib/auth.ts",
    vulnerableCode: `import jwt from "jsonwebtoken";

// GP-104: Hardcoded signing secret committed to source
const JWT_SECRET = "gp_live_9f8a7c6e5d4b3a291827364554637281";

export function signSessionToken(userId: string, role: string) {
  return jwt.sign({ sub: userId, role }, JWT_SECRET, {
    expiresIn: "2h",
  });
}`,
    cliOutput: `[GP-104] HIGH · Hardcoded Secret in Source
  engine: gitleaks + native
  file:   src/lib/auth.ts:4
  fix:    Load JWT_SECRET from process.env with fail-fast guard
  docs:   https://ghostpatch.dev/fixes/GP-104`,
    fixedCode: `import jwt from "jsonwebtoken";

// Patched by GhostPatch: read from environment & fail fast if unset
const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
  throw new Error("Missing required environment variable: JWT_SECRET");
}

export function signSessionToken(userId: string, role: string) {
  return jwt.sign({ sub: userId, role }, JWT_SECRET, {
    expiresIn: "2h",
  });
}`,
    patchDiffSummary:
      "Replaces the literal credential with `process.env.JWT_SECRET` and adds a startup fail-fast assertion so the service never boots with an empty secret.",
    checklist: [
      {
        title: "Rotate and revoke the exposed credential immediately",
        detail:
          "Treat any secret that touched git history or CI logs as permanently compromised. Generate a fresh secret in your provider or KMS before deploying.",
      },
      {
        title: "Move secrets into environment variables or a secret manager",
        detail:
          "Inject runtime secrets via `.env.local` (gitignored) in development and AWS Secrets Manager, Vault, or platform env vars in production.",
      },
      {
        title: "Fail fast on missing environment variables",
        detail:
          "Never fall back to a hardcoded default string (`process.env.JWT_SECRET || 'dev-secret'`). Throw on boot if the value is absent.",
      },
      {
        title: "Scrub git history if the repository is shared or public",
        detail:
          "Use `git filter-repo` or BFG Repo-Cleaner to purge leaked blobs and enable pre-commit secret scanning with GhostPatch.",
      },
    ],
  },
];

export function getRuleById(ruleId: string): RuleDoc | undefined {
  const normalized = ruleId.trim().toUpperCase();
  return RULES.find((rule) => rule.id === normalized);
}

export interface WhyCard {
  number: string;
  tag: string;
  headline: string;
  description: string;
  highlight: string;
}

export const WHY_CARDS: WhyCard[] = [
  {
    number: "01",
    tag: "OPPORTUNITY",
    headline: "AI-assisted code ships fast",
    description:
      "Copilot, Cursor, and coding agents help teams scaffold routes, queries, and integrations in minutes—shipping features at 10x speed.",
    highlight: "Security checks have to run at local dev speed, not days later in CI.",
  },
  {
    number: "02",
    tag: "RISK",
    headline: "Isolated warnings miss real attack chains",
    description:
      "A medium-severity missing auth check and a high-severity SSRF or SQLi look separate in flat lists—until an attacker chains them together.",
    highlight: "Context turns noisy alerts into clear, exploitable attack paths.",
  },
  {
    number: "03",
    tag: "PAIN",
    headline: "Running 4 separate security CLIs manually is noisy",
    description:
      "Installing, updating, and parsing output from Semgrep, Gitleaks, Trivy, and custom linters forces developers to stitch together four incompatible reports.",
    highlight: "One CLI flag, zero cloud dashboards, zero YAML sprawl.",
  },
  {
    number: "04",
    tag: "SOLUTION",
    headline: "GhostPatch correlates findings into one prioritized report",
    description:
      "Run one local command to orchestrate all four engines in parallel, deduplicate findings, link multi-step attack chains, and preview safe JS/TS auto-patches.",
    highlight: "Fix the highest-impact chains first—before `git push`.",
  },
];

export interface ArchitectureStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  detail: string;
}

export const ARCHITECTURE_STEPS: ArchitectureStep[] = [
  {
    step: "01",
    title: "Detect",
    subtitle: "Inspect repo & toolchains",
    description:
      "Auto-discovers languages, frameworks, lockfiles, Docker/IaC configs, and which local engines are available on your machine.",
    detail: "Zero config files required",
  },
  {
    step: "02",
    title: "Run",
    subtitle: "Parallel 4-engine scan",
    description:
      "Executes GhostPatch Native, Semgrep, Gitleaks, and Trivy concurrently on local files with normalized SARIF/JSON parsing.",
    detail: "100% local · no code uploaded",
  },
  {
    step: "03",
    title: "Correlate",
    subtitle: "Build attack-chain graph",
    description:
      "Links entrypoints (unauthenticated routes) to dangerous sinks (SSRF, SQLi, leaked keys) across engines into ranked CHAIN-XXX paths.",
    detail: "Deduplicated & severity-boosted",
  },
  {
    step: "04",
    title: "Patch",
    subtitle: "Safe JS/TS auto-fixes",
    description:
      "Generates minimal, inspectable diffs for common JS/TS vulnerabilities with direct links to `/fixes/<RULE_ID>` remediation guides.",
    detail: "Reviewable diff before applying",
  },
];

export interface EngineGroup {
  id: string;
  domain: string;
  engine: string;
  badge: string;
  summary: string;
  whatItFinds: string[];
  chainRole: string;
  exampleSignal: string;
}

export const ENGINE_GROUPS: EngineGroup[] = [
  {
    id: "secrets",
    domain: "Secrets",
    engine: "Gitleaks",
    badge: "Credential & Entropy Scan",
    summary:
      "Detects hardcoded API keys, cloud credentials, private keys, and JWT secrets across working files and repository history.",
    whatItFinds: [
      "AWS, GCP, Stripe, GitHub, and OpenAI tokens",
      "Hardcoded JWT signing secrets and database connection strings",
      "High-entropy literals accidentally left in config or `.env` files",
    ],
    chainRole:
      "Feeds credential exposure findings (`GP-104`) into the correlation graph so leaked signing keys flag auth-bypass impact.",
    exampleSignal: "gitleaks · generic-api-key → correlated as GP-104",
  },
  {
    id: "deps-iac",
    domain: "Dependencies & IaC",
    engine: "Trivy",
    badge: "SCA & Misconfig Scan",
    summary:
      "Scans lockfiles, container images, Dockerfiles, Kubernetes manifests, and Terraform configs for known CVEs and insecure defaults.",
    whatItFinds: [
      "Vulnerable npm, PyPI, Go, and Maven transitive dependencies",
      "Privileged containers, root users, and exposed ports in Dockerfiles",
      "Overly permissive IAM policies and public storage buckets in IaC",
    ],
    chainRole:
      "Enriches route and container findings with reachable CVE and infrastructure-exposure context.",
    exampleSignal: "trivy · CVE-2024-xxxx + Dockerfile root user",
  },
  {
    id: "sast",
    domain: "Polyglot SAST",
    engine: "Semgrep",
    badge: "Semantic Code Analysis",
    summary:
      "Runs fast, syntax-aware static analysis rules across TypeScript, JavaScript, Python, Go, Java, and more to catch injection and logic flaws.",
    whatItFinds: [
      "SQL injection, command injection, and XSS dataflow sinks",
      "Server-Side Request Forgery (SSRF) and open redirects",
      "Insecure cryptography, weak JWT verification, and unsafe deserialization",
    ],
    chainRole:
      "Provides deep AST sink signals that GhostPatch merges with native route-guard analysis to avoid duplicate noise.",
    exampleSignal: "semgrep · javascript.express.security.audit.ssrf",
  },
  {
    id: "native",
    domain: "Native Attack-Chain & Auto-Patch",
    engine: "GhostPatch",
    badge: "Correlator & JS/TS Patcher",
    summary:
      "GhostPatch's built-in TypeScript/JavaScript analyzer maps HTTP entrypoints, auth guards, and sinks—correlating cross-engine results into chains and generating safe code fixes.",
    whatItFinds: [
      "Unauthenticated Express/Next.js routes (`GP-101`) linked to downstream sinks",
      "Multi-step chains like `CHAIN-001 (GP-101 → GP-102)` and `CHAIN-002 (GP-101 → GP-103)`",
      "Safe, minimal JS/TS auto-patches with verified `/fixes/<RULE_ID>` docs links",
    ],
    chainRole:
      "Acts as the orchestrator and correlation brain—unifying all four engines into one ranked local report.",
    exampleSignal: "native · CHAIN-001 (CRITICAL): GP-101 -> GP-102",
  },
];
