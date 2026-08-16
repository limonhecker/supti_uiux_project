import { ArrowRight, Play, Star, TrendingUp, Users, Zap, CheckCircle2 } from "lucide-react";
import { Button, Avatar } from "./ui";
import { AreaChart } from "./dashboard/charts";
import { revenue30d } from "@/lib/data";

export function Hero({ onLaunch }: { onLaunch: () => void }) {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* background */}
      <div className="pointer-events-none absolute inset-0 bg-grid bg-grid-fade" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[140px]" />
      <div className="pointer-events-none absolute -left-32 top-40 h-72 w-72 rounded-full bg-cyan-500/15 blur-[120px]" />
      <div className="pointer-events-none absolute -right-24 top-64 h-80 w-80 rounded-full bg-fuchsia-500/15 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr]">
        {/* left */}
        <div className="flex flex-col items-start gap-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 py-1.5 pl-1.5 pr-4 text-sm text-white/70">
            <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 px-2.5 py-0.5 text-xs font-semibold text-white">
              <Zap className="h-3 w-3" /> NEW
            </span>
            Smart-contract payouts on 6 chains
          </div>

          <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Turn every fan into a{" "}
            <span className="text-gradient">sponsor</span>.
            <br />
            Automatically.
          </h1>

          <p className="max-w-xl text-lg leading-relaxed text-white/60">
            Sponsora is the micro-sponsorship CRM for creators. Match sponsors, run
            campaigns, and settle payouts on-chain — all automated, so your income
            streams in while you create.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Button size="lg" onClick={onLaunch}>
              <Play className="h-4 w-4 fill-current" />
              Launch live demo
            </Button>
            <Button size="lg" variant="outline" href="#features">
              Explore features
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-3">
            <div className="flex -space-x-2.5">
              {["MC", "DO", "PN", "AJ", "RS"].map((i, idx) => (
                <Avatar
                  key={i}
                  initials={i}
                  accent={["from-violet-500 to-indigo-500", "from-cyan-500 to-sky-500", "from-fuchsia-500 to-pink-500", "from-emerald-500 to-teal-500", "from-amber-500 to-orange-500"][idx]}
                  className="h-9 w-9 ring-2 ring-ink-950"
                />
              ))}
            </div>
            <div className="text-sm">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
                <span className="ml-1 font-semibold text-white">4.9/5</span>
              </div>
              <p className="text-white/50">from 18,000+ creators & sponsors</p>
            </div>
          </div>
        </div>

        {/* right — product mockup */}
        <div className="relative">
          <div className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-violet-600/25 via-transparent to-cyan-500/25 blur-2xl" />

          <div className="glass relative rounded-3xl p-4 shadow-2xl shadow-black/50">
            <div className="flex items-center justify-between border-b border-white/5 px-2 pb-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
              </div>
              <span className="text-xs font-medium text-white/40">sponsora.app/overview</span>
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> LIVE
              </span>
            </div>

            <div className="mt-4 flex items-end justify-between px-1">
              <div>
                <p className="text-xs font-medium text-white/45">Monthly sponsorship revenue</p>
                <p className="font-display text-3xl font-semibold text-white">
                  $24,580
                  <span className="ml-2 inline-flex items-center gap-1 align-middle text-sm font-semibold text-emerald-400">
                    <TrendingUp className="h-4 w-4" /> +12.4%
                  </span>
                </p>
              </div>
              <span className="rounded-lg border border-white/10 bg-white/5 px-2 py-1 text-[11px] font-medium text-white/50">
                Last 30d
              </span>
            </div>

            <AreaChart data={revenue30d} height={140} />

            <div className="mt-2 grid grid-cols-3 gap-2 px-1">
              {[
                { icon: Users, label: "Active sponsors", value: "312" },
                { icon: Zap, label: "Streams settled", value: "1,204" },
                { icon: CheckCircle2, label: "Avg settlement", value: "2.3s" },
              ].map((s) => (
                <div key={s.label} className="rounded-xl border border-white/8 bg-white/[0.03] p-3">
                  <s.icon className="mb-1.5 h-4 w-4 text-violet-300" />
                  <p className="font-display text-lg font-semibold text-white">{s.value}</p>
                  <p className="text-[11px] text-white/45">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* floating card 1 */}
          <div className="glass absolute -left-4 top-20 hidden animate-float rounded-2xl px-4 py-3 shadow-xl shadow-black/40 sm:block">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-300">
                <CheckCircle2 className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold text-white">Payout streamed</p>
                <p className="text-xs text-white/50">+$64.00 USDC · Base</p>
              </div>
            </div>
          </div>

          {/* floating card 2 */}
          <div className="glass absolute -right-3 bottom-8 hidden animate-float-slow rounded-2xl px-4 py-3 shadow-xl shadow-black/40 sm:block">
            <div className="flex items-center gap-2.5">
              <Avatar initials="NL" accent="from-cyan-500 to-sky-500" className="h-9 w-9" />
              <div>
                <p className="text-xs font-semibold text-white">New sponsor matched</p>
                <p className="text-xs text-white/50">Nova Labs · 42s ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
