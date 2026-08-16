import type { ReactNode } from "react";
import { TrendingUp, TrendingDown, type LucideIcon } from "lucide-react";
import { cn } from "@/utils/cn";
import { chainById } from "@/lib/data";

export function Card({
  title,
  action,
  children,
  className,
  bodyClass,
}: {
  title?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClass?: string;
}) {
  return (
    <div className={cn("glass rounded-2xl", className)}>
      {(title || action) && (
        <div className="flex items-center justify-between border-b border-white/5 px-5 py-4">
          {title && <h3 className="font-display text-sm font-semibold text-white">{title}</h3>}
          {action}
        </div>
      )}
      <div className={cn("p-5", bodyClass)}>{children}</div>
    </div>
  );
}

export function PageHeader({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children?: ReactNode;
}) {
  return (
    <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-[1.75rem]">
          {title}
        </h1>
        {subtitle && <p className="mt-1 text-sm text-white/50">{subtitle}</p>}
      </div>
      {children && <div className="flex flex-wrap items-center gap-2.5">{children}</div>}
    </div>
  );
}

export function StatCard({
  label,
  value,
  delta,
  deltaUp = true,
  icon: Icon,
}: {
  label: string;
  value: string;
  delta?: string;
  deltaUp?: boolean;
  icon: LucideIcon;
}) {
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between">
        <span className="text-sm text-white/50">{label}</span>
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500/20 to-cyan-500/20 text-violet-200">
          <Icon className="h-5 w-5" />
        </span>
      </div>
      <div className="mt-3 flex items-end justify-between gap-2">
        <span className="font-display text-2xl font-semibold tracking-tight text-white">{value}</span>
        {delta && (
          <span
            className={cn(
              "inline-flex items-center gap-1 text-xs font-semibold",
              deltaUp ? "text-emerald-400" : "text-rose-400",
            )}
          >
            {deltaUp ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
            {delta}
          </span>
        )}
      </div>
    </Card>
  );
}

const statusMap: Record<string, string> = {
  Active: "border-emerald-400/25 bg-emerald-500/10 text-emerald-300",
  Live: "border-emerald-400/25 bg-emerald-500/10 text-emerald-300",
  Settled: "border-emerald-400/25 bg-emerald-500/10 text-emerald-300",
  Streaming: "border-cyan-400/25 bg-cyan-500/10 text-cyan-300",
  Pending: "border-amber-400/25 bg-amber-500/10 text-amber-300",
  Draft: "border-amber-400/25 bg-amber-500/10 text-amber-300",
  Scheduled: "border-amber-400/25 bg-amber-500/10 text-amber-300",
  "At risk": "border-rose-400/25 bg-rose-500/10 text-rose-300",
  Churned: "border-white/10 bg-white/5 text-white/40",
  Ended: "border-white/10 bg-white/5 text-white/40",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-medium",
        statusMap[status] ?? statusMap["Churned"],
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

const tierMap: Record<string, string> = {
  Diamond: "text-violet-300",
  Gold: "text-amber-300",
  Silver: "text-slate-300",
  Supporter: "text-cyan-300",
};

export function TierBadge({ tier }: { tier: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-medium", tierMap[tier])}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {tier}
    </span>
  );
}

const methodMap: Record<string, string> = {
  Stream: "border-cyan-400/25 bg-cyan-500/10 text-cyan-300",
  Milestone: "border-violet-400/25 bg-violet-500/10 text-violet-300",
  "One-time": "border-amber-400/25 bg-amber-500/10 text-amber-300",
};

export function MethodBadge({ method }: { method: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-medium",
        methodMap[method] ?? "border-white/10 bg-white/5 text-white/40",
      )}
    >
      {method}
    </span>
  );
}

export function ChainChip({ id }: { id: string }) {
  const c = chainById(id);
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-white/55">
      <span className="h-2 w-2 rounded-full" style={{ background: c.color }} />
      {c.short}
    </span>
  );
}

export function Toggle({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative h-6 w-11 shrink-0 rounded-full transition-colors duration-300",
        checked ? "bg-gradient-to-r from-violet-500 to-cyan-500" : "bg-white/10",
      )}
    >
      <span
        className={cn(
          "absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform duration-300",
          checked && "translate-x-5",
        )}
      />
    </button>
  );
}
