export type Locale = "zh" | "en";

export interface NavItem {
  href: string;
  key: "about" | "education" | "experience" | "skills" | "explore";
}

export interface MatchResult {
  score: number;
  conclusion: string;
  highlights: string[];
  gaps: string[];
  dimensions: { name: string; score: number }[];
}
