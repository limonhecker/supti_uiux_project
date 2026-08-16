import { Star, Quote } from "lucide-react";
import { Reveal, SectionHeading, Avatar } from "./ui";
import { testimonials } from "@/lib/data";

export function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Loved by creators"
            title={
              <>
                Real creators,{" "}
                <span className="text-gradient">real on-chain income</span>
              </>
            }
            desc="Thousands of creators run their sponsorship business on Sponsora. Here's what a few of them say."
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 80}>
              <figure className="glass card-hover flex h-full flex-col rounded-2xl p-6">
                <Quote className="mb-4 h-7 w-7 text-violet-400/60" />
                <blockquote className="flex-1 text-[15px] leading-relaxed text-white/75">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-white/5 pt-5">
                  <Avatar initials={t.initials} accent={t.accent} className="h-11 w-11 text-sm" />
                  <div>
                    <p className="font-semibold text-white">{t.name}</p>
                    <p className="text-xs text-white/50">{t.role}</p>
                  </div>
                  <div className="ml-auto flex items-center gap-0.5">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
