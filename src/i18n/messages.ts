import { Locale, NavItem } from "@/types";

export const navItems: NavItem[] = [
  { href: "/about", key: "about" },
  { href: "/education", key: "education" },
  { href: "/experience", key: "experience" },
  { href: "/skills", key: "skills" },
  { href: "/explore", key: "explore" },
];

export const messages = {
  zh: {
    brand: "Mio.Dev",
    nav: {
      about: "关于",
      education: "教育",
      experience: "工作",
      skills: "技能",
      explore: "发现",
    },
    footer: "用心设计",
    startMatch: "开始匹配",
    matching: "正在智能分析，请稍候...",
    close: "关闭",
  },
  en: {
    brand: "Mio.Dev",
    nav: {
      about: "About",
      education: "Education",
      experience: "Experience",
      skills: "Skills",
      explore: "Discovery",
    },
    footer: "Designed with care",
    startMatch: "Start Match",
    matching: "Analyzing your JD, please wait...",
    close: "Close",
  },
} as const;

export function t(locale: Locale) {
  return messages[locale];
}
