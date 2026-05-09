"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { useLocale } from "@/i18n/locale-context";

const skills = ["React", "TypeScript", "Next.js", "Tailwind CSS", "Design System", "AI Product"];
const softSkillsZh = ["沟通协作", "结构化表达", "问题拆解", "同理心"];
const softSkillsEn = ["Communication", "Structured Thinking", "Problem Solving", "Empathy"];

export default function SkillsPage() {
  const { locale } = useLocale();
  return (
    <section>
      <PageHeader
        title={locale === "zh" ? "技能特长" : "Skills"}
        subtitle={
          locale === "zh"
            ? "从工程能力到协作能力，构成完整的产品交付闭环。"
            : "From engineering capability to collaboration skills, forming a complete product delivery loop."
        }
      />
      <GlassCard className="mb-5">
        <h3 className="mb-4 text-xl font-semibold text-primary">{locale === "zh" ? "工程能力" : "Engineering"}</h3>
        <div className="flex flex-wrap gap-3">
          {skills.map((s) => (
            <span key={s} className="tag-pill px-4 py-2 text-sm">
              {s}
            </span>
          ))}
        </div>
      </GlassCard>
      <GlassCard>
        <h3 className="mb-4 text-xl font-semibold text-primary">{locale === "zh" ? "软技能" : "Soft Skills"}</h3>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {(locale === "zh" ? softSkillsZh : softSkillsEn).map((item) => (
            <div key={item} className="rounded-2xl border border-white/70 bg-white/70 p-3 text-center text-sm text-text-muted">
              {item}
            </div>
          ))}
        </div>
      </GlassCard>
    </section>
  );
}
