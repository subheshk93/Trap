"use client";

import { useState } from "react";
import { Search, ShoppingBag, Heart, User, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Men", href: "#men" },
  { label: "Woman", href: "#woman" },
  { label: "Newest Arrivals", href: "#new" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-black/5">
      {/* announcement strip */}
      <div className="bg-ink text-cream text-[11px] tracking-[0.25em] uppercase">
        <div className="max-w-[1400px] mx-auto px-5 py-2 flex items-center justify-between">
          <span className="hidden md:inline">Track package</span>
          <span className="text-center flex-1">
            Free shipping over ₹1499 · Use code{" "}
            <strong className="text-mustard">TRAPME15</strong> for 15% off
          </span>
          <span className="hidden md:inline">Contact us</span>
        </div>
      </div>

      {/* main nav */}
      <div className="max-w-[1400px] mx-auto px-5 py-4 flex items-center gap-6">
        {/* logo */}
        <a href="/" className="shrink-0">
          <span className="font-display text-3xl tracking-tight leading-none">
            Sssh!
          </span>
        </a>

        {/* desktop nav */}
        <nav className="hidden md:flex items-center gap-8 ml-6">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="nav-link text-sm font-medium text-ink/80 hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* search */}
        <div className="hidden md:flex flex-1 max-w-md ml-auto">
          <div className="relative w-full">
            <Search
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/40"
            />
            <input
              type="text"
              placeholder="Search here"
              className="w-full bg-sand/60 rounded-full pl-11 pr-4 py-2.5 text-sm placeholder:text-ink/40 focus:outline-none focus:ring-2 focus:ring-ink/10"
            />
          </div>
        </div>

        {/* icon group */}
        <div className="flex items-center gap-4 md:gap-5 ml-auto md:ml-0">
          <button
            aria-label="Account"
            className="hidden md:flex hover:text-lilac-500 transition"
          >
            <User size={20} strokeWidth={1.6} />
          </button>
          <button
            aria-label="Wishlist"
            className="relative hover:text-lilac-500 transition"
          >
            <Heart size={20} strokeWidth={1.6} />
          </button>
          <button
            aria-label="Cart"
            className="relative hover:text-lilac-500 transition"
          >
            <ShoppingBag size={20} strokeWidth={1.6} />
            <span className="absolute -top-2 -right-2 bg-ink text-cream text-[10px] w-4 h-4 rounded-full grid place-items-center font-medium">
              2
            </span>
          </button>
          <button
            aria-label="Open menu"
            className="md:hidden"
            onClick={() => setMobileOpen(true)}
          >
            <Menu size={22} strokeWidth={1.6} />
          </button>
        </div>
      </div>

      {/* mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-white md:hidden flex flex-col">
          <div className="flex items-center justify-between p-5 border-b border-black/5">
            <span className="font-display text-3xl">Sssh!</span>
            <button onClick={() => setMobileOpen(false)} aria-label="Close menu">
              <X size={24} />
            </button>
          </div>
          <div className="p-5">
            <div className="relative mb-6">
              <Search
                size={16}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/40"
              />
              <input
                type="text"
                placeholder="Search here"
                className="w-full bg-sand/60 rounded-full pl-11 pr-4 py-3 text-sm focus:outline-none"
              />
            </div>
            <nav className="flex flex-col gap-5 text-2xl font-display">
              {navLinks.map((l) => (
                <a key={l.label} href={l.href} onClick={() => setMobileOpen(false)}>
                  {l.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
