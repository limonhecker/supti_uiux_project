import { useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Bell,
  ChevronDown,
  Globe,
  LayoutDashboard,
  Menu,
  Search,
  Settings,
  Users,
  Megaphone,
  FileText,
  Banknote,
  BarChart3,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/utils/cn";
import { Logo, Avatar } from "../ui";
import { ChainChip, Card, PageHeader } from "./parts";
import { Overview, Sponsors, Campaigns, Contracts, Payouts, Analytics } from "./views";

type NavItem = { id: string; label: string; icon: LucideIcon; badge?: string };

const nav: NavItem[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "sponsors", label: "Sponsors", icon: Users },
  { id: "campaigns", label: "Campaigns", icon: Megaphone, badge: "3" },
  { id: "contracts", label: "Contracts", icon: FileText },
  { id: "payouts", label: "Payouts", icon: Banknote },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
];

function SettingsView() {
  return (
    <div>
      <PageHeader title="Settings" subtitle="Configure your workspace, wallet, and teams." />
      <Card className="max-w-xl">
        <div className="flex flex-col items-center gap-3 py-10 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 text-white/60">
            <Settings className="h-6 w-6" />
          </span>
          <p className="font-medium text-white">Settings are part of the full product</p>
          <p className="max-w-sm text-sm text-white/50">
            This live demo focuses on the sponsorship CRM. Workspace, wallet, and team settings are
            available in the full Sponsora app.
          </p>
        </div>
      </Card>
    </div>
  );
}

export function Dashboard({ onExit }: { onExit: () => void }) {
  const [active, setActive] = useState("overview");
  const [mobileOpen, setMobileOpen] = useState(false);

  const views: Record<string, React.ReactNode> = {
    overview: <Overview />,
    sponsors: <Sponsors />,
    campaigns: <Campaigns />,
    contracts: <Contracts />,
    payouts: <Payouts />,
    analytics: <Analytics />,
    settings: <SettingsView />,
  };

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center border-b border-white/5 px-5">
        <Logo />
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-white/30">
          Workspace
        </p>
        {nav.map((n) => {
          const Icon = n.icon;
          const isActive = active === n.id;
          return (
            <button
              key={n.id}
              onClick={() => {
                setActive(n.id);
                setMobileOpen(false);
              }}
              className={cn(
                "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition",
                isActive
                  ? "bg-gradient-to-r from-violet-500/20 to-cyan-500/10 text-white"
                  : "text-white/55 hover:bg-white/5 hover:text-white",
              )}
            >
              <Icon className={cn("h-5 w-5", isActive ? "text-violet-300" : "text-white/40")} />
              {n.label}
              {n.badge && (
                <span className="ml-auto rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-white/60">
                  {n.badge}
                </span>
              )}
            </button>
          );
        })}

        <p className="px-3 pb-2 pt-5 text-[11px] font-semibold uppercase tracking-wider text-white/30">
          Account
        </p>
        <button
          onClick={() => setActive("settings")}
          className={cn(
            "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition",
            active === "settings"
              ? "bg-gradient-to-r from-violet-500/20 to-cyan-500/10 text-white"
              : "text-white/55 hover:bg-white/5 hover:text-white",
          )}
        >
          <Settings className="h-5 w-5" />
          Settings
        </button>
      </nav>

      <div className="border-t border-white/5 p-3">
        <div className="rounded-xl border border-white/10 bg-gradient-to-br from-violet-500/15 to-cyan-500/10 p-3">
          <div className="flex items-center justify-between text-xs text-white/55">
            <span className="inline-flex items-center gap-1.5">
              <Wallet className="h-3.5 w-3.5" /> Treasury
            </span>
            <ChainChip id="base" />
          </div>
          <p className="mt-2 font-display text-lg font-semibold text-white">$12,480.20</p>
          <p className="font-mono text-[11px] text-white/40">0x3f2a…98cb</p>
        </div>
        <button
          onClick={onExit}
          className="mt-2 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-white/55 transition hover:bg-white/5 hover:text-white"
        >
          <ArrowLeft className="h-5 w-5" /> Back to site
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-ink-950 text-white">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-white/5 bg-ink-900/60 lg:flex">
        {sidebar}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <aside className="absolute inset-y-0 left-0 flex w-72 flex-col border-r border-white/5 bg-ink-900">
            {sidebar}
          </aside>
        </div>
      )}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 border-b border-white/5 bg-ink-950/80 backdrop-blur-xl">
          <div className="flex h-16 items-center gap-3 px-4 sm:px-6">
            <button
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>

            <button
              onClick={onExit}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium text-white/55 transition hover:bg-white/5 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Back to site</span>
            </button>

            <div className="relative ml-auto hidden w-full max-w-xs md:block">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
              <input
                placeholder="Search sponsors, campaigns…"
                className="h-10 w-full rounded-xl border border-white/10 bg-white/5 pl-9 pr-3 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-violet-400/40"
              />
            </div>

            <div className="ml-auto flex items-center gap-2 md:ml-0">
              <button className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-white/70 transition hover:text-white sm:inline-flex">
                <Globe className="h-3.5 w-3.5" /> Base
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
              <button className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/70 transition hover:text-white">
                <Bell className="h-4.5 w-4.5" />
                <span className="absolute right-2.5 top-2.5 h-1.5 w-1.5 rounded-full bg-cyan-400" />
              </button>
              <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 py-1.5 pl-1.5 pr-3">
                <Avatar initials="MC" accent="from-violet-500 to-indigo-500" className="h-7 w-7 text-[10px]" />
                <div className="hidden leading-tight sm:block">
                  <p className="text-xs font-semibold text-white">Maya Chen</p>
                  <p className="text-[10px] text-white/40">Creator</p>
                </div>
                <ArrowUpRight className="hidden h-3.5 w-3.5 text-white/40 sm:block" />
              </div>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6">{views[active]}</main>
      </div>
    </div>
  );
}
