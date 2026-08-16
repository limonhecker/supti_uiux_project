export type Chain = {
  id: string;
  name: string;
  short: string;
  color: string;
};

export const chains: Chain[] = [
  { id: "eth", name: "Ethereum", short: "ETH", color: "#627eea" },
  { id: "poly", name: "Polygon", short: "POL", color: "#8247e5" },
  { id: "base", name: "Base", short: "BASE", color: "#0052ff" },
  { id: "arb", name: "Arbitrum", short: "ARB", color: "#28a0f0" },
  { id: "op", name: "Optimism", short: "OP", color: "#ff0420" },
  { id: "sol", name: "Solana", short: "SOL", color: "#14f195" },
];

export const chainById = (id: string): Chain =>
  chains.find((c) => c.id === id) ?? chains[0];

export type Sponsor = {
  id: string;
  name: string;
  handle: string;
  initials: string;
  tier: "Diamond" | "Gold" | "Silver" | "Supporter";
  monthly: number;
  status: "Active" | "Pending" | "At risk" | "Churned";
  nextPayment: string;
  chain: string;
  streak: number;
};

export const sponsors: Sponsor[] = [
  { id: "s1", name: "Nova Labs", handle: "@novalabs", initials: "NL", tier: "Diamond", monthly: 1200, status: "Active", nextPayment: "In 2 days", chain: "eth", streak: 14 },
  { id: "s2", name: "Frame Studio", handle: "@frame.studio", initials: "FS", tier: "Gold", monthly: 640, status: "Active", nextPayment: "In 5 days", chain: "base", streak: 9 },
  { id: "s3", name: "Lumen DAO", handle: "@lumendao", initials: "LD", tier: "Diamond", monthly: 980, status: "Active", nextPayment: "In 1 day", chain: "poly", streak: 22 },
  { id: "s4", name: "Aurora Vault", handle: "@auroravault", initials: "AV", tier: "Gold", monthly: 520, status: "Pending", nextPayment: "Awaiting", chain: "arb", streak: 0 },
  { id: "s5", name: "Vertex Works", handle: "@vertexworks", initials: "VW", tier: "Silver", monthly: 240, status: "Active", nextPayment: "In 8 days", chain: "eth", streak: 6 },
  { id: "s6", name: "Orbit Collective", handle: "@orbitco", initials: "OC", tier: "Silver", monthly: 180, status: "At risk", nextPayment: "Overdue", chain: "sol", streak: 3 },
  { id: "s7", name: "Prism Media", handle: "@prism.media", initials: "PM", tier: "Supporter", monthly: 60, status: "Active", nextPayment: "In 12 days", chain: "op", streak: 11 },
  { id: "s8", name: "Cinder & Co", handle: "@cinderco", initials: "CC", tier: "Supporter", monthly: 40, status: "Churned", nextPayment: "—", chain: "base", streak: 0 },
];

export type Txn = {
  id: string;
  type: string;
  amount: number;
  asset: string;
  hash: string;
  time: string;
  status: "Confirmed" | "Pending";
  direction: "in" | "out";
};

export const transactions: Txn[] = [
  { id: "t1", type: "Sponsorship received", amount: 1200, asset: "USDC", hash: "0x8f3a…c21b", time: "2m ago", status: "Confirmed", direction: "in" },
  { id: "t2", type: "Stream payout", amount: 64, asset: "USDC", hash: "0x19d0…77af", time: "18m ago", status: "Confirmed", direction: "out" },
  { id: "t3", type: "Tier upgrade", amount: 320, asset: "USDC", hash: "0xa4b2…90e1", time: "1h ago", status: "Confirmed", direction: "in" },
  { id: "t4", type: "Milestone payout", amount: 1500, asset: "ETH", hash: "0x77c9…3d40", time: "3h ago", status: "Pending", direction: "out" },
  { id: "t5", type: "Sponsorship received", amount: 240, asset: "SOL", hash: "0x5e11…f2aa", time: "5h ago", status: "Confirmed", direction: "in" },
  { id: "t6", type: "Gas fee", amount: 0.42, asset: "ETH", hash: "0x02bd…981c", time: "7h ago", status: "Confirmed", direction: "out" },
];

