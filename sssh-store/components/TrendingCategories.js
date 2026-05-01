import SectionHeader from "./SectionHeader";

const categories = [
  {
    name: "Shirts",
    image:
      "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=500&q=80",
    bg: "#d9b27c",
  },
  {
    name: "T-Shirts",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80",
    bg: "#e9e6df",
  },
  {
    name: "Jeans",
    image:
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&q=80",
    bg: "#c8c5bd",
  },
  {
    name: "Winterwear & Sweatshirts",
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&q=80",
    bg: "#5a6064",
  },
  {
    name: "Polos",
    image:
      "https://images.unsplash.com/photo-1622445275576-721325763afe?w=500&q=80",
    bg: "#c54641",
  },
  {
    name: "Jackets",
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=80",
    bg: "#3a3f42",
  },
  {
    name: "Cargos & Joggers",
    image:
      "https://images.unsplash.com/photo-1517438476312-10d79c077509?w=500&q=80",
    bg: "#b89a6e",
  },
  {
    name: "Hoodies",
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&q=80",
    bg: "#bb2a30",
  },
  {
    name: "Shorts",
    image:
      "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=500&q=80",
    bg: "#7d8472",
  },
  {
    name: "Bags & Accessories",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80",
    bg: "#3a3a3a",
  },
];

export default function TrendingCategories() {
  return (
    <section className="max-w-[1400px] mx-auto px-5 py-14 md:py-20">
      <SectionHeader title="Trending Categories" />
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 md:gap-4">
        {categories.map((c) => (
          <a
            href="#"
            key={c.name}
            className="group block lift-hover"
            style={{ backgroundColor: c.bg, borderRadius: "18px" }}
          >
            <div className="relative aspect-square overflow-hidden rounded-[18px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={c.image}
                alt={c.name}
                className="w-full h-full object-cover mix-blend-multiply opacity-95 group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/40 to-transparent h-20 pointer-events-none" />
              <p className="absolute bottom-3 left-3 right-3 text-cream text-xs md:text-sm font-medium drop-shadow">
                {c.name}
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
