import { ArrowRight, ShieldCheck, Wallet, Zap } from "lucide-react";
import { Reveal, Button } from "./ui";

export function CTA({ onLaunch }: { onLaunch: () => void }) {
  return (
    <section id="cta" className="relative px-5 py-24 sm:px-8 sm:py-28">
      <Reveal className="mx-auto max-w-5xl">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-violet-600/25 via-ink-800 to-cyan-500/15 px-6 py-14 text-center sm:px-12 sm:py-20">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[560px] -translate-x-1/2 rounded-full bg-violet-500/30 blur-[100px]" />
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />

          <div className="relative flex flex-col items-center gap-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-white/70">
              <Zap className="h-4 w-4 text-cyan-300" />
              Free forever for your first $500/mo
            </span>

            <h2 className="max-w-2xl font-display text-3xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl">
              Your next sponsor is{" "}
              <span className="text-gradient">already a fan</span>
            </h2>
            <p className="max-w-xl text-base text-white/60 sm:text-lg">
              Join 18,000+ creators earning predictable, on-chain income. Connect your
              wallet and launch your first micro-sponsorship tier in minutes.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button size="lg" onClick={onLaunch}>
                Launch live demo
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" href="#pricing">
                Compare plans
              </Button>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/45">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-300" /> Audited contracts
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Wallet className="h-4 w-4 text-cyan-300" /> Self-custody
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap className="h-4 w-4 text-violet-300" /> 2.3s settlements
              </span>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
