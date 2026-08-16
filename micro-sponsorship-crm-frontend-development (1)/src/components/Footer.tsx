import { AtSign, GitBranch, Video, MessageCircle, Globe } from "lucide-react";
import { Logo } from "./ui";

const columns = [
  {
    title: "Product",
    links: ["Features", "Pricing", "Dashboard", "Integrations", "Changelog"],
  },
  {
    title: "Company",
    links: ["About", "Blog", "Careers", "Press kit", "Partners"],
  },
  {
    title: "Resources",
    links: ["Documentation", "API reference", "Smart-contract audits", "System status", "Creator guide"],
  },
  {
    title: "Legal",
    links: ["Privacy policy", "Terms of service", "Cookie policy", "Disclosures"],
  },
];

const socials = [
  { icon: AtSign, label: "X / Twitter" },
  { icon: GitBranch, label: "GitHub" },
  { icon: Video, label: "YouTube" },
  { icon: MessageCircle, label: "Discord" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-ink-900/60">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-6">
          <div className="col-span-2">
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">
              The automated micro-sponsorship CRM for creators. Earn predictable,
              on-chain income from the fans who already love your work.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white/60 transition-colors hover:border-violet-400/40 hover:text-white"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="mb-4 text-sm font-semibold text-white">{col.title}</h4>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-white/50 transition-colors hover:text-white">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Sponsora Labs. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-white/40">
            <span className="inline-flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5" /> English (US)
            </span>
            <span>USDC · ETH · SOL · MATIC</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
