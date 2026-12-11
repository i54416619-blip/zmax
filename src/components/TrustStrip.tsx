import { TICKER_ITEMS } from '@/data/landingData';

export default function TrustStrip() {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <section
      aria-label="Studio standards"
      className="border-b border-hairline glass-panel-soft overflow-hidden py-3.5"
    >
      <div className="animate-marquee">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="inline-flex items-center">
            <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-warm-paper px-6 whitespace-nowrap">
              {item}
            </span>
            <span className="text-vermilion text-xs" aria-hidden="true">
              ✦
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
