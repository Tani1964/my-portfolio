export type Kind = "Employment" | "Client work" | "Personal project";

export interface Project {
  slug: string;
  title: string;
  when: string;
  kind: Kind;
  /** One sentence: what it is and what was hard about it. */
  summary: string;
  /** For search results and link previews. */
  description: string;
  resume?: string;
  role: string;
  stack: string;
  links: { label: string; url: string }[];
}

export const projects: Project[] = [
  {
    slug: "comfortme",
    title: "ComfortMe",
    when: "2026",
    kind: "Client work",
    summary:
      "Bus booking for riders in Nigeria. The hard part is that two people want the same seat, and payment messages arrive twice.",
    description:
      "How ComfortMe, a bus booking service, avoids selling a seat twice or handling a payment twice.",
    resume:
      "Designed and built the whole service for a client: seat booking, payments, refunds, admin console and mobile app. Seats can’t be sold twice, and a payment reported twice is handled once.",
    role: "Sole engineer: API, website, mobile app and hosting",
    stack: "TypeScript, Next.js, PostgreSQL, React Native, Paystack, Flutterwave",
    links: [{ label: "comfortmeng.com", url: "https://comfortmeng.com" }],
  },
  {
    slug: "platform",
    title: "A shared platform for many products",
    when: "2026",
    kind: "Employment",
    summary:
      "The Kubernetes platform at NewWave: databases, sign-in, messaging and routing, described in Terraform so that a new product doesn’t start from nothing.",
    description:
      "How the products at NewWave Technologies share one Kubernetes platform, described in Terraform.",
    role: "Main author of the Terraform repository",
    stack: "Kubernetes, Terraform, Flux, Keycloak, APISIX, CloudNativePG, Kafka, TigerBeetle",
    links: [],
  },
  {
    slug: "bank-ledger",
    title: "A bank that can’t lose track of money",
    when: "2026",
    kind: "Personal project",
    summary:
      "A simulated bank with a double-entry ledger. PostgreSQL itself refuses to save books that don’t balance. Includes a small ledger you can try.",
    description:
      "A simulated bank with a double-entry ledger that PostgreSQL protects, and a small working example.",
    resume:
      "A simulated bank with a double-entry ledger. PostgreSQL rejects unbalanced or altered entries, and repeated requests never move money twice. Tested against a real database.",
    role: "Personal project",
    stack: "C#, ASP.NET Core, Entity Framework Core, PostgreSQL, Docker",
    links: [{ label: "Code on GitHub", url: "https://github.com/Tani1964/BankAppApi" }],
  },
  {
    slug: "cobol-bank",
    title: "Core banking in COBOL",
    when: "2026",
    kind: "Personal project",
    summary:
      "The same problem without a database: how to move money between two files when either write can fail.",
    description:
      "A core banking system in COBOL that undoes half-finished transfers without a database to help.",
    resume:
      "Accounts, transfers, reversals, an audit trail and end-of-day batch jobs on indexed files, with hand-written rollback that is tested by making writes fail.",
    role: "Personal project",
    stack: "GnuCOBOL, Bash",
    links: [{ label: "Code on GitHub", url: "https://github.com/Tani1964/cobol_system_I" }],
  },
];

export const alsoBuilt = [
  {
    title: "EMS",
    detail:
      "Course management for schools and training companies, each with its own branding, payments and wallet.",
    link: { label: "Live site", url: "https://ems-rho-blond.vercel.app/" },
  },
  {
    title: "MetricFlow",
    detail:
      "A data pipeline on Temporal that retries failed steps, with its own Prometheus metrics.",
    link: { label: "Code", url: "https://github.com/Tani1964/MetricFlow" },
  },
  {
    title: "Compiler X-ray",
    detail:
      "Shows each stage of a small compiler: tokens, syntax tree, intermediate code, instructions.",
    link: { label: "Code", url: "https://github.com/Tani1964/compiler_api" },
  },
  {
    title: "Pong",
    detail: "Written in 16-bit x86 assembly for DOS, with no libraries.",
    link: { label: "Code", url: "https://github.com/Tani1964/ping_pong" },
  },
];

export function findProject(slug: string): Project {
  const project = projects.find((p) => p.slug === slug);
  if (!project) throw new Error(`No project called ${slug}`);
  return project;
}

/** The next case study, going back to the first after the last. */
export function nextProject(slug: string): Project {
  const index = projects.findIndex((p) => p.slug === slug);
  return projects[(index + 1) % projects.length]!;
}
