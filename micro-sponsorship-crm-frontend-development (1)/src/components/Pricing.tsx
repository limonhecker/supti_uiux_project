import { Check, Sparkles } from "lucide-react";
import { Reveal, SectionHeading, Button } from "./ui";
import { plans } from "@/lib/data";

export function Pricing() {
  return (
    <section id="pricing" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Pricing"
            title={
              <>
                Start free. Scale <span className="text-gradient">on-chain</span>.
              </>
            }
            desc="Transparent pricing with no hidden gas markups. You keep custody of your funds and pay network fees at cost."
          />
        </Reveal>

        <div className="mt-16 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 80} className="h-full">
              <div
                className={`relative flex h-full flex-col rounded-3xl p-7 ${
                  p.featured
                    ? "border border-violet-400/40 bg-gradient-to-b from-violet-500/15 to-cyan-500/5 shadow-2xl shadow-violet-600/20"
                    : "glass"
                }`}
              >
                {p.featured && (
                  <span className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 px-3.5 py-1.5 text-xs font-semibold text-white shadow-lg">
                    <Sparkles className="h-3.5 w-3.5" /> Most popular
                  </span>
                )}

                <h3 className="font-display text-lg font-semibold text-white">{p.name}</h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="font-display text-5xl font-semibold tracking-tight text-white">
                    {p.price}
                  </span>
                  {p.period && <span className="text-white/50">{p.period}</span>}
                </div>
                <p className="mt-2 text-sm text-white/55">{p.tagline}</p>
                <p className="mt-4 inline-flex rounded-lg bg-white/5 px-3 py-1.5 text-xs font-medium text-cyan-300">
                  {p.fee}
                </p>

                <ul className="mt-6 flex flex-col gap-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-white/75">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-300">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-1 items-end">
                  <Button
                    variant={p.featured ? "primary" : "outline"}
                    className="w-full"
                    href="#cta"
                  >
                    {p.cta}
                  </Button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mt-8 text-center text-sm text-white/40">
            All plans include audited contracts, multi-sig custody, and real-time on-chain reporting.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
