"use client";

import { Eye, Heart } from "lucide-react";
import { useState } from "react";

export default function ProductCard({
  image,
  name,
  price = 599,
  oldPrice = 899,
  bg = "#ededed",
  sale = true,
}) {
  const [liked, setLiked] = useState(false);
  return (
    <div className="group">
      <div
        className="relative overflow-hidden rounded-2xl aspect-[4/5] lift-hover"
        style={{ backgroundColor: bg }}
      >
        {sale && (
          <span className="absolute top-3 left-3 z-10 bg-rust text-cream text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full">
            -33%
          </span>
        )}
        <button
          onClick={() => setLiked(!liked)}
          className="absolute top-3 right-3 z-10 w-8 h-8 grid place-items-center rounded-full bg-white/80 backdrop-blur hover:bg-white transition"
          aria-label="Add to wishlist"
        >
          <Heart
            size={14}
            className={liked ? "fill-rust text-rust" : "text-ink"}
          />
        </button>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* quick view */}
        <button className="absolute bottom-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 bg-white/95 backdrop-blur text-ink text-xs font-medium px-4 py-2 rounded-full opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <Eye size={14} /> Quick View
        </button>
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        <p className="text-sm font-medium truncate">{name}</p>
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="text-sm font-semibold">₹{price}</span>
          <span className="text-xs text-ink/40 line-through">₹{oldPrice}</span>
        </div>
      </div>
    </div>
  );
}
