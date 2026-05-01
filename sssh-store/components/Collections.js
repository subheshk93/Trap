import SectionHeader from "./SectionHeader";
import { ArrowUpRight } from "lucide-react";

export default function Collections({ variant = "pink" }) {
  const palettes = {
    pink: {
      bigBg: "linear-gradient(135deg, #f72e8e 0%, #ff5fa8 100%)",
      smallBg1: "#1f1f1f",
      smallBg2: "#7c1d6f",
      bigImg:
        "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1000&q=80",
      smallImg1:
        "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80",
      smallImg2:
        "https://images.unsplash.com/photo-1542295669297-4d352b042bca?w=600&q=80",
    },
    dark: {
      bigBg: "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)",
      smallBg1: "#a3593a",
      smallBg2: "#2a4d3a",
      bigImg:
        "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=1000&q=80",
      smallImg1:
        "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&q=80",
      smallImg2:
        "https://images.unsplash.com/photo-1551232864-3f0890e580d9?w=600&q=80",
    },
  };
  const p = palettes[variant];

  return (
    <section className="max-w-[1400px] mx-auto px-5 py-14 md:py-20">
      <SectionHeader title="Now With More Styles" />
      <div className="grid md:grid-cols-3 gap-4 md:gap-5">
        {/* Big tile */}
        <a
          href="#"
          className="group relative md:col-span-2 rounded-3xl overflow-hidden min-h-[420px] md:min-h-[520px] lift-hover"
          style={{ background: p.bigBg }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={p.bigImg}
            alt="Featured collection"
            className="absolute right-0 bottom-0 h-full w-2/3 object-cover object-bottom group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-between z-10">
            <div>
              <h3 className="font-display text-cream text-[64px] md:text-[88px] leading-[0.9] tracking-tight uppercase">
                Cashmere
                <br />
                Scarf
              </h3>
              <p className="mt-4 text-cream/80 max-w-[16ch] text-sm md:text-base">
                Soft meets sustainable.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 self-start bg-cream text-ink rounded-full px-5 py-2.5 text-xs font-medium tracking-[0.15em] uppercase group-hover:bg-mustard transition">
              View collection
              <ArrowUpRight
                size={14}
                className="transition-transform group-hover:rotate-45"
              />
            </span>
          </div>
        </a>

        {/* Two stacked small tiles */}
        <div className="grid grid-rows-2 gap-4 md:gap-5">
          <a
            href="#"
            className="group relative rounded-3xl overflow-hidden min-h-[200px] md:min-h-[250px] lift-hover"
            style={{ backgroundColor: p.smallBg1 }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={p.smallImg1}
              alt="Corduroy shirt"
              className="absolute right-0 bottom-0 h-full w-3/5 object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between">
              <h4 className="font-display text-cream text-3xl md:text-4xl leading-tight uppercase">
                Corduroy
                <br />
                Shirt
              </h4>
              <ArrowUpRight
                size={20}
                className="text-cream self-start transition-transform group-hover:rotate-45"
              />
            </div>
          </a>
          <a
            href="#"
            className="group relative rounded-3xl overflow-hidden min-h-[200px] md:min-h-[250px] lift-hover"
            style={{ backgroundColor: p.smallBg2 }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={p.smallImg2}
              alt="Trap tops"
              className="absolute right-0 bottom-0 h-full w-3/5 object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between">
              <h4 className="font-display text-cream text-3xl md:text-4xl leading-tight uppercase">
                Trap
                <br />
                Tops
              </h4>
              <ArrowUpRight
                size={20}
                className="text-cream self-start transition-transform group-hover:rotate-45"
              />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
