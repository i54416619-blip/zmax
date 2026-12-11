'use client';

import { ArrowUpRight } from 'lucide-react';
import { PRICING_TIERS } from '@/data/landingData';

interface PricingSectionProps {
  onSelectPlan: (planValue: string) => void;
}

export default function PricingSection({ onSelectPlan }: PricingSectionProps) {
  return (
    <section id="pricing" className="border-b border-hairline">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-hairline">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-vermilion">
              02 / TRANSPARENT LEDGER
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight text-warm-paper">
              Flat-rate <span className="italic text-stone-muted">investment.</span>
            </h2>
          </div>
          <p className="font-sans text-sm sm:text-base text-stone-muted max-w-md">
            No monthly agency retainers. Choose a scope below to pre-fill your WhatsApp brief.
          </p>
        </div>

        {/* 3-Column Glassmorphic Ledger */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-8">
          {PRICING_TIERS.map((tier) => (
            <article
              key={tier.id}
              className={`rounded-2xl p-8 flex flex-col justify-between gap-10 border transition-all duration-200 ${
                tier.popular
                  ? 'glass-panel border-vermilion/60'
                  : 'glass-panel-soft border-hairline hover:border-hairline-strong'
              }`}
            >
              <div className="flex flex-col gap-6">
                <header className="flex flex-col gap-4 border-b border-hairline pb-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs text-stone-muted">
                      {tier.index} / {tier.name.toUpperCase()}
                    </span>
                    {tier.popular && (
                      <span className="font-mono text-[10px] font-semibold tracking-[0.14em] uppercase rounded-full px-3 py-1 bg-vermilion text-white">
                        MOST REQUESTED
                      </span>
                    )}
                  </div>

                  <div className="flex items-baseline gap-3">
                    <span className="font-serif text-5xl sm:text-6xl text-warm-paper tracking-tight tabular-nums">
                      {tier.price}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-stone-muted">
                      {tier.cadence}
                    </span>
                  </div>

                  <p className="font-sans text-sm text-stone-muted leading-relaxed">
                    {tier.summary}
                  </p>
                </header>

                <ul className="flex flex-col gap-3">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 font-sans text-sm text-warm-paper"
                    >
                      <span className="font-mono text-vermilion text-xs mt-0.5">+</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <footer>
                <a
                  href="#lead-form"
                  onClick={() => onSelectPlan(tier.planValue)}
                  className={`w-full inline-flex items-center justify-between rounded-full px-6 py-4 font-mono text-xs uppercase tracking-[0.12em] transition-all duration-200 ${
                    tier.popular
                      ? 'bg-vermilion hover:bg-vermilion-hover text-white font-semibold'
                      : 'border border-hairline-strong hover:border-warm-paper text-warm-paper'
                  }`}
                >
                  <span className="tabular-nums">{tier.ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
