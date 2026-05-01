export default function Marquee() {
  const items = [
    "HAPPILY TRAPPED",
    "WINTER 2026",
    "NO RESTOCKS",
    "HAPPILY TRAPPED",
    "WINTER 2026",
    "NO RESTOCKS",
  ];
  return (
    <section className="bg-ink text-cream overflow-hidden border-y border-ink py-5">
      <div className="flex animate-marquee whitespace-nowrap gap-12">
        {[...items, ...items].map((t, i) => (
          <span
            key={i}
            className="font-display text-3xl md:text-5xl tracking-tight inline-flex items-center gap-12"
          >
            {t}
            <span className="w-3 h-3 rounded-full bg-mustard inline-block" />
          </span>
        ))}
      </div>
    </section>
  );
}
