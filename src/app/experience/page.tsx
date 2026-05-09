"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { useLocale } from "@/i18n/locale-context";

const exp = [
  {
    company: "TechFlow Innovators",
    roleZh: "高级产品设计师",
    roleEn: "Senior Product Designer",
    period: "2021 - 至今",
    itemsZh: ["主导核心产品重构，提升留存率", "搭建设计系统覆盖 5 条产品线", "推动设计评审机制常态化"],
    itemsEn: [
      "Led core product redesign and improved retention",
      "Built a design system across 5 product lines",
      "Established a regular design review workflow",
    ],
  },
  {
    company: "Creative Canvas Agency",
    roleZh: "UI 工程师",
    roleEn: "UI Engineer",
    period: "2018 - 2021",
    itemsZh: ["打通设计到代码交付链路", "优化核心页面性能与加载速度"],
    itemsEn: ["Bridged design-to-code delivery", "Improved performance of key client-facing pages"],
  },
];

export default function ExperiencePage() {
  const { locale } = useLocale();
  return (
    <div>
      <PageHeader
        title={locale === "zh" ? "工作经历" : "Experience"}
        subtitle={
          locale === "zh"
            ? "将设计系统化思维应用于真实业务，持续提升产品与团队效率。"
            : "Applying systematic design thinking in real products to improve product quality and team efficiency."
        }
      />
      <div className="relative ml-2 space-y-6 border-l-2 border-primary/20 pl-6">
        {exp.map((item) => (
          <GlassCard key={item.company} className="relative">
            <span className="absolute -left-10 top-8 h-3 w-3 rounded-full bg-primary" />
            <p className="text-xl font-semibold text-primary">{locale === "zh" ? item.roleZh : item.roleEn}</p>
            <p className="text-text-muted">{item.company}</p>
            <p className="mb-3 mt-1 text-sm text-text-muted">{item.period}</p>
            <ul className="space-y-2 text-sm leading-6 text-text-muted">
              {(locale === "zh" ? item.itemsZh : item.itemsEn).map((line) => (
                <li key={line}>• {line}</li>
              ))}
            </ul>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
