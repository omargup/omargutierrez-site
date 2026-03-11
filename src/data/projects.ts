export interface Project {
  title: string;
  description: string;
  category: "research" | "creative";
  tags: string[];
  link?: string;
}

export const projects: Project[] = [
  {
    title: "Neural Style Transfer Engine",
    description:
      "A deep learning system for artistic style transfer using convolutional neural networks with real-time inference capabilities.",
    category: "creative",
    tags: ["PyTorch", "Computer Vision", "GANs"],
    link: "https://github.com/omargutierrez",
  },
  {
    title: "LLM-Powered Code Assistant",
    description:
      "An AI agent that uses large language models to assist developers with code generation, debugging, and documentation.",
    category: "creative",
    tags: ["LLMs", "Agents", "Python"],
    link: "https://github.com/omargutierrez",
  },
  {
    title: "Federated Learning Framework",
    description:
      "A privacy-preserving machine learning framework for distributed training across multiple institutions.",
    category: "research",
    tags: ["Federated Learning", "Privacy", "Distributed Systems"],
  },
  {
    title: "Graph Neural Networks for Molecular Property Prediction",
    description:
      "Applying GNNs to predict molecular properties for drug discovery applications.",
    category: "research",
    tags: ["GNNs", "Drug Discovery", "Chemistry"],
  },
];
