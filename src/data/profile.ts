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

interface Job {
  when: string;
  title: string;
  org: string;
  url?: string;
  place: string;
  /** For the home page. */
  summary: string;
  /** For the résumé. */
  points: string[];
}

export const jobs: Job[] = [
  {
    when: "2025 – now",
    title: "Software engineer",
    org: "NewWave Technologies",
    place: "Remote",
    summary:
      "I run the Kubernetes platform that the company’s products share, and build features in the products themselves: insurance, pensions, and the handling of medical payment disputes.",
    points: [
      "Wrote most of the Terraform behind the shared platform: about thirty reusable modules for databases, messaging, identity, routing and secrets, and a separate stack for each service.",
      "Look after single sign-on with Keycloak, traffic through Apache APISIX, and image delivery with Flux.",
      "Ship features in TypeScript, Go, Python and Rust across insurance, pension and dispute-handling products.",
    ],
  },
  {
    when: "2022 – 2025",
    title: "Software engineer",
    org: "Runit Technologies",
    place: "Lagos",
    url: "https://www.runit-tech.com/",
    summary:
      "A small software company, where I designed and built web and mobile products for clients, and worked on RunIt, its own platform for paid creator campaigns.",
    points: [
      "Led design and development for client organisations in law, mining, fashion and public events.",
      "Worked on RunIt, where businesses fund campaigns and creators are paid for verified work.",
    ],
  },
];

export const clientSites = [
  { name: "BSY Legal", url: "https://www.bsylegal.com/" },
  { name: "Inter-Sol", url: "https://www.inter-solminingltd.com/" },
  { name: "ACSII", url: "https://africancaribbeansummit.com/" },
  { name: "Bos Kona", url: "https://www.boskona.com/" },
];

export const community = [
  {
    title: "Team lead, Microsoft Learn Student Ambassadors",
    org: "University of Lagos",
    detail: "Teaching and mentoring students in backend engineering and distributed systems.",
  },
  {
    title: "Assistant software director, NACOS",
    org: "University of Lagos",
    detail: "Workshops and hackathons for the computing students’ association.",
  },
  {
    title: "President, Youth Arm",
    org: "Strategic Women and Youth Institute",
    detail: "Led its youth bootcamp and community technology work.",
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
  { area: "Platform", items: "Kubernetes, Terraform, Flux, Docker, Keycloak, APISIX, Prometheus" },
  { area: "Frontend", items: "React, React Native" },
];
