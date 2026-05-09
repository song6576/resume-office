"use client";

import { useI18n } from "@/i18n/locale-context";
import { MatchResult } from "@/types";

interface Props {
  open: boolean;
  result: MatchResult | null;
  onClose: () => void;
}

export function MatchResultModal({ open, result, onClose }: Props) {
  const dict = useI18n();
  if (!open || !result) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/30 px-4">
      <div className="glass-card w-full max-w-2xl rounded-2xl p-6">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="text-xl font-bold text-primary">AI 匹配结果 / AI Match</h3>
          <button onClick={onClose} className="rounded-full border px-3 py-1 text-sm">
            {dict.close}
          </button>
        </div>
        <div className="mb-5 grid grid-cols-2 gap-3 md:grid-cols-4">
          {result.dimensions.map((d) => (
            <div key={d.name} className="rounded-xl bg-white/70 p-3">
              <p className="text-xs text-text-muted">{d.name}</p>
              <p className="text-lg font-bold text-primary">{d.score}</p>
            </div>
          ))}
        </div>
        <p className="mb-4 text-3xl font-bold text-primary">{result.score}</p>
        <p className="mb-4 text-sm text-text-muted">{result.conclusion}</p>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <p className="mb-2 font-semibold">Highlights</p>
            <ul className="list-disc space-y-1 pl-4 text-sm text-text-muted">
              {result.highlights.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-2 font-semibold">Gaps</p>
            <ul className="list-disc space-y-1 pl-4 text-sm text-text-muted">
              {result.gaps.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
