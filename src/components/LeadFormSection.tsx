'use client';

import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, ExternalLink } from 'lucide-react';
import { PLAN_OPTIONS, buildWhatsAppLeadUrl } from '@/data/landingData';

interface LeadFormSectionProps {
  selectedPlan: string;
  onPlanChange: (plan: string) => void;
}

interface SubmittedLead {
  name: string;
  phone: string;
  websiteType: string;
  whatsappUrl: string;
}

export default function LeadFormSection({ selectedPlan, onPlanChange }: LeadFormSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<SubmittedLead | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const digitsOnly = trimmedPhone.replace(/\D/g, '');

    if (!trimmedName) {
      setError('Please enter your name.');
      return;
    }
    if (digitsOnly.length < 7) {
      setError('Please enter a valid WhatsApp or phone number (at least 7 digits).');
      return;
    }

    setError('');
    const whatsappUrl = buildWhatsAppLeadUrl({
      name: trimmedName,
      phone: trimmedPhone,
      websiteType: selectedPlan,
      notes,
    });

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    setSubmitted({
      name: trimmedName,
      phone: trimmedPhone,
      websiteType: selectedPlan,
      whatsappUrl,
    });
    setName('');
    setPhone('');
    setNotes('');
  };

  const handleCopyBrief = async () => {
    if (!submitted) return;
    const summary = `Name: ${submitted.name}\nPhone: ${submitted.phone}\nPackage: ${submitted.websiteType}`;
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <section id="lead-form" className="relative">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left 5 Cols: Editorial Dispatch Context */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-vermilion">
              04 / PROJECT DISPATCH
            </span>

            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight text-warm-paper leading-[0.98]">
              Commission your <span className="italic text-stone-muted">website.</span>
            </h2>

            <p className="font-sans text-base text-stone-muted leading-relaxed">
              Submit your brief and we route it directly to our lead architect on WhatsApp. Expect
              your 48-hour build roadmap within 30 minutes.
            </p>

            <div className="border-t border-hairline pt-6 flex flex-col gap-3 font-mono text-xs text-stone-muted">
              <div className="flex justify-between">
                <span>RESPONSE SLA</span>
                <span className="text-warm-paper">&lt; 30 MINS</span>
              </div>
              <div className="flex justify-between">
                <span>STARTER TIER</span>
                <span className="text-vermilion">₹999 ONE-TIME</span>
              </div>
              <div className="flex justify-between">
                <span>CHANNEL</span>
                <span className="text-emerald-live">WHATSAPP DIRECT</span>
              </div>
            </div>
          </div>

          {/* Right 7 Cols: Editorial Brief Form */}
          <div className="lg:col-span-7 rounded-2xl border border-hairline glass-panel p-6 sm:p-10 flex flex-col gap-6">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <label className="flex flex-col gap-2">
                  <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-stone-muted">
                    01 / Your Name
                  </span>
                  <input
                    id="lead-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Aarav Mehta"
                    className="w-full bg-transparent border-b border-hairline-strong py-3 text-base text-warm-paper placeholder:text-stone-muted/50 focus:outline-none focus:border-vermilion transition-colors"
                  />
                </label>

                <label className="flex flex-col gap-2">
                  <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-stone-muted">
                    02 / WhatsApp Number
                  </span>
                  <input
                    id="lead-phone"
                    type="tel"
                    required
                    inputMode="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full bg-transparent border-b border-hairline-strong py-3 text-base text-warm-paper placeholder:text-stone-muted/50 focus:outline-none focus:border-vermilion transition-colors"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-2">
                <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-stone-muted">
                  03 / Selected Tier
                </span>
                <select
                  id="lead-type"
                  value={selectedPlan}
                  onChange={(e) => onPlanChange(e.target.value)}
                  className="w-full bg-obsidian border-b border-hairline-strong py-3 text-base text-warm-paper focus:outline-none focus:border-vermilion transition-colors cursor-pointer"
                >
                  {PLAN_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value} className="bg-obsidian text-warm-paper">
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-2">
                <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-stone-muted">
                  04 / Project Notes (Optional)
                </span>
                <textarea
                  id="lead-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Business category, aesthetic references, or launch deadline..."
                  className="w-full bg-transparent border-b border-hairline-strong py-3 text-base text-warm-paper placeholder:text-stone-muted/50 focus:outline-none focus:border-vermilion transition-colors resize-y"
                />
              </label>

              {error && (
                <p role="alert" className="font-mono text-xs text-vermilion">
                  ! {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-between rounded-full bg-vermilion hover:bg-vermilion-hover text-white font-mono text-xs font-semibold uppercase tracking-[0.14em] px-7 py-4 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-warm-paper"
              >
                <span>Route Brief to WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>

            {submitted && (
              <div
                className="rounded-xl border border-hairline-strong glass-panel-soft p-5 flex flex-col gap-4"
                role="status"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-emerald-live">
                    ● BRIEF QUEUED ON WHATSAPP
                  </span>
                  <span className="font-mono text-[11px] text-stone-muted tabular-nums">
                    {submitted.phone}
                  </span>
                </div>

                <p className="font-sans text-sm text-stone-muted">
                  Thanks, <span className="text-warm-paper">{submitted.name}</span>. Your{' '}
                  <span className="text-warm-paper">{submitted.websiteType}</span> inquiry is ready
                  in WhatsApp.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={submitted.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-vermilion hover:bg-vermilion-hover text-white font-mono text-[11px] font-semibold uppercase tracking-[0.12em] px-5 py-2.5 transition-colors"
                  >
                    <span>Open WhatsApp</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="inline-flex items-center gap-2 border border-hairline-strong hover:border-warm-paper text-warm-paper font-mono text-[11px] uppercase tracking-[0.12em] px-4 py-2.5 transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-live" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy Brief</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
