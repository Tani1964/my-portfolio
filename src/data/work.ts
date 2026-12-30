import { employer } from "./profile";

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
      "Seat booking for scheduled buses in Nigeria. Two riders can’t buy the same seat, and a payment confirmed twice is handled once.",
    description:
      "How ComfortMe, a bus booking service, avoids selling a seat twice or handling a payment twice.",
    resume:
      "Designed and built the whole service for a client: seat booking, payments, refunds, admin console and mobile app. Seats can’t be sold twice, and a payment reported twice is handled once.",
    role: "Sole engineer: API, website, mobile app and hosting",
    stack: "TypeScript, Next.js, PostgreSQL, React Native, Paystack, Flutterwave",
    links: [{ label: "comfortmeng.com", url: "https://comfortmeng.com" }],
  },
  {
    slug: "runit",
    title: "RunIt",
    when: "2026",
    kind: "Personal project",
    summary:
      "Businesses fund campaigns, creators do the work, and a ledger accounts for all the money between the deposit and the bank withdrawal.",
    description:
      "How RunIt, a platform that pays creators in Nigeria, accounts for money from deposit to bank withdrawal.",
    resume:
      "A platform where businesses fund campaigns and creators are paid for approved work. Double-entry ledger, reserved budgets, and bank withdrawals that are safe to retry.",
    role: "Sole engineer",
    stack: "TypeScript, Next.js, MongoDB, Flutterwave",
    links: [{ label: "runit-tech.com", url: "https://www.runit-tech.com/" }],
  },
  {
    slug: "platform",
    title: "One platform, many products",
    when: "2026",
    kind: "Employment",
    summary: `A new product at ${employer} picks the database, sign-in and messaging it needs from about thirty Terraform modules, instead of starting from nothing.`,
    description: `How the products at ${employer} share one Kubernetes platform, described in Terraform.`,
    role: "I run the servers and wrote most of the Terraform",
    stack:
      "Kubernetes, Talos Linux, Ceph, Terraform, Flux, Keycloak, APISIX, CloudNativePG, Kafka, TigerBeetle",
    links: [],
  },
  {
    slug: "bank-ledger",
    title: "A bank that can’t lose track of money",
    when: "2026",
    kind: "Personal project",
    summary:
      "A double-entry ledger where the database itself rejects books that don’t balance. There’s a small one on the page for you to try.",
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
      "Files instead of a database, so nothing undoes a half-finished transfer for you. The program has to put the money back itself.",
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
    title: "Dona",
    detail:
      "Send a gift box in Lagos. You choose what goes in it, or they do. Built with one other developer.",
    link: { label: "Live site", url: "https://dona.ng/" },
  },
  {
    title: "CardCraft",
    detail:
      "Design a digital business card or a portfolio site, then share it by link, QR code or NFC tag.",
    link: { label: "Live site", url: "https://cardcraft-azure.vercel.app/" },
  },
  {
    title: "EMS",
    detail:
      "Course management for schools and training companies. Each gets its own branding, payments and wallet.",
    link: { label: "Live site", url: "https://ems-rho-blond.vercel.app/" },
  },
  {
    title: "Compiler X-ray",
    detail: "Shows what a small compiler does at each stage, from tokens to machine instructions.",
    link: { label: "Code", url: "https://github.com/Tani1964/compiler_api" },
  },
  {
    title: "Robot vacuum",
    detail:
      "An Arduino robot that cleans as it drives. When something is in the way, it stops, looks around and turns towards the clearer side.",
    link: { label: "Code", url: "https://github.com/Tani1964/obstacle_avioding_robot" },
  },
  {
    title: "Fractals",
    detail: "Branching trees drawn on a canvas, with sliders to bend them into something else.",
    link: { label: "Try it", url: "https://fractals-topaz.vercel.app/" },
  },
  {
    title: "Pong",
    detail: "In 16-bit x86 assembly for DOS, where even drawing the ball is your problem.",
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
