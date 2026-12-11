'use client';

import { useEffect } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import type { PortfolioBuild } from '@/data/landingData';

interface PreviewModalProps {
  build: PortfolioBuild | null;
  onClose: () => void;
}

export default function PreviewModal({ build, onClose }: PreviewModalProps) {
  useEffect(() => {
    if (!build) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [build, onClose]);

  if (!build) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-obsidian/90 backdrop-blur-md flex items-center justify-center p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="preview-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="glass-panel rounded-2xl border border-hairline-strong max-w-xl w-full flex flex-col overflow-hidden">
        {/* Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-hairline">
          <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-vermilion">
            CASE {build.index} · {build.sector}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex items-center justify-center w-8 h-8 border border-hairline text-stone-muted hover:text-warm-paper hover:border-hairline-strong transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h3
              id="preview-modal-title"
              className="font-serif text-4xl text-warm-paper tracking-tight"
            >
              {build.title}
            </h3>
            <p className="font-mono text-xs text-stone-muted">{build.url}</p>
          </div>

          <p className="font-sans text-base leading-relaxed text-stone-muted">{build.summary}</p>

          <div className="grid grid-cols-2 gap-4 border-y border-hairline py-4">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-stone-muted">
                Turnaround
              </div>
              <div className="font-mono text-sm text-warm-paper mt-1">{build.turnaround}</div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-stone-muted">
                Measured Impact
              </div>
              <div className="font-mono text-sm text-emerald-live mt-1">{build.outcome}</div>
            </div>
          </div>

          <ul className="flex flex-col gap-2">
            {build.highlights.map((item) => (
              <li
                key={item}
                className="font-mono text-xs text-warm-paper flex items-center gap-2.5"
              >
                <span className="text-vermilion">—</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-hairline flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onClose}
            className="font-mono text-xs uppercase tracking-wider text-stone-muted hover:text-warm-paper transition-colors"
          >
            Close [ESC]
          </button>
          <a
            href="#lead-form"
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-full bg-vermilion hover:bg-vermilion-hover text-white font-mono text-xs font-semibold uppercase tracking-[0.12em] px-5 py-3 transition-colors"
          >
            <span>Commission Similar</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
