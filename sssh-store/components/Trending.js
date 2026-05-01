"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

const tabs = ["Shorts", "Hat", "Jackets", "Shoes", "T-Shirt"];

const shoes = [
  {
    name: "Casual Shoe",
    price: 8120,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700&q=80",
    bg: "#f0ece4",
  },
  {
    name: "Skateboard Shoe",
    price: 6890,
    image:
      "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=700&q=80",
    bg: "#e7e3da",
  },
  {
    name: "Skateboard Shoe",
    price: 9450,
    image:
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=700&q=80",
    bg: "#fae5d6",
  },
  {
    name: "Skateboard Shoe",
    price: 7390,
    image:
      "https://images.unsplash.com/photo-1539185441755-769473a23570?w=700&q=80",
    bg: "#ece6da",
  },
  {
    name: "Basket Shoe",
    price: 11290,
    image:
      "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=700&q=80",
    bg: "#f4dad6",
  },
  {
    name: "Sportwear Shoe",
    price: 6450,
    image:
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=700&q=80",
    bg: "#fbe5cf",
  },
];

export default function Trending() {
  const [active, setActive] = useState("Shoes");

  return (
    <section className="max-w-[1400px] mx-auto px-5 py-14 md:py-20">
      <div className="flex items-end justify-between mb-6 md:mb-8 gap-4 flex-wrap">
        <h2 className="font-display text-2xl md:text-3xl tracking-tight uppercase">
          Trending
        </h2>
        <div className="flex items-center gap-2 flex-wrap">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setActive(t)}
              className={`px-4 py-1.5 rounded-full text-xs tracking-[0.15em] uppercase border transition ${
                active === t
                  ? "bg-ink text-cream border-ink"
                  : "bg-white text-ink/60 border-ink/15 hover:border-ink/40 hover:text-ink"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
        {shoes.map((s, i) => (
          <a
            key={`${s.name}-${i}`}
            href="#"
            className="group block lift-hover"
          >
            <div
              className="relative overflow-hidden rounded-2xl aspect-[5/4]"
              style={{ backgroundColor: s.bg }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={s.image}
                alt={s.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute top-3 right-3 w-8 h-8 grid place-items-center rounded-full bg-white/90 opacity-0 group-hover:opacity-100 transition">
                <ArrowUpRight size={14} />
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <p className="text-sm font-medium">{s.name}</p>
              <span className="text-sm font-semibold">
                ₹{s.price.toLocaleString("en-IN")}
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
