import { chains } from "@/lib/data";

const items = [
  ...chains.map((c) => ({ key: c.id, label: c.name, dot: c.color })),
  { key: "usdc", label: "USDC", dot: "#2775ca" },
  { key: "usdt", label: "USDT", dot: "#26a17b" },
  { key: "streaming", label: "Streaming", dot: "#8b5cf6" },
  { key: "milestone", label: "Milestones", dot: "#22d3ee" },
];

export function TrustBar() {
  return (
    <section className="relative border-y border-white/5 bg-ink-900/40 py-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="mb-7 text-center text-xs font-semibold uppercase tracking-[0.2em] text-white/35">
          Built on the chains you already use
        </p>
        <div className="mask-fade-x overflow-hidden">
          <div className="flex w-max animate-marquee gap-4">
            {[...items, ...items].map((it, i) => (
              <span
                key={`${it.key}-${i}`}
                className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-white/70"
              >
                <span className="h-2 w-2 rounded-full" style={{ background: it.dot }} />
                {it.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
