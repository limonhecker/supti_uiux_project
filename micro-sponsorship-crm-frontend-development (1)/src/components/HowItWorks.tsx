import { Reveal, SectionHeading } from "./ui";
import { steps } from "@/lib/data";

export function HowItWorks() {
  return (
    <section id="how" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/10 blur-[130px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="How it works"
            title={
              <>
                From spreadsheet to{" "}
                <span className="text-gradient">smart contracts</span> in minutes
              </>
            }
            desc="Four steps. Zero manual invoices. Sponsora turns your sponsor book into an automated, on-chain revenue machine."
          />
        </Reveal>

        <div className="relative mt-16 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          <div className="pointer-events-none absolute left-0 right-0 top-[52px] hidden h-px bg-gradient-to-r from-transparent via-violet-500/40 to-transparent lg:block" />

          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 90}>
              <div className="relative h-full">
                <div className="glass card-hover relative h-full rounded-2xl p-6">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-violet-400/30 bg-violet-500/10 font-display text-base font-semibold text-violet-200">
                      {s.n}
                    </span>
                    <span className="h-px flex-1 mx-4 bg-white/10 lg:hidden" />
                    <span className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] font-medium text-white/40">
                      Step {i + 1}
                    </span>
                  </div>
                  <h3 className="mb-2 font-display text-lg font-semibold text-white">{s.title}</h3>
                  <p className="text-sm leading-relaxed text-white/55">{s.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
