/** Facts used by more than one page. The résumé and the home page read the same ones. */

export const person = {
  name: "Tani Ifegbesan",
  fullName: "Tanitoluwa Ifegbesan",
  role: "Software engineer",
  location: "Lagos, Nigeria",
  email: "ifegbesan6@gmail.com",
  github: "https://github.com/Tani1964",
  linkedin: "https://www.linkedin.com/in/tani-ifegbesan-3614b6234",
  resume: "/tani-ifegbesan-resume.pdf",
};

export const employer = "Fifty4Pay";

interface Job {
  when: string;
  title: string;
  org?: string;
  place?: string;
  /** For the home page. */
  summary: string;
  /** For the résumé. */
  points: string[];
  links?: { name: string; url: string }[];
}

export const jobs: Job[] = [
  {
    when: "2025 – now",
    title: "Software engineer",
    org: employer,
    place: "Remote",
    summary:
      "I run the platform our products are deployed on, from bare-metal servers on our own premises up to Kubernetes. I build features in the products too: insurance, pensions, and disputes over medical payments.",
    points: [
      "Wrote most of the Terraform behind the shared Kubernetes platform: about thirty reusable modules for databases, messaging, sign-in, routing and secrets.",
      "Manage the on-premises, bare-metal infrastructure: physical servers running Ceph storage, Talos Linux and Kubernetes.",
      "Run single sign-on with Keycloak, traffic through Apache APISIX, and image delivery with Flux.",
      "Ship product features in TypeScript, Go, Python and Rust, across insurance, pensions and medical payment disputes.",
    ],
  },
  {
    when: "2025 – 2026",
    title: "Client projects",
    summary:
      "ComfortMe is the largest. I’ve also built websites for a law firm, a mining company, a roof-treatment company and a footwear brand.",
    points: [
      "Built ComfortMe, described below, and websites for BSY Legal, Inter-Sol, GoNano and Bos Kona. All five are live.",
    ],
    links: [
      { name: "BSY Legal", url: "https://www.bsylegal.com/" },
      { name: "Inter-Sol", url: "https://www.inter-solminingltd.com/" },
      { name: "GoNano", url: "https://go-nano-web-app.vercel.app/" },
      { name: "Bos Kona", url: "https://www.boskona.com/" },
    ],
  },
  {
    when: "2022 – 2025",
    title: "Software engineer",
    org: "Runit Technologies",
    place: "Lagos",
    summary:
      "I built web and mobile products at a small software company. One was a mobile app and admin dashboard for ACSII, an African and Caribbean sustainability and investment initiative.",
    points: [
      "Built web and mobile products for clients, including a mobile app and admin dashboard for ACSII, an African and Caribbean investment initiative.",
    ],
    links: [{ name: "ACSII", url: "https://africancaribbeansummit.com/" }],
  },
];

export const community = [
  {
    title: "Team lead, Microsoft Learn Student Ambassadors",
    org: "University of Lagos",
    detail: "I teach and mentor students in backend engineering and distributed systems.",
  },
  {
    title: "Assistant software director, NACOS",
    org: "University of Lagos",
    detail: "I help run workshops and hackathons for the computing students’ association.",
  },
  {
    title: "President, Youth Arm",
    org: "Strategic Women and Youth Institute",
    detail: "I led its youth bootcamp and community technology work.",
  },
];

export const education = {
  degree: "BSc Computer Science",
  school: "University of Lagos",
  status: "in progress",
  certificates:
    "Certificates from IBM, Duke University and Johns Hopkins University, most recently IBM COBOL Basics (2026).",
};

export const skills = [
  { area: "Languages", items: "TypeScript, Go, Python, Rust, C#, SQL, COBOL" },
  { area: "Backend", items: "Node.js, Next.js, ASP.NET Core, FastAPI, Temporal, Kafka" },
  { area: "Data", items: "PostgreSQL, TigerBeetle, Redis, MongoDB" },
  {
    area: "Platform",
    items: "Kubernetes, Talos Linux, Ceph, Terraform, Flux, Docker, Keycloak, APISIX, Prometheus",
  },
  { area: "Frontend", items: "React, React Native" },
];
