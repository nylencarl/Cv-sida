export const profile = {
  name: "Carl Nylén",
  handle: "carl.nylén",
  role: "Dataanalytiker",
  location: "Mölndal",
  year: "2026",
  linkedin: "https://www.linkedin.com/in/carlnylén",
  photo: "/me.jpg",
  tagline: "Dataanalytiker som läser mönster i siffror.",
  kicker: "bi_analyst",
  bio: "Jag har alltid haft ett genuint intresse för data och siffror och jag tycker om att utforska samband och mönster som kan leda till bättre insikter och smartare beslut. För mig är inte data bara statistik — det är ett sätt att förstå verksamheten på djupet och skapa konkret värde.",
  bioCoda:
    "Det är den nyfikenheten och drivkraften jag vill ta med mig in i en arbetsplats, där både jag kan bidra och utvecklas vidare.",
} as const;

export const facts = [
  { label: "Utbildning", value: "Yh Akademin Mölndal" },
  { label: "Inriktning", value: "BI-analyst med AI-kompetens" },
  { label: "Fokusämnen", value: "Databaser · AI · Visualisering · Power BI" },
] as const;

export type Skill = { name: string; value: number; note?: string };

export const skills: Skill[] = [
  { name: "SQL", value: 4 },
  { name: "Python", value: 4 },
  { name: "Power BI", value: 4 },
  { name: "Excel", value: 3 },
  { name: "Visualisering", value: 5 },
  { name: "Statistik", value: 4 },
];

export type Focus = { name: string; value: number };

export const focus: Focus[] = [
  { name: "Datavetenskap", value: 40 },
  { name: "Statistik", value: 30 },
  { name: "Visualisering", value: 20 },
  { name: "Projektledning", value: 10 },
];

export type KPI = {
  value: string;
  label: string;
  note: string;
  trend?: "up" | "flat";
};

export const kpis: KPI[] = [
  { value: "5 / 5", label: "visualisering", note: "egenbedömd nivå", trend: "up" },
  { value: "4 / 5", label: "power_bi",     note: "rapport + modell", trend: "up" },
  { value: "4 / 5", label: "statistik",    note: "inferens + test", trend: "up" },
  { value: "40 %",  label: "datavetenskap", note: "andel av arbetet", trend: "flat" },
];

export type Project = {
  code: string;
  title: string;
  summary: string;
  tags: string[];
  href: string | null;
};

export const projects: Project[] = [
  {
    code: "01",
    title: "Radioaktivt avfall i Västerbottens skog",
    summary:
      "Studerade mängden radioaktivt avfall i västerbottniska skogar genom egen datainsamling och analys — från fältmätning till rapport och visualisering av spridningsmönster.",
    tags: ["Datainsamling", "Analys", "Miljödata"],
    href: null,
  },
];

export const contact = {
  linkedin: profile.linkedin,
  // TODO: lägg till e-post när den är bestämd
  email: null as string | null,
} as const;
