'use client';

import { useState } from 'react';
import { Monitor, Smartphone, ArrowUpRight } from 'lucide-react';

export default function HeroSection() {
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');

  return (
    <section className="relative border-b border-hairline editorial-grain overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 pt-14 pb-16 lg:pt-24 lg:pb-24">
        {/* Top Editorial Meta Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-hairline">
          <div className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.16em] uppercase text-stone-muted">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-live" />
            <span>ACCEPTING Q4 BUILDS · 48-HOUR TURNAROUND</span>
          </div>
          <div className="font-mono text-[11px] tracking-[0.16em] uppercase text-warm-paper">
            STARTER PACKAGES FROM <span className="text-vermilion font-semibold">₹999</span>
          </div>
        </div>

        {/* Asymmetrical 12-Column Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 pt-10 lg:pt-14 items-end">
          {/* Left 7 Cols: High-Contrast Serif/Sans Headline */}
          <div className="lg:col-span-7 flex flex-col items-start gap-8">
            <h1 className="font-serif text-[clamp(3rem,6.5vw,5.75rem)] leading-[0.96] tracking-[-0.03em] text-warm-paper">
              Websites crafted to{' '}
              <span className="italic text-vermilion font-normal">outperform</span>{' '}
              generic templates.
            </h1>

            <p className="font-sans text-base sm:text-lg leading-relaxed text-stone-muted max-w-xl">
              zmax is an independent web architecture studio. We design and ship bespoke,
              responsive Next.js flagships in 48 hours—engineered to route high-intent buyers
              straight to your WhatsApp.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#lead-form"
                className="inline-flex items-center gap-3 rounded-full bg-vermilion hover:bg-vermilion-hover text-white font-mono text-xs font-semibold tracking-[0.12em] uppercase px-7 py-4 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-warm-paper"
              >
                <span>Start Your Build — ₹999</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full glass-panel-soft border border-hairline-strong hover:border-warm-paper text-warm-paper font-mono text-xs tracking-[0.12em] uppercase px-7 py-4 transition-colors duration-200"
              >
                <span>Explore Index</span>
              </a>
            </div>
          </div>

          {/* Right 5 Cols: Interactive Responsive Specimen */}
          <div className="lg:col-span-5 flex flex-col rounded-2xl border border-hairline glass-panel overflow-hidden">
            {/* Specimen Toolbar */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-hairline">
              <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-stone-muted">
                LIVE SPECIMEN · {viewport === 'desktop' ? '1440PX' : '390PX'}
              </span>
              <div className="inline-flex border border-hairline" role="group" aria-label="Preview breakpoint">
                <button
                  type="button"
                  onClick={() => setViewport('desktop')}
                  aria-pressed={viewport === 'desktop'}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                    viewport === 'desktop'
                      ? 'bg-warm-paper text-obsidian'
                      : 'text-stone-muted hover:text-warm-paper'
                  }`}
                >
                  <Monitor className="w-3 h-3" aria-hidden="true" />
                  <span>Desktop</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewport('mobile')}
                  aria-pressed={viewport === 'mobile'}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                    viewport === 'mobile'
                      ? 'bg-warm-paper text-obsidian'
                      : 'text-stone-muted hover:text-warm-paper'
                  }`}
                >
                  <Smartphone className="w-3 h-3" aria-hidden="true" />
                  <span>Mobile</span>
                </button>
              </div>
            </div>

            {/* Interactive Specimen Stage */}
            <div className="p-5 sm:p-6 flex justify-center bg-white/35 min-h-[290px] items-center">
              <div
                className={`rounded-xl border border-hairline-strong glass-panel-soft transition-all duration-300 ease-out overflow-hidden ${
                  viewport === 'mobile' ? 'w-[230px]' : 'w-full'
                }`}
              >
                <div className="px-3.5 py-2.5 border-b border-hairline flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-stone-muted">
                    MERIDIAN.IN
                  </span>
                  <span className="font-mono text-[10px] text-emerald-live">99/100</span>
                </div>

                <div className="p-4 flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-vermilion">
                      B2B FLAGSHIP
                    </span>
                    <p
                      className={`font-serif text-warm-paper leading-tight ${
                        viewport === 'mobile' ? 'text-xl' : 'text-2xl'
                      }`}
                    >
                      Freight clarity, <span className="italic text-stone-muted">delivered.</span>
                    </p>
                  </div>

                  <div
                    className={`grid gap-2 border-t border-hairline pt-3 ${
                      viewport === 'mobile' ? 'grid-cols-1' : 'grid-cols-3'
                    }`}
                  >
                    <div className="border border-hairline px-2.5 py-2">
                      <div className="font-mono text-[9px] uppercase text-stone-muted">LCP</div>
                      <div className="font-mono text-sm text-warm-paper">0.6s</div>
                    </div>
                    <div className="border border-hairline px-2.5 py-2">
                      <div className="font-mono text-[9px] uppercase text-stone-muted">Leads</div>
                      <div className="font-mono text-sm text-warm-paper">+42%</div>
                    </div>
                    <div className="border border-hairline px-2.5 py-2">
                      <div className="font-mono text-[9px] uppercase text-stone-muted">Build</div>
                      <div className="font-mono text-sm text-warm-paper">48h</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Specimen Footer Specs */}
            <div className="grid grid-cols-3 border-t border-hairline divide-x divide-hairline">
              <div className="px-4 py-3">
                <div className="font-mono text-[10px] uppercase tracking-wider text-stone-muted">
                  Speed
                </div>
                <div className="font-mono text-xs text-warm-paper mt-0.5">99 Lighthouse</div>
              </div>
              <div className="px-4 py-3">
                <div className="font-mono text-[10px] uppercase tracking-wider text-stone-muted">
                  Routing
                </div>
                <div className="font-mono text-xs text-warm-paper mt-0.5">WhatsApp API</div>
              </div>
              <div className="px-4 py-3">
                <div className="font-mono text-[10px] uppercase tracking-wider text-stone-muted">
                  Starting
                </div>
                <div className="font-mono text-xs text-vermilion mt-0.5">₹999 INR</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
