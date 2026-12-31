import type { IconType } from "react-icons";

export type About = {
  tagline: string;
  paragraphs: string[];
  skills: Skill[];
};

export type Skill = { name: string; icon: IconType; note?: string };
