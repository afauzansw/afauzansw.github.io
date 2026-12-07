export type Project = {
  id: string;
  title: string;
  summary: string;
  stack: string[];
  year: number;
  link?: string;
  repo?: string;
  cover: { src: string; width?: number; height?: number; alt: string };
};
