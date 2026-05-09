"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { useLocale } from "@/i18n/locale-context";

const cards = [
  {
    titleZh: "樱花设计系统",
    titleEn: "Sakura Design System",
    tag: "UI/UX",
    descZh: "从 token 到组件规范，沉淀跨业务复用能力。",
    descEn: "From design tokens to component specs for cross-product reuse.",
  },
  {
    titleZh: "配色辅助工具",
    titleEn: "Color Theory Tool",
    tag: "React",
    descZh: "交互式配色生成，内置可访问性检查。",
    descEn: "Interactive palette generation with accessibility checks.",
  },
  {
    titleZh: "数据指标看板",
    titleEn: "Metrics Dashboard",
    tag: "Data Viz",
    descZh: "将复杂指标通过可读性更高的视觉形态表达。",
    descEn: "Visualizing complex metrics with better readability.",
  },
];

export default function ExplorePage() {
  const { locale } = useLocale();
  return (
    <section>
      <PageHeader
        title={locale === "zh" ? "学习与探索" : "Discoveries & Projects"}
        subtitle={
          locale === "zh"
            ? "精选实验项目与设计探索，持续打磨技术与审美表达。"
            : "A curated collection of experiments and design explorations that refine both engineering and aesthetics."
        }
      />
      <div className="grid gap-5 md:grid-cols-12">
        <GlassCard className="overflow-hidden p-0 md:col-span-7">
          <div className="h-56 bg-[url('https://lh3.googleusercontent.com/aida-public/AB6AXuDFcLwywYUUzC5C9QtpBJYZPbwOg_PmpJZkgizVsYnPxZrWue8accQ7o3M6KNLD4nafwUSxizK_oba4xD1hst5nsmC20RJgcBmZqhLNJCQRVRbn7QrLH4Eb7XWsOZsqT0F9Y-rAsqkxTqcl0j-VHZhgU-PeM8jMBq7XqXHh2OT9-A0qjJUAttxaYIXQcRSbt0OwI6jf5GBQdIc7j9VMSxb_-4-CSC7zg6lbj1OyuQ1GQEWfR4keMmjj5aYI9iJUnTz00rsjl9sBK9M')] bg-cover bg-center" />
          <div className="p-6">
            <h2 className="mb-2 text-2xl font-bold text-primary">{locale === "zh" ? cards[0].titleZh : cards[0].titleEn}</h2>
            <p className="text-sm text-text-muted">{locale === "zh" ? cards[0].descZh : cards[0].descEn}</p>
          </div>
        </GlassCard>
        <div className="grid gap-4 md:col-span-5">
          {cards.slice(1).map((card) => (
            <GlassCard key={card.titleEn}>
              <h2 className="mb-2 text-lg font-semibold text-primary">{locale === "zh" ? card.titleZh : card.titleEn}</h2>
              <p className="mb-3 text-sm text-text-muted">{locale === "zh" ? card.descZh : card.descEn}</p>
              <span className="tag-pill">{card.tag}</span>
            </GlassCard>
          ))}
        </div>
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {cards.map((card) => (
          <div key={card.titleEn} className="rounded-2xl border border-white/70 bg-white/55 p-4 text-sm text-text-muted">
            <p className="font-semibold text-primary">{locale === "zh" ? card.titleZh : card.titleEn}</p>
            <p>{card.tag}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
