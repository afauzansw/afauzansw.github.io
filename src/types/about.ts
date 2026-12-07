export type About = {
  tagline: string;
  paragraphs: string[];
  skills: Skill[];
};

export type Skill = { name: string; icon: string; note?: string };
