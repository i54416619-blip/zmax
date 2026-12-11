'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [istTime, setIstTime] = useState('--:--');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const formatted = now.toLocaleTimeString('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      });
      setIstTime(formatted);
    };
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="sticky top-0 z-50 glass-panel-soft border-b border-hairline">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        {/* Studio Wordmark + Live Coordinates */}
        <div className="flex items-center gap-6">
          <a
            href="#"
            className="flex items-center group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-vermilion rounded"
          >
            <Image
              src="/images/zmax-logo-flat.png"
              alt="ZMAX Studio"
              width={132}
              height={69}
              priority
              className="h-9 w-auto object-contain mix-blend-multiply group-hover:opacity-85 transition-opacity duration-200"
            />
          </a>

          <span className="hidden lg:inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase text-stone-muted border-l border-hairline pl-6">
            <span>BLR · {istTime} IST</span>
          </span>
        </div>

        {/* Indexed Editorial Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          <a
            href="#work"
            className="font-mono text-[11px] tracking-[0.14em] uppercase text-stone-muted hover:text-warm-paper transition-colors duration-200"
          >
            <span className="text-vermilion mr-1.5">01</span>Work
          </a>
          <a
            href="#pricing"
            className="font-mono text-[11px] tracking-[0.14em] uppercase text-stone-muted hover:text-warm-paper transition-colors duration-200"
          >
            <span className="text-vermilion mr-1.5">02</span>Pricing
          </a>
          <a
            href="#process"
            className="font-mono text-[11px] tracking-[0.14em] uppercase text-stone-muted hover:text-warm-paper transition-colors duration-200"
          >
            <span className="text-vermilion mr-1.5">03</span>Process
          </a>
        </nav>

        {/* Right Action */}
        <div className="flex items-center gap-3">
          <a
            href="#lead-form"
            className="inline-flex items-center gap-2 rounded-full bg-vermilion hover:bg-vermilion-hover text-white font-mono text-[11px] font-semibold tracking-[0.12em] uppercase px-5 py-2.5 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-warm-paper"
          >
            <span>Start Project</span>
            <span aria-hidden="true">↗</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 border border-hairline text-warm-paper hover:border-hairline-strong transition-colors"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-hairline bg-obsidian px-5 py-5 flex flex-col gap-4"
        >
          <a
            href="#work"
            onClick={() => setMobileOpen(false)}
            className="font-mono text-xs tracking-[0.14em] uppercase text-stone-muted hover:text-warm-paper py-1"
          >
            <span className="text-vermilion mr-2">01</span>Selected Work
          </a>
          <a
            href="#pricing"
            onClick={() => setMobileOpen(false)}
            className="font-mono text-xs tracking-[0.14em] uppercase text-stone-muted hover:text-warm-paper py-1"
          >
            <span className="text-vermilion mr-2">02</span>Pricing Ledger
          </a>
          <a
            href="#process"
            onClick={() => setMobileOpen(false)}
            className="font-mono text-xs tracking-[0.14em] uppercase text-stone-muted hover:text-warm-paper py-1"
          >
            <span className="text-vermilion mr-2">03</span>Studio Protocol
          </a>
        </nav>
      )}
    </header>
  );
}
