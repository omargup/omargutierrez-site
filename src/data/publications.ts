export interface Publication {
  title: string;
  authors: string;
  venue: string;
  year: number;
  link?: string;
}

export const publications: Publication[] = [
  {
    title: "Efficient Fine-Tuning Strategies for Large Language Models",
    authors: "Omar Gutiérrez, Jane Smith, John Doe",
    venue: "International Conference on Machine Learning (ICML)",
    year: 2025,
    link: "#",
  },
  {
    title: "Privacy-Preserving Federated Learning with Differential Guarantees",
    authors: "Omar Gutiérrez, Alice Johnson",
    venue: "Neural Information Processing Systems (NeurIPS)",
    year: 2024,
    link: "#",
  },
  {
    title: "Graph Neural Networks for Molecular Property Prediction: A Survey",
    authors: "Omar Gutiérrez, Bob Williams, Carol Lee",
    venue: "ACM Computing Surveys",
    year: 2023,
    link: "#",
  },
];
