"use client";
/* eslint-disable @next/next/no-img-element */

import { MatchInputPanel } from "@/components/home/MatchInputPanel";
import { PageHeader } from "@/components/ui/PageHeader";
import { useLocale } from "@/i18n/locale-context";

export function AboutContent() {
  const { locale } = useLocale();

  return (
    <section className="relative">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-[10%] -top-[20%] h-[60vw] w-[60vw] rounded-full bg-pink-200/60 blur-[120px]" />
        <div className="absolute -bottom-[20%] -right-[10%] h-[70vw] w-[70vw] rounded-full bg-cyan-100/60 blur-[140px]" />
      </div>
      <PageHeader
        title={locale === "zh" ? "你好，我是 Mio。" : "Hi, I'm Mio."}
        subtitle={
          locale === "zh"
            ? "跨学科设计师与开发者，以同理心和精确度打造数字体验。"
            : "A cross-disciplinary designer and developer crafting digital experiences with empathy and precision."
        }
      />
      <section className="mb-8 flex flex-col items-center gap-12 rounded-xl border-[0.5px] border-white bg-white/60 p-8 shadow-lg shadow-primary/10 backdrop-blur-[30px] transition-transform duration-500 hover:scale-[1.01] md:flex-row md:p-12">
        <div className="relative shrink-0">
          <div className="absolute inset-0 scale-110 rounded-full bg-pink-200/60 blur-2xl" />
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCRk2qc64x5UlPOvANnS-SxWg736e20fikt3avCnLcw2GlO1NxNVuvou8eK9oRcHN_KlM5wi3cx1MiWfZ_yGQi0bjZ8S2RPfbpVvNR6A9B8Hdnxq7EyeLhnvuNKv6RcBFAPIznfgVRHdakJ66P_NywXuSCPDh-GW1vC5RJQGhgpC3RwOgePW3KhCLVTPZLDLRcDeg4NHiIksj3yfYxEisQbaSJqBLY62LEDVTKORHMJCD49l-wq-gE2sZQzZXLTNggF2KxDz4NIhzo"
            alt="profile"
            className="relative z-10 h-96 w-auto object-contain drop-shadow-xl"
          />
        </div>
        <div className="flex w-full flex-col gap-6">
          <div className="flex flex-col gap-4">
            <h2 className="text-[32px] font-semibold leading-[1.3] text-primary">{locale === "zh" ? "我的旅程" : "My Journey"}</h2>
            <div className="space-y-4 text-[18px] leading-[1.6] text-text-muted">
              <p>
                {locale === "zh"
                  ? "我是一名充满热情的跨学科设计师和开发者，致力于构建外观与手感同样出色的工具。我的方法将受 iOS 启发的界面结构与温暖、平易近人的美学结合在一起。"
                  : "I am a passionate cross-disciplinary designer and developer, building tools that feel as good as they look by blending iOS-inspired structure with approachable aesthetics."}
              </p>
              <p>
                {locale === "zh"
                  ? "无论是构建复杂设计系统，还是微调按钮动画，我都相信技术应该成为人类意图的自然延伸。欢迎来到我的数字便当盒。"
                  : "Whether crafting complex design systems or polishing button motion, I believe technology should be an elegant extension of human intent."}
              </p>
            </div>
            <div className="mt-2">
              <button className="flex w-max items-center gap-2 rounded-full border border-white/50 bg-gradient-to-r from-pink-200 to-pink-100 px-8 py-4 text-xs font-bold uppercase tracking-[0.05em] text-primary shadow-lg shadow-primary/20 transition-transform duration-200 hover:scale-95">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                  mail
                </span>
                {locale === "zh" ? "打个招呼" : "Say Hello"}
              </button>
            </div>
          </div>
          <div className="mt-2 rounded-xl border border-white/60 bg-white/40 p-0 shadow-sm">
            <MatchInputPanel embedded />
          </div>
        </div>
      </section>

      <div className="mb-2 mt-8">
        <h3 className="text-[32px] font-semibold leading-[1.3] text-text-main">{locale === "zh" ? "核心理念" : "Core Values"}</h3>
      </div>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="group flex flex-col items-start rounded-xl border-[0.5px] border-white bg-white/60 p-8 shadow-lg shadow-secondary/5 backdrop-blur-[30px] transition-all duration-300 hover:scale-[1.02]">
          <div className="mb-6 rounded-full bg-cyan-100 p-4 shadow-inner shadow-white/50 transition-transform duration-300 group-hover:scale-110">
            <span className="material-symbols-outlined text-3xl text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>
              favorite
            </span>
          </div>
          <h4 className="mb-2 text-[24px] font-semibold text-text-main">{locale === "zh" ? "同理心优先" : "Empathy First"}</h4>
          <p className="text-sm leading-6 text-text-muted">
            {locale === "zh"
              ? "设计首先是理解人。我优先理解真实用户需求，打造更包容、易用且可持续的体验。"
              : "Design starts with understanding people. I focus on real user needs to craft inclusive, usable, and sustainable experiences."}
          </p>
        </div>
        <div className="group flex flex-col items-start rounded-xl border-[0.5px] border-white bg-white/60 p-8 shadow-lg shadow-primary/5 backdrop-blur-[30px] transition-all duration-300 hover:scale-[1.02]">
          <div className="mb-6 rounded-full bg-pink-100 p-4 shadow-inner shadow-white/50 transition-transform duration-300 group-hover:scale-110">
            <span className="material-symbols-outlined text-3xl text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
              palette
            </span>
          </div>
          <h4 className="mb-2 text-[24px] font-semibold text-text-main">{locale === "zh" ? "触感工艺" : "Tactile Craft"}</h4>
          <p className="text-sm leading-6 text-text-muted">
            {locale === "zh"
              ? "通过微交互、层级和反馈，让界面不仅可用，更具可感知的品质与节奏。"
              : "Through micro-interactions, hierarchy, and feedback, interfaces feel not only usable but also tangible and alive."}
          </p>
        </div>
        <div className="group flex flex-col items-start rounded-xl border-[0.5px] border-white bg-white/60 p-8 shadow-lg shadow-[rgba(90,92,124,0.15)] backdrop-blur-[30px] transition-all duration-300 hover:scale-[1.02]">
          <div className="mb-6 rounded-full bg-indigo-100 p-4 shadow-inner shadow-white/50 transition-transform duration-300 group-hover:scale-110">
            <span className="material-symbols-outlined text-3xl text-indigo-500" style={{ fontVariationSettings: "'FILL' 1" }}>
              explore
            </span>
          </div>
          <h4 className="mb-2 text-[24px] font-semibold text-text-main">{locale === "zh" ? "无尽好奇心" : "Endless Curiosity"}</h4>
          <p className="text-sm leading-6 text-text-muted">
            {locale === "zh"
              ? "保持学习者心态，持续尝试新的技术栈与产品方法，把创新落到真实业务价值。"
              : "I keep a learner mindset, constantly exploring new stacks and product methods to turn innovation into business value."}
          </p>
        </div>
      </div>
    </section>
  );
}
