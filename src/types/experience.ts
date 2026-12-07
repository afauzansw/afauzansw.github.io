export type Experience = {
  id: string;
  company: string;
  role: string;
  period: string;
  start: string;
  end?: string;
  isCurrent?: boolean;
  summary?: string;
  point?: string[];
  stack?: string[];
};
