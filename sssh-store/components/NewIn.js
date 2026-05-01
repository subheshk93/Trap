import SectionHeader from "./SectionHeader";
import ProductCard from "./ProductCard";

const newInProducts = [
  {
    name: "Trap Troops Knit Pullover",
    image:
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=700&q=80",
    bg: "#cccfd1",
  },
  {
    name: "Crimson Wrap Dress",
    image:
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=700&q=80",
    bg: "#c34c45",
  },
  {
    name: "Ivory Puffer Jacket",
    image:
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=700&q=80",
    bg: "#e8e3da",
  },
  {
    name: "Saffron Co-ord Set",
    image:
      "https://images.unsplash.com/photo-1554412933-514a83d2f3c8?w=700&q=80",
    bg: "#d96b1e",
  },
];

export default function NewIn() {
  return (
    <section className="max-w-[1400px] mx-auto px-5 py-14 md:py-20" id="new">
      <SectionHeader title="New In" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
        {newInProducts.map((p) => (
          <ProductCard key={p.name} {...p} />
        ))}
      </div>
    </section>
  );
}
