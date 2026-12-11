import { PROCESS_STEPS } from '@/data/landingData';

export default function ProcessSection() {
  return (
    <section id="process" className="border-b border-hairline">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-hairline">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-vermilion">
              03 / STUDIO PROTOCOL
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight text-warm-paper">
              Idea to live <span className="italic text-stone-muted">in 48 hours.</span>
            </h2>
          </div>
          <p className="font-sans text-sm sm:text-base text-stone-muted max-w-md">
            A tight three-step sprint designed to eliminate endless meetings and ship fast.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
          {PROCESS_STEPS.map((step) => (
            <article
              key={step.index}
              className="rounded-2xl border border-hairline glass-panel-soft p-8 flex flex-col justify-between gap-8"
            >
              <div className="flex items-center justify-between border-b border-hairline pb-4">
                <span className="font-serif text-4xl text-vermilion italic">{step.index}</span>
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-stone-muted">
                  {step.phase}
                </span>
              </div>

              <div className="flex flex-col gap-3">
                <h3 className="font-serif text-3xl text-warm-paper tracking-tight">
                  {step.title}
                </h3>
                <p className="font-sans text-sm leading-relaxed text-stone-muted">
                  {step.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
