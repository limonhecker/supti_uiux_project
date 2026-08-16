import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { TrustBar } from "./TrustBar";
import { Features } from "./Features";
import { HowItWorks } from "./HowItWorks";
import { Stats } from "./Stats";
import { Pricing } from "./Pricing";
import { Testimonials } from "./Testimonials";
import { FAQ } from "./FAQ";
import { CTA } from "./CTA";
import { Footer } from "./Footer";

export function Landing({ onLaunch }: { onLaunch: () => void }) {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-ink-950">
      <Navbar onLaunch={onLaunch} />
      <main>
        <Hero onLaunch={onLaunch} />
        <TrustBar />
        <Features />
        <HowItWorks />
        <Stats />
        <Pricing />
        <Testimonials />
        <FAQ />
        <CTA onLaunch={onLaunch} />
      </main>
      <Footer />
    </div>
  );
}
