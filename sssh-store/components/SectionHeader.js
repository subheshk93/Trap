"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

export default function SectionHeader({ title, viewAllHref = "#" }) {
  const [active, setActive] = useState("Men");
  return (
    <div className="flex items-end justify-between mb-6 md:mb-8 gap-4">
      <div className="flex items-end gap-6 flex-wrap">
        <h2 className="font-display text-2xl md:text-3xl tracking-tight uppercase">
          {title}
        </h2>
        <div className="flex items-center gap-1 text-sm">
          {["Men", "Woman"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActive(tab)}
              className={`px-3 py-1 rounded-full transition ${
                active === tab
                  ? "bg-ink text-cream"
                  : "text-ink/60 hover:text-ink"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
      <a
        href={viewAllHref}
        className="group inline-flex items-center gap-1 text-xs font-medium tracking-[0.2em] uppercase shrink-0"
      >
        View all
        <ArrowUpRight
          size={14}
          className="transition-transform group-hover:rotate-45"
        />
      </a>
    </div>
  );
}
