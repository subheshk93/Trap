"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

export default function LimitedPieces() {
  const [copied, setCopied] = useState(false);
  const code = "TRAPME15";

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (e) {
      // graceful fallback if clipboard unavailable
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <section className="max-w-[1400px] mx-auto px-5">
      <div className="relative overflow-hidden rounded-3xl bg-sand grid md:grid-cols-2 min-h-[360px] md:min-h-[420px]">
        {/* text side */}
        <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center relative z-10">
          <h3 className="font-display text-[56px] md:text-[88px] leading-[0.85] tracking-tight uppercase">
            Limited
            <br />
            <span className="text-ink/30">Pieces</span>
          </h3>
          <p className="mt-3 text-xs tracking-[0.25em] uppercase text-ink/50">
            *No restocks
          </p>

          <div className="mt-8 flex items-baseline gap-3">
            <span className="font-display text-4xl md:text-5xl">Get flat</span>
            <span className="font-display text-5xl md:text-6xl text-rust">
              15% OFF
            </span>
          </div>

          <button
            onClick={onCopy}
            className="mt-6 inline-flex items-center gap-3 self-start bg-ink text-cream rounded-full pl-5 pr-2 py-2 text-sm group"
          >
            <span className="tracking-[0.2em] uppercase text-xs text-cream/70">
              Use code:
            </span>
            <span className="font-mono font-bold tracking-wider">{code}</span>
            <span className="ml-1 w-8 h-8 grid place-items-center rounded-full bg-cream text-ink group-hover:bg-mustard transition">
              {copied ? <Check size={14} /> : <Copy size={14} />}
            </span>
          </button>
        </div>

        {/* image side */}
        <div className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1542295669297-4d352b042bca?w=900&q=80"
            alt="Model in lilac hoodie"
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* sticker */}
          <div className="absolute top-6 right-6 w-24 h-24 md:w-32 md:h-32 rounded-full bg-mustard text-ink grid place-items-center font-display text-center leading-tight rotate-12 shadow-xl">
            <span className="text-[10px] md:text-xs tracking-[0.2em]">
              SSSH!
              <br />
              EXCLUSIVE
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