export type Campaign = {
  id: string;
  name: string;
  emoji: string;
  status: "Live" | "Draft" | "Ended";
  sponsors: number;
  raised: number;
  goal: number;
  daysLeft: number;
  chain: string;
};

export const campaigns: Campaign[] = [
  { id: "c1", name: "Season 4 — The Founder Series", emoji: "🎬", status: "Live", sponsors: 128, raised: 18400, goal: 25000, daysLeft: 21, chain: "eth" },
  { id: "c2", name: "Weekly Build Log", emoji: "🛠️", status: "Live", sponsors: 86, raised: 9400, goal: 10000, daysLeft: 6, chain: "base" },
  { id: "c3", name: "On-chain AMA Marathon", emoji: "🎙️", status: "Live", sponsors: 54, raised: 6200, goal: 8000, daysLeft: 12, chain: "poly" },
  { id: "c4", name: "Genesis NFT Perks", emoji: "🖼️", status: "Draft", sponsors: 0, raised: 0, goal: 12000, daysLeft: 0, chain: "eth" },
  { id: "c5", name: "Community Grant Pool", emoji: "🌱", status: "Ended", sponsors: 212, raised: 22000, goal: 20000, daysLeft: 0, chain: "arb" },
  { id: "c6", name: "Creator Retreat Fund", emoji: "🏔️", status: "Ended", sponsors: 93, raised: 11800, goal: 15000, daysLeft: 0, chain: "sol" },
];

export type Payout = {
  id: string;
  date: string;
  amount: number;
  method: "Stream" | "Milestone" | "One-time";
  chain: string;
  status: "Settled" | "Streaming" | "Scheduled";
  to: string;
};

export const payouts: Payout[] = [
  { id: "p1", date: "Today · 14:02", amount: 640, method: "Stream", chain: "base", status: "Settled", to: "0x3f2a…98cb" },
  { id: "p2", date: "Today · 09:18", amount: 1200, method: "One-time", chain: "eth", status: "Settled", to: "0x71b4…22de" },
  { id: "p3", date: "Yesterday", amount: 980, method: "Stream", chain: "poly", status: "Settled", to: "0x88c1…40aa" },
  { id: "p4", date: "Yesterday", amount: 1500, method: "Milestone", chain: "eth", status: "Scheduled", to: "0xa9f0…11bb" },
  { id: "p5", date: "Mon, Mar 10", amount: 420, method: "Stream", chain: "arb", status: "Streaming", to: "0x05e3…77ff" },
  { id: "p6", date: "Sun, Mar 9", amount: 240, method: "One-time", chain: "sol", status: "Settled", to: "0x4d21…63ee" },
];

export type Automation = {
  id: string;
  name: string;
  desc: string;
  enabled: boolean;
  icon: string;
};

export const automations: Automation[] = [
  { id: "a1", name: "Auto-match sponsors", desc: "Pair new fans to open tiers", enabled: true, icon: "sparkles" },
  { id: "a2", name: "Streaming payouts", desc: "Vest USDC per second", enabled: true, icon: "repeat" },
  { id: "a3", name: "Renewal reminders", desc: "Nudge sponsors 72h before expiry", enabled: true, icon: "bell" },
  { id: "a4", name: "At-risk recovery", desc: "Auto-retry failed renewals", enabled: false, icon: "shield" },
];

export const revenue30d = [3200, 4100, 3800, 5200, 4900, 6100, 5800, 7200, 6900, 8100, 8600, 9400, 9100, 10400, 11200, 10800, 12100, 11800, 13200, 14100, 13800, 15200, 16100, 15800, 17200, 18100, 18900, 19600, 21400, 22400];

