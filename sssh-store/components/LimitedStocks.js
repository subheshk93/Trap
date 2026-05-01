import SectionHeader from "./SectionHeader";
import ProductCard from "./ProductCard";

const limitedProducts = [
  {
    name: "Trap Knit Crop Sweater",
    image:
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=700&q=80",
    bg: "#cccfd1",
  },
  {
    name: "Crimson Halter Dress",
    image:
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=700&q=80",
    bg: "#c34c45",
  },
  {
    name: "Snow Hooded Parka",
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=700&q=80",
    bg: "#e4ddd0",
  },
  {
    name: "Marigold Wide-Leg Set",
    image:
      "https://images.unsplash.com/photo-1583846783214-7229a91b20ed?w=700&q=80",
    bg: "#d96b1e",
  },
];

export default function LimitedStocks() {
  return (
    <section className="max-w-[1400px] mx-auto px-5 py-14 md:py-20">
      <SectionHeader title="Limited Stocks" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
        {limitedProducts.map((p) => (
          <ProductCard key={p.name} {...p} />
        ))}
      </div>
    </section>
  );
}
