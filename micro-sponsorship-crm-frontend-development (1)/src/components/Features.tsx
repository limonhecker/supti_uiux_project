import { Zap, Sparkles, Layers, Columns3, Wallet, BarChart3, type LucideIcon } from "lucide-react";
import { Reveal, SectionHeading } from "./ui";
import { features } from "@/lib/data";

const iconMap: Record<string, LucideIcon> = {
  zap: Zap,
  sparkles: Sparkles,
  layers: Layers,
  kanban: Columns3,
  wallet: Wallet,
  chart: BarChart3,
};

export function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="The platform"
            title={
              <>
                A CRM that runs itself,{" "}
                <span className="text-gradient">on-chain</span>
              </>
            }
            desc="Everything you need to build a sustainable sponsorship business — from first fan to full treasury — automated with smart contracts."
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => {
            const Icon = iconMap[f.icon] ?? Zap;
            return (
              <Reveal key={f.title} delay={i * 70}>
                <div className="glass card-hover group h-full rounded-2xl p-6">
                  <div className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${f.accent} text-white shadow-lg`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 font-display text-lg font-semibold text-white">{f.title}</h3>
                  <p className="text-sm leading-relaxed text-white/55">{f.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
