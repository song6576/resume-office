import { Locale, MatchResult } from "@/types";

const zhResult: MatchResult = {
  score: 86,
  conclusion: "匹配度较高，建议进入下一轮沟通。",
  highlights: ["系统化前端经验扎实", "设计与研发协同能力强", "具备 AI 产品落地意识"],
  gaps: ["可补充更大规模性能优化案例", "可增加跨团队管理经验说明"],
  dimensions: [
    { name: "技术深度", score: 88 },
    { name: "项目经验", score: 84 },
    { name: "业务理解", score: 85 },
    { name: "沟通协作", score: 90 },
  ],
};

const enResult: MatchResult = {
  score: 86,
  conclusion: "Strong match. Recommend moving to next-round interview.",
  highlights: [
    "Solid and systematic frontend engineering background",
    "Strong design-engineering collaboration skills",
    "Practical AI product delivery mindset",
  ],
  gaps: [
    "Add more large-scale performance optimization cases",
    "Add more cross-team leadership examples",
  ],
  dimensions: [
    { name: "Technical Depth", score: 88 },
    { name: "Project Experience", score: 84 },
    { name: "Business Context", score: 85 },
    { name: "Communication", score: 90 },
  ],
};

export async function mockMatchJd(_: string, locale: Locale): Promise<MatchResult> {
  await new Promise((resolve) => setTimeout(resolve, 1800));
  return locale === "zh" ? zhResult : enResult;
}
