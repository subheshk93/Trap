import { ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="px-3 md:px-5 pt-3">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-lilac-200 via-lilac-300 to-lilac-400 min-h-[480px] md:min-h-[560px]">
        {/* soft texture overlay */}
        <div
          className="absolute inset-0 opacity-30 mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.5), transparent 40%), radial-gradient(circle at 80% 60%, rgba(0,0,0,0.15), transparent 50%)",
          }}
        />

        <div className="relative z-10 grid md:grid-cols-2 h-full min-h-[480px] md:min-h-[560px]">
          {/* text */}
          <div className="flex flex-col justify-center p-8 md:p-14 lg:p-20">
            <span className="text-xs tracking-[0.3em] uppercase text-ink/70 mb-4 animate-fadeUp">
              Winter Wardrobe · 2026
            </span>
            <h1 className="font-display text-[64px] md:text-[96px] lg:text-[128px] leading-[0.85] tracking-tight text-ink animate-fadeUp [animation-delay:80ms]">
              Happily
              <br />
              <span className="italic font-light tracking-tighter">trapped</span>
            </h1>
            <p className="mt-6 max-w-md text-ink/70 text-base md:text-lg animate-fadeUp [animation-delay:160ms]">
              Soft layers, sharp silhouettes. The drop you didn&apos;t know you
              needed — until you did.
            </p>
            <div className="mt-8 flex items-center gap-4 animate-fadeUp [animation-delay:240ms]">
              <a
                href="#shop"
                className="group inline-flex items-center gap-2 bg-ink text-cream rounded-full px-7 py-3.5 text-sm font-medium hover:bg-ink/90 transition"
              >
                Shop now
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:rotate-45"
                />
              </a>
              <a
                href="#lookbook"
                className="text-sm font-medium underline underline-offset-4 decoration-ink/30 hover:decoration-ink"
              >
                View lookbook
              </a>
            </div>
          </div>

          {/* image grid */}
          <div className="relative grid grid-cols-3 gap-2 p-3 md:p-6">
            <HeroPanel
              src="https://images.unsplash.com/photo-1551232864-3f0890e580d9?w=600&q=80"
              alt="Trap track jacket"
              delay="120ms"
            />
            <HeroPanel
              src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&q=80"
              alt="Cream cashmere"
              delay="200ms"
              tall
            />
            <HeroPanel
              src="https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&q=80"
              alt="Trap hoodie"
              delay="280ms"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroPanel({ src, alt, delay, tall }) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-ink/10 animate-fadeUp ${
        tall ? "row-span-2" : ""
      }`}
      style={{ animationDelay: delay }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
      />
    </div>
  );
}
