import { useState } from "react";
import {
  ArrowUpRight,
  ArrowDownRight,
  Copy,
  Download,
  ExternalLink,
  Filter,
  Megaphone,
  Plus,
  Search,
  Sparkles,
  Target,
  Clock,
  Gift,
  Coins,
  TrendingDown,
  TrendingUp,
  Users,
  Zap,
  Repeat,
  Bell,
  Shield,
  type LucideIcon,
} from "lucide-react";
import {
  Card,
  StatCard,
  StatusBadge,
  TierBadge,
  ChainChip,
  Toggle,
  PageHeader,
  MethodBadge,
} from "./parts";
import { Button, Avatar } from "../ui";
import { AreaChart, Bars, Donut } from "./charts";
import {
  sponsors,
  transactions,
  campaigns,
  payouts,
  automations,
  revenue30d,
  revenue90d,
  revenueYear,
  monthlyBars,
  tierBreakdown,
  type Sponsor,
} from "@/lib/data";
import { cn } from "@/utils/cn";

const autoIcons: Record<string, LucideIcon> = {
  sparkles: Sparkles,
  repeat: Repeat,
  bell: Bell,
  shield: Shield,
};

function SponsorTable({ rows }: { rows: Sponsor[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[620px] text-sm">
        <thead>
          <tr className="border-b border-white/5 text-left text-xs text-white/40">
            <th className="px-5 py-3 font-medium">Sponsor</th>
            <th className="px-3 py-3 font-medium">Tier</th>
            <th className="px-3 py-3 font-medium">Monthly</th>
            <th className="px-3 py-3 font-medium">Status</th>
            <th className="px-3 py-3 font-medium">Next payment</th>
            <th className="px-5 py-3 text-right font-medium">Chain</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((s) => (
            <tr key={s.id} className="border-b border-white/5 last:border-0 hover:bg-white/[0.02]">
              <td className="px-5 py-3">
                <div className="flex items-center gap-3">
                  <Avatar initials={s.initials} />
                  <div>
                    <p className="font-medium text-white">{s.name}</p>
                    <p className="text-xs text-white/40">{s.handle}</p>
                  </div>
                </div>
              </td>
              <td className="px-3 py-3">
                <TierBadge tier={s.tier} />
              </td>
              <td className="px-3 py-3 font-medium text-white">${s.monthly.toLocaleString()}</td>
              <td className="px-3 py-3">
                <StatusBadge status={s.status} />
              </td>
              <td className="px-3 py-3 text-white/60">{s.nextPayment}</td>
              <td className="px-5 py-3 text-right">
                <ChainChip id={s.chain} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ActivityList() {
  return (
    <ul className="divide-y divide-white/5">
      {transactions.map((t) => (
        <li key={t.id} className="flex items-center gap-3 px-5 py-3">
          <span
            className={cn(
              "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
              t.direction === "in" ? "bg-emerald-500/10 text-emerald-300" : "bg-white/5 text-white/50",
            )}
          >
            {t.direction === "in" ? (
              <ArrowDownRight className="h-4 w-4" />
            ) : (
              <ArrowUpRight className="h-4 w-4" />
            )}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-white">{t.type}</p>
            <p className="text-xs text-white/40">
              {t.time} · {t.hash}
            </p>
          </div>
          <div className="text-right">
            <p className={cn("text-sm font-semibold", t.direction === "in" ? "text-emerald-300" : "text-white")}>
              {t.direction === "in" ? "+" : "−"}${t.amount.toLocaleString()}
            </p>
            <p className="text-xs text-white/40">{t.asset}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

function TopSponsorsList() {
  const top = [...sponsors].sort((a, b) => b.monthly - a.monthly).slice(0, 5);
  const max = top[0].monthly;
  return (
    <ul className="divide-y divide-white/5">
      {top.map((s, i) => (
        <li key={s.id} className="flex items-center gap-3 px-5 py-3">
          <span className="w-4 text-sm font-semibold text-white/30">{i + 1}</span>
          <Avatar initials={s.initials} />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-3">
              <p className="truncate text-sm font-medium text-white">{s.name}</p>
              <p className="text-sm font-semibold text-white">${s.monthly.toLocaleString()}</p>
            </div>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400"
                style={{ width: `${(s.monthly / max) * 100}%` }}
              />
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

const chainDist = [
  { name: "Ethereum", pct: 42, color: "#627eea" },
  { name: "Base", pct: 28, color: "#0052ff" },
  { name: "Polygon", pct: 14, color: "#8247e5" },
  { name: "Solana", pct: 9, color: "#14f195" },
  { name: "Arbitrum", pct: 7, color: "#28a0f0" },
];

export function Overview() {
  const [range, setRange] = useState("30D");
  const [auto, setAuto] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(automations.map((a) => [a.id, a.enabled])),
  );

  const ranges: Record<string, { data: number[]; labels: string[] }> = {
    "7D": { data: revenue30d.slice(-7), labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] },
    "30D": { data: revenue30d, labels: ["Mar 1", "Mar 8", "Mar 15", "Mar 22", "Mar 30"] },
    "90D": { data: revenue90d, labels: ["Jan", "Feb", "Mar"] },
    "1Y": { data: revenueYear, labels: ["Q1", "Q2", "Q3", "Q4"] },
  };
  const active = ranges[range];

  return (
    <div>
      <PageHeader
        title="Overview"
        subtitle="Your sponsorship business at a glance — settled on-chain in real time."
      >
        <Button variant="outline" size="sm">
          <Download className="h-4 w-4" /> Export
        </Button>
        <Button size="sm">
          <Plus className="h-4 w-4" /> New campaign
        </Button>
      </PageHeader>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={TrendingUp} label="Total revenue · 30d" value="$24,580" delta="+12.4%" />
        <StatCard icon={Users} label="Active sponsors" value="312" delta="+18" />
        <StatCard icon={Megaphone} label="Live campaigns" value="8" delta="+3" />
        <StatCard icon={Zap} label="On-chain payouts" value="1,204" delta="+86" />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card
          className="xl:col-span-2"
          title="Sponsorship revenue"
          action={
            <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 p-0.5">
              {Object.keys(ranges).map((k) => (
                <button
                  key={k}
                  onClick={() => setRange(k)}
                  className={cn(
                    "rounded-md px-2.5 py-1 text-xs font-semibold transition",
                    range === k ? "bg-white text-ink-950" : "text-white/50 hover:text-white",
                  )}
                >
                  {k}
                </button>
              ))}
            </div>
          }
        >
          <AreaChart data={active.data} labels={active.labels} height={240} />
        </Card>

        <Card
          title="Smart-contract automations"
          action={<span className="text-xs font-medium text-emerald-300">{automations.filter((a) => auto[a.id]).length} running</span>}
        >
          <div className="flex flex-col">
            {automations.map((a) => {
              const Icon = autoIcons[a.icon] ?? Sparkles;
              return (
                <div
                  key={a.id}
                  className="flex items-center justify-between gap-3 rounded-xl px-2 py-2.5 hover:bg-white/[0.03]"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5 text-violet-300">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-white">{a.name}</p>
                      <p className="truncate text-xs text-white/45">{a.desc}</p>
                    </div>
                  </div>
                  <Toggle checked={auto[a.id]} onChange={(v) => setAuto((s) => ({ ...s, [a.id]: v }))} />
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card
          className="xl:col-span-2"
          title="Top sponsors"
          bodyClass="p-0"
          action={
            <Button variant="ghost" size="sm">
              View all <ArrowUpRight className="h-4 w-4" />
            </Button>
          }
        >
          <SponsorTable rows={sponsors.slice(0, 5)} />
        </Card>
        <Card title="Recent activity" bodyClass="p-0" action={<span className="text-xs text-white/40">Live</span>}>
          <ActivityList />
        </Card>
      </div>
    </div>
  );
}

export function Sponsors() {
  const [filter, setFilter] = useState("All");
  const [q, setQ] = useState("");
  const filters = ["All", "Active", "Pending", "At risk", "Churned"];
  const filtered = sponsors.filter(
    (s) =>
      (filter === "All" || s.status === filter) &&
      (q === "" || `${s.name} ${s.handle}`.toLowerCase().includes(q.toLowerCase())),
  );

  return (
    <div>
      <PageHeader title="Sponsors" subtitle="Manage your entire sponsor book and renewal pipeline.">
        <Button size="sm">
          <Plus className="h-4 w-4" /> Add sponsor
        </Button>
      </PageHeader>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon={Users} label="Total sponsors" value="1,240" />
        <StatCard icon={Coins} label="Monthly recurring" value="$24.5k" delta="+9.2%" />
        <StatCard icon={Gift} label="Avg sponsorship" value="$38" />
        <StatCard icon={TrendingDown} label="Churn rate" value="2.1%" delta="−0.4%" deltaUp={false} />
      </div>

      <Card className="mt-4" bodyClass="p-0">
        <div className="flex flex-col gap-3 border-b border-white/5 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={cn(
                  "rounded-full px-3 py-1.5 text-xs font-medium transition",
                  filter === f ? "bg-white text-ink-950" : "bg-white/5 text-white/60 hover:text-white",
                )}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search sponsors…"
              className="h-9 w-full rounded-lg border border-white/10 bg-white/5 pl-9 pr-3 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-violet-400/40 sm:w-64"
            />
          </div>
        </div>
        <SponsorTable rows={filtered} />
      </Card>
    </div>
  );
}

export function Campaigns() {
  return (
    <div>
      <PageHeader title="Campaigns" subtitle="Run micro-sponsorship campaigns and track funding in real time.">
        <Button size="sm">
          <Plus className="h-4 w-4" /> New campaign
        </Button>
      </PageHeader>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon={Megaphone} label="Live campaigns" value="3" />
        <StatCard icon={Coins} label="Total raised" value="$56.8k" />
        <StatCard icon={Users} label="Contributors" value="268" />
        <StatCard icon={Target} label="Avg goal reached" value="94%" />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {campaigns.map((c) => {
          const pct = c.goal > 0 ? Math.min(100, Math.round((c.raised / c.goal) * 100)) : 0;
          return (
            <Card key={c.id} className="card-hover">
              <div className="flex items-start justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 text-2xl">
                  {c.emoji}
                </span>
                <StatusBadge status={c.status} />
              </div>
              <h3 className="mt-4 font-display text-base font-semibold text-white">{c.name}</h3>
              <div className="mt-3 flex items-end justify-between">
                <div>
                  <p className="font-display text-xl font-semibold text-white">${c.raised.toLocaleString()}</p>
                  <p className="text-xs text-white/40">of ${c.goal.toLocaleString()} goal</p>
                </div>
                <span className="text-sm font-semibold text-violet-300">{pct}%</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <div className="mt-4 flex items-center justify-between text-xs text-white/45">
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5" /> {c.sponsors}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" /> {c.daysLeft > 0 ? `${c.daysLeft}d left` : "Ended"}
                </span>
                <ChainChip id={c.chain} />
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export function Payouts() {
  return (
    <div>
      <PageHeader title="Payouts" subtitle="Every settlement, stream, and milestone — verifiable on-chain.">
        <Button size="sm">
          <Plus className="h-4 w-4" /> Request payout
        </Button>
      </PageHeader>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon={Coins} label="Paid this month" value="$11,420" delta="+8.1%" />
        <StatCard icon={Clock} label="Pending" value="$1,500" />
        <StatCard icon={Repeat} label="Streaming now" value="3" />
        <StatCard icon={Zap} label="Avg settlement" value="2.3s" />
      </div>

      <Card
        className="mt-4"
        title="Payout history"
        bodyClass="p-0"
        action={
          <Button variant="ghost" size="sm">
            <Filter className="h-4 w-4" /> Filter
          </Button>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-sm">
            <thead>
              <tr className="border-b border-white/5 text-left text-xs text-white/40">
                <th className="px-5 py-3 font-medium">Date</th>
                <th className="px-3 py-3 font-medium">Amount</th>
                <th className="px-3 py-3 font-medium">Method</th>
                <th className="px-3 py-3 font-medium">Chain</th>
                <th className="px-3 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">To</th>
              </tr>
            </thead>
            <tbody>
              {payouts.map((p) => (
                <tr key={p.id} className="border-b border-white/5 last:border-0 hover:bg-white/[0.02]">
                  <td className="whitespace-nowrap px-5 py-3 text-white/60">{p.date}</td>
                  <td className="px-3 py-3 font-medium text-white">${p.amount.toLocaleString()}</td>
                  <td className="px-3 py-3">
                    <MethodBadge method={p.method} />
                  </td>
                  <td className="px-3 py-3">
                    <ChainChip id={p.chain} />
                  </td>
                  <td className="px-3 py-3">
                    <StatusBadge status={p.status} />
                  </td>
                  <td className="px-5 py-3">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-white/55">
                      {p.to}
                      <Copy className="h-3.5 w-3.5 cursor-pointer text-white/30 hover:text-white/70" />
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

export function Analytics() {
  return (
    <div>
      <PageHeader title="Analytics" subtitle="Revenue, retention, and attribution — on-chain and in real time.">
        <Button variant="outline" size="sm">
          <Download className="h-4 w-4" /> Export report
        </Button>
      </PageHeader>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon={TrendingUp} label="Lifetime value" value="$1,240" delta="+14%" />
        <StatCard icon={Users} label="Retention · 90d" value="78%" delta="+3.2%" />
        <StatCard icon={Sparkles} label="Match conversion" value="23%" delta="+5.1%" />
        <StatCard icon={Coins} label="Avg sponsorship" value="$38/mo" delta="+6%" />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2" title="Revenue by month">
          <Bars data={monthlyBars} />
        </Card>
        <Card title="Revenue by tier">
          <Donut data={tierBreakdown} />
        </Card>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2" title="Top sponsors by value" bodyClass="p-0">
          <TopSponsorsList />
        </Card>
        <Card title="Settlement by chain">
          <ul className="flex flex-col gap-3.5">
            {chainDist.map((c) => (
              <li key={c.name}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-white/70">
                    <span className="h-2 w-2 rounded-full" style={{ background: c.color }} />
                    {c.name}
                  </span>
                  <span className="font-semibold text-white">{c.pct}%</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full" style={{ width: `${c.pct}%`, background: c.color }} />
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}

export function Contracts() {
  const items = [
    { name: "Streaming Vault · USDC", addr: "0x3f2a…98cb", chain: "base", status: "Streaming", gas: "0.0004 ETH", auto: true },
    { name: "Milestone Escrow · ETH", addr: "0x71b4…22de", chain: "eth", status: "Active", gas: "0.0012 ETH", auto: true },
    { name: "Tier Registry · USDC", addr: "0xa9f0…11bb", chain: "poly", status: "Active", gas: "0.0006 MATIC", auto: false },
    { name: "Renewal Scheduler", addr: "0x05e3…77ff", chain: "arb", status: "Scheduled", gas: "0.0002 ETH", auto: false },
  ];

  return (
    <div>
      <PageHeader title="Smart Contracts" subtitle="Deploy, monitor, and automate your sponsorship contracts.">
        <Button size="sm">
          <Plus className="h-4 w-4" /> Deploy contract
        </Button>
      </PageHeader>

      <div className="mb-4 flex items-start gap-3 rounded-2xl border border-emerald-400/20 bg-emerald-500/5 p-4">
        <Shield className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
        <p className="text-sm text-white/70">
          All contracts are audited by third-party firms and verified on-chain. You retain custody of
          funds through multi-signature treasury controls.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {items.map((c) => (
          <Card key={c.name} className="card-hover">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-display text-base font-semibold text-white">{c.name}</h3>
                <p className="mt-1 flex items-center gap-2 font-mono text-xs text-white/45">
                  {c.addr}
                  <Copy className="h-3.5 w-3.5 cursor-pointer text-white/30 hover:text-white/70" />
                </p>
              </div>
              <StatusBadge status={c.status} />
            </div>
            <div className="mt-4 flex items-center justify-between text-xs text-white/50">
              <ChainChip id={c.chain} />
              <span>Est. gas · {c.gas}</span>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-4">
              <a
                href="#"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-violet-300 hover:text-violet-200"
              >
                Verify on explorer <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <div className="flex items-center gap-2">
                <span className="text-xs text-white/45">Automation</span>
                <Toggle checked={c.auto} onChange={() => {}} />
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
