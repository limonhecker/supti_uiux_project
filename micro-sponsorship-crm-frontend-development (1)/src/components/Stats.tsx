import { Reveal, CountUp } from "./ui";

const stats = [
  { value: 42, prefix: "$", suffix: "M+", label: "Paid out to creators", decimals: 0 },
  { value: 18400, prefix: "", suffix: "+", label: "Creators on Sponsora", decimals: 0 },
  { value: 1.2, prefix: "", suffix: "M", label: "Micro-sponsorships settled", decimals: 1 },
  { value: 2.3, prefix: "", suffix: "s", label: "Average on-chain settlement", decimals: 1 },
];

export function Stats() {
  return (
    <section className="relative border-y border-white/5 bg-ink-900/40 py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80} className="text-center">
              <div className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                <span className="text-gradient">
                  <CountUp to={s.value} prefix={s.prefix} suffix={s.suffix} decimals={s.decimals} />
                </span>
              </div>
              <p className="mt-2 text-sm text-white/50">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
