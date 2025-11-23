
export interface Project {
  id: number;
  title: string;
  description: string; // Short description for the card
  role: string;
  // Details for the full page
  challenge: string;
  solution: string;
  technologies: string[];
  results: string[];
}

export interface ProcessStep {
  id: number;
  title: string;
  description: string;
  icon: string;
}
