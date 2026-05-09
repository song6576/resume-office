"use client";

import { useState } from "react";
import { useI18n, useLocale } from "@/i18n/locale-context";
import { mockMatchJd } from "@/services/public.service";
import { MatchResult } from "@/types";
import { LoadingOverlay } from "../ui/LoadingOverlay";
import { MatchResultModal } from "./MatchResultModal";

interface MatchInputPanelProps {
  embedded?: boolean;
}

export function MatchInputPanel({ embedded = false }: MatchInputPanelProps) {
  const dict = useI18n();
  const { locale } = useLocale();
  const [jdText, setJdText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<MatchResult | null>(null);
  const [open, setOpen] = useState(false);

  const onMatch = async () => {
    if (jdText.trim().length < 20) return;
    setLoading(true);
    const data = await mockMatchJd(jdText, locale);
    setResult(data);
    setLoading(false);
    setOpen(true);
  };

  return (
    <>
      <section
        className={`relative rounded-2xl p-6 ${
          embedded ? "rounded-xl border border-white/60 bg-white/40 p-6 shadow-sm" : "glass-card"
        }`}
      >
        {loading ? <LoadingOverlay text={dict.matching} /> : null}
        <h3 className="mb-2 flex items-center gap-2 text-xl font-semibold text-primary">
          <span className="material-symbols-outlined">auto_awesome</span>
          {locale === "zh" ? "智能 JD 匹配" : "Smart JD Match"}
        </h3>
        <p className="mb-3 text-sm text-text-muted">
          {locale === "zh"
            ? "输入职位描述（JD），快速获取与岗位的匹配结果。"
            : "Paste a job description to instantly evaluate role compatibility."}
        </p>
        <textarea
          value={jdText}
          onChange={(e) => setJdText(e.target.value)}
          className="h-32 w-full rounded-xl border-2 border-[#d5c2c6] bg-white/70 p-4 outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary/40"
          placeholder={locale === "zh" ? "粘贴职位描述..." : "Paste job description..."}
        />
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs text-text-muted">{jdText.length} / 8000</span>
          <button
            onClick={onMatch}
            className="flex items-center gap-1 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white disabled:opacity-50"
            disabled={loading}
          >
            {dict.startMatch}
            <span className="material-symbols-outlined text-base">search</span>
          </button>
        </div>
      </section>
      <MatchResultModal open={open} result={result} onClose={() => setOpen(false)} />
    </>
  );
}
