export interface Course {
  title: string;
  role: string;
  institution: string;
  period: string;
  description: string;
}

export const courses: Course[] = [
  {
    title: "Introduction to Machine Learning",
    role: "Teaching Assistant",
    institution: "University Name",
    period: "Fall 2023",
    description:
      "Supervised learning, unsupervised learning, model evaluation, and practical implementations in Python.",
  },
  {
    title: "Deep Learning",
    role: "Teaching Assistant",
    institution: "University Name",
    period: "Spring 2023",
    description:
      "Neural networks, CNNs, RNNs, transformers, and hands-on projects with PyTorch.",
  },
  {
    title: "Python Programming",
    role: "Instructor",
    institution: "University Name",
    period: "Fall 2022",
    description:
      "Fundamentals of Python programming, data structures, algorithms, and software development practices.",
  },
  {
    title: "AI Agents & Applications",
    role: "Guest Lecturer",
    institution: "University Name",
    period: "Spring 2024",
    description:
      "Building AI agents with LLMs, prompt engineering, tool use, and multi-agent systems.",
  },
];