export const revenue90d = [4200, 3900, 5600, 6100, 5400, 7200, 6800, 8100, 7700, 9400, 8800, 10100, 9800, 11200, 12000, 11600, 12900, 13500, 13100, 14800, 15600, 14900, 16400, 17200, 16800, 18500, 19300, 20400, 21200, 22800];

export const revenueYear = [4800, 6200, 5600, 7400, 8100, 9000, 8600, 10200, 11400, 10900, 12600, 13800, 13200, 15100, 16400, 15800, 17700, 18900, 18400, 20100, 21800, 21100, 23400, 24900];

export const monthlyBars = [
  { label: "Jan", value: 62 },
  { label: "Feb", value: 48 },
  { label: "Mar", value: 71 },
  { label: "Apr", value: 84 },
  { label: "May", value: 66 },
  { label: "Jun", value: 92 },
  { label: "Jul", value: 78 },
  { label: "Aug", value: 104 },
  { label: "Sep", value: 96 },
  { label: "Oct", value: 118 },
  { label: "Nov", value: 132 },
  { label: "Dec", value: 149 },
];

export const tierBreakdown = [
  { label: "Diamond", value: 42, color: "#8b5cf6" },
  { label: "Gold", value: 28, color: "#22d3ee" },
  { label: "Silver", value: 19, color: "#34d399" },
  { label: "Supporter", value: 11, color: "#f59e0b" },
];

export type Feature = {
  icon: string;
  title: string;
  desc: string;
  accent: string;
};

export const features: Feature[] = [
  { icon: "zap", title: "Smart-Contract Payouts", desc: "Automate streaming, milestone, and one-time payments with audited contracts. No more chasing invoices — funds settle on-chain, hands-free.", accent: "from-violet-500 to-indigo-500" },
  { icon: "sparkles", title: "AI Sponsor Matching", desc: "A matching engine pairs your audience with sponsors whose values, budget, and category align — so every fan becomes the right patron.", accent: "from-fuchsia-500 to-pink-500" },
  { icon: "layers", title: "Micro-Sponsorship Tiers", desc: "Turn $5 supporters into $500 patrons with flexible, auto-renewing tiers. Set perks, limits, and vesting in a couple of clicks.", accent: "from-cyan-500 to-sky-500" },
  { icon: "kanban", title: "On-chain CRM Pipeline", desc: "Track every sponsor, pitch, and renewal in one visual pipeline. Know exactly who's active, at-risk, or ready to upgrade.", accent: "from-emerald-500 to-teal-500" },
  { icon: "wallet", title: "Multi-chain Wallet", desc: "Accept USDC, ETH, SOL, and more across 12 networks — automatically routed, swapped, and settled to the vault you choose.", accent: "from-amber-500 to-orange-500" },
  { icon: "chart", title: "Real-time Analytics", desc: "Revenue, retention, and attribution dashboards built for creators. See LTV, churn, and campaign ROI at a glance.", accent: "from-rose-500 to-red-500" },
];

export type Step = {
  n: string;
  title: string;
  desc: string;
};

export const steps: Step[] = [
  { n: "01", title: "Connect & import", desc: "Link your wallet and import existing sponsors, tiers, and channels in one click. Sponsora maps your whole book of business automatically." },
  { n: "02", title: "Deploy smart tiers", desc: "Launch audited micro-sponsorship contracts and define payout rules — streaming, milestone, or one-time — on any supported chain." },
  { n: "03", title: "Automate everything", desc: "Let the engine match sponsors, send renewals, and settle payouts on-chain while you create. Rules run 24/7 with zero manual ops." },
  { n: "04", title: "Track & withdraw", desc: "Watch revenue, retention, and ROI in real time. Stream income to your wallet or sweep to cold storage whenever you like." },
];

export type Plan = {
  name: string;
  price: string;
  period: string;
  tagline: string;
  fee: string;
  features: string[];
  cta: string;
  featured?: boolean;
};

