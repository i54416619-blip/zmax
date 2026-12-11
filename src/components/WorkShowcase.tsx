'use client';

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { RECENT_BUILDS, type PortfolioBuild } from '@/data/landingData';
import PreviewModal from './PreviewModal';

export default function WorkShowcase() {
  const [hoveredId, setHoveredId] = useState<string>(RECENT_BUILDS[0].id);
  const [selectedBuild, setSelectedBuild] = useState<PortfolioBuild | null>(null);

  const activeSpecimen =
    RECENT_BUILDS.find((b) => b.id === hoveredId) || RECENT_BUILDS[0];

  return (
    <section id="work" className="border-b border-hairline">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-hairline">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-vermilion">
              01 / SELECTED ARCHIVE
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight text-warm-paper">
              Recent <span className="italic text-stone-muted">flagships.</span>
            </h2>
          </div>
          <p className="font-sans text-sm sm:text-base text-stone-muted max-w-md">
            Hover any build to inspect its architecture, or open the case dossier for measured
            conversion results.
          </p>
        </div>

        {/* Editorial Split: Index Table (Left) + Live Specimen (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-4 items-start">
          {/* Left 7 Cols: Interactive Index Rows */}
          <div className="lg:col-span-7 divide-y divide-hairline border-b border-hairline">
            {RECENT_BUILDS.map((build) => {
              const isActive = build.id === activeSpecimen.id;
              return (
                <button
                  key={build.id}
                  type="button"
                  onMouseEnter={() => setHoveredId(build.id)}
                  onFocus={() => setHoveredId(build.id)}
                  onClick={() => setSelectedBuild(build)}
                  className={`w-full text-left py-7 px-4 sm:px-5 rounded-xl transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group cursor-pointer ${
                    isActive ? 'glass-panel-soft' : 'hover:bg-obsidian-elevated/40'
                  }`}
                >
                  <div className="flex items-baseline gap-5">
                    <span
                      className={`font-mono text-xs transition-colors ${
                        isActive ? 'text-vermilion' : 'text-stone-muted'
                      }`}
                    >
                      {build.index}
                    </span>
                    <div>
                      <h3 className="font-serif text-3xl sm:text-4xl text-warm-paper tracking-tight group-hover:translate-x-1 transition-transform duration-200">
                        {build.title}
                      </h3>
                      <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-stone-muted mt-1.5">
                        {build.sector} · {build.deliverable}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 pl-9 sm:pl-0">
                    <span className="font-mono text-xs text-emerald-live whitespace-nowrap">
                      {build.outcome}
                    </span>
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-hairline group-hover:border-vermilion group-hover:bg-vermilion group-hover:text-white text-stone-muted transition-colors">
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right 5 Cols: Live Specimen Card */}
          <div className="lg:col-span-5 rounded-2xl border border-hairline glass-panel p-6 flex flex-col gap-6 lg:sticky lg:top-24">
            <div className="flex items-center justify-between border-b border-hairline pb-4">
              <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-stone-muted">
                SPECIMEN {activeSpecimen.index} / {activeSpecimen.year}
              </span>
              <span className="font-mono text-[11px] text-warm-paper">{activeSpecimen.url}</span>
            </div>

            {/* Color Palette Swatch Strip */}
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-[10px] uppercase tracking-wider text-stone-muted">
                Art Direction Palette
              </span>
              <div className="flex items-center gap-1.5">
                {activeSpecimen.palette.map((hex) => (
                  <span
                    key={hex}
                    title={hex}
                    className="w-5 h-5 border border-hairline-strong"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <h4 className="font-serif text-3xl text-warm-paper">{activeSpecimen.title}</h4>
              <p className="font-sans text-sm leading-relaxed text-stone-muted">
                {activeSpecimen.summary}
              </p>
            </div>

            <ul className="flex flex-col gap-2 border-t border-hairline pt-4">
              {activeSpecimen.highlights.map((h) => (
                <li key={h} className="font-mono text-xs text-warm-paper flex items-center gap-2">
                  <span className="text-vermilion">/</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => setSelectedBuild(activeSpecimen)}
              className="w-full inline-flex items-center justify-between rounded-full border border-hairline-strong hover:border-warm-paper px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-warm-paper transition-colors cursor-pointer"
            >
              <span>Open Case Dossier</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <PreviewModal build={selectedBuild} onClose={() => setSelectedBuild(null)} />
    </section>
  );
}
