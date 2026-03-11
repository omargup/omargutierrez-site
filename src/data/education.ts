export interface Education {
  degree: string;
  institution: string;
  period: string;
  description?: string;
}

export const education: Education[] = [
  {
    degree: "PhD in Computer Science",
    institution: "University Name",
    period: "2022 — Present",
    description:
      "Research focus on machine learning, deep learning, and AI-powered creative tools.",
  },
  {
    degree: "MSc in Computer Science",
    institution: "University Name",
    period: "2020 — 2022",
    description: "Thesis on deep learning methods for natural language processing.",
  },
  {
    degree: "BSc in Computer Science",
    institution: "University Name",
    period: "2016 — 2020",
  },
];
