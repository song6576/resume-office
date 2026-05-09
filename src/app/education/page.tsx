"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { useLocale } from "@/i18n/locale-context";

const records = [
  {
    titleZh: "计算机科学硕士",
    titleEn: "M.S. in Computer Science",
    school: "Stanford University",
    year: "2021 - 2023",
    tags: ["HCI", "Machine Learning", "Advanced Algorithms"],
  },
  {
    titleZh: "设计学学士",
    titleEn: "B.A. in Design",
    school: "UC Berkeley",
    year: "2017 - 2021",
    tags: ["Visual Design", "Web Development", "Leadership"],
  },
];

export default function EducationPage() {
  const { locale } = useLocale();
  return (
    <div>
      <PageHeader
        title={locale === "zh" ? "教育背景" : "Education"}
        subtitle={
          locale === "zh"
            ? "学术路径与持续学习共同构成了我的专业基础。"
            : "Academic milestones and continuous learning shape my professional foundation."
        }
      />
      <div className="space-y-5">
        {records.map((item) => (
          <GlassCard key={item.titleEn} className="relative overflow-hidden">
            <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-pink-200/30 blur-2xl" />
            <p className="relative text-xl font-semibold text-primary">{locale === "zh" ? item.titleZh : item.titleEn}</p>
            <p className="relative text-text-muted">{item.school}</p>
            <p className="relative mt-1 text-sm text-text-muted">{item.year}</p>
            <div className="relative mt-4 flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <span key={tag} className="tag-pill">
                  {tag}
                </span>
              ))}
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
