import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="border-t border-hairline bg-obsidian">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-12 lg:py-16 flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-hairline pb-10">
          <div className="flex items-center">
            <Image
              src="/images/zmax-logo-flat.png"
              alt="ZMAX Studio"
              width={240}
              height={125}
              className="h-16 sm:h-20 w-auto object-contain mix-blend-multiply select-none"
            />
          </div>
          <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 font-mono text-[11px] tracking-[0.14em] uppercase text-stone-muted">
            <a href="#work" className="hover:text-warm-paper transition-colors">
              01 / Work
            </a>
            <a href="#pricing" className="hover:text-warm-paper transition-colors">
              02 / Pricing
            </a>
            <a href="#process" className="hover:text-warm-paper transition-colors">
              03 / Process
            </a>
            <a href="#lead-form" className="text-vermilion hover:text-warm-paper transition-colors">
              04 / Start Brief ↗
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[11px] tracking-[0.12em] uppercase text-stone-muted">
          <span>© {new Date().getFullYear()} zmax · Bespoke Web Architecture</span>
          <span>Bengaluru, IN · 12.9716° N, 77.5946° E</span>
        </div>
      </div>
    </footer>
  );
}