export const plans: Plan[] = [
  {
    name: "Starter",
    price: "$0",
    period: "/mo",
    tagline: "For creators getting started on-chain.",
    fee: "0% platform fee up to $500/mo",
    features: ["1 connected wallet", "Up to 3 sponsor tiers", "Smart-contract payouts", "Basic analytics", "Community support"],
    cta: "Start free",
  },
  {
    name: "Pro",
    price: "$29",
    period: "/mo",
    tagline: "For full-time creators scaling revenue.",
    fee: "2% platform fee after $500/mo",
    features: ["Unlimited tiers & campaigns", "AI sponsor matching", "Multi-chain (12 networks)", "Advanced analytics & LTV", "Automation studio", "Priority support"],
    cta: "Start 14-day trial",
    featured: true,
  },
  {
    name: "Studio",
    price: "Custom",
    period: "",
    tagline: "For networks, agencies & DAOs.",
    fee: "Volume-based pricing",
    features: ["Everything in Pro", "Dedicated contract audit", "Custom chain deployments", "API & webhooks", "White-label portal", "Slack + priority SLAs"],
    cta: "Talk to sales",
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  initials: string;
  accent: string;
};

export const testimonials: Testimonial[] = [
  {
    quote: "Sponsora replaced three tools and a spreadsheet. I went from chasing invoice payments to watching USDC stream in every second. My sponsorship revenue is up 3.4×.",
    name: "Maya Chen",
    role: "Tech creator · 412k subs",
    initials: "MC",
    accent: "from-violet-500 to-indigo-500",
  },
  {
    quote: "The micro-tier automation is unreal. 12,000 fans sponsor me for a few dollars a month, and the smart contracts handle the rest. It finally feels like a real business.",
    name: "Devon Okafor",
    role: "Streamer & podcaster",
    initials: "DO",
    accent: "from-cyan-500 to-sky-500",
  },
  {
    quote: "On-chain CRM sounds intimidating until you use it. Sponsora's pipeline showed me exactly which sponsors were at-risk, and the auto-recovery saved 40 renewals last quarter.",
    name: "Priya Nair",
    role: "Design educator · 190k followers",
    initials: "PN",
    accent: "from-fuchsia-500 to-pink-500",
  },
];

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  { q: "What exactly is a micro-sponsorship?", a: "A micro-sponsorship is a small, recurring payment — often $5 to a few hundred dollars — from a fan or brand to a creator. Instead of one large sponsor, creators stack hundreds or thousands of micro-sponsors into a predictable, diversified income stream." },
  { q: "Do I need to understand crypto or smart contracts?", a: "No. Sponsora abstracts the blockchain. You set tiers and payout rules in plain language, and Sponsora deploys and manages the audited smart contracts for you. You can hold, stream, or convert to your local currency whenever you want." },
  { q: "Which chains and tokens are supported?", a: "Ethereum, Polygon, Base, Arbitrum, Optimism, and Solana today, with more in the pipeline. We natively support USDC, USDT, ETH, SOL, and MATIC, with automatic routing and swaps to your preferred asset." },
  { q: "How do automated payouts actually work?", a: "Payouts are governed by smart contracts. Streaming payouts vest token-by-token every second; milestone payouts release when conditions are met; one-time payouts settle instantly. Everything is verifiable on-chain and settles in seconds, not days." },
  { q: "What does Sponsora cost?", a: "Starter is free up to $500/mo in processed volume. Pro is $29/mo with a 2% platform fee on volume over $500. Studio is custom for networks and DAOs. There are no hidden gas markups — you pay network fees at cost." },
  { q: "Is my revenue safe and audited?", a: "Yes. All payout contracts are audited by third-party firms, and we maintain multi-signature infrastructure with slashing-resistant validators. You keep custody of your funds and can withdraw to any self-custody wallet at any time." },
];

export const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];
