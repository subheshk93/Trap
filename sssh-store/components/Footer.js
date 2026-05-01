"use client";

import { Instagram, Twitter, Youtube, Send } from "lucide-react";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 2500);
  };

  return (
    <footer className="bg-ink text-cream mt-14 md:mt-20">
      <div className="max-w-[1400px] mx-auto px-5 py-14 md:py-20">
        <div className="grid md:grid-cols-12 gap-10">
          {/* brand + newsletter */}
          <div className="md:col-span-5">
            <h3 className="font-display text-5xl md:text-6xl">Sssh!</h3>
            <p className="mt-4 text-cream/70 max-w-sm text-sm leading-relaxed">
              Drop in for limited streetwear, soft layers and the kind of
              pieces you don&apos;t see twice.
            </p>

            <form onSubmit={submit} className="mt-8 flex max-w-md">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="flex-1 bg-transparent border border-cream/20 rounded-l-full px-5 py-3 text-sm placeholder:text-cream/40 focus:outline-none focus:border-cream/60"
              />
              <button
                type="submit"
                className="bg-cream text-ink rounded-r-full px-6 py-3 text-sm font-medium hover:bg-mustard transition flex items-center gap-2"
              >
                {subscribed ? "Subscribed!" : "Submit"}
                <Send size={14} />
              </button>
            </form>

            <div className="mt-8 flex items-center gap-4">
              {[Instagram, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="social"
                  className="w-10 h-10 grid place-items-center rounded-full border border-cream/20 hover:bg-cream hover:text-ink transition"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* columns */}
          <FooterColumn
            title="Popular"
            items={["Shoes", "T-Shirt", "Jackets", "Hat", "Accessories"]}
          />
          <FooterColumn
            title="Menu"
            items={[
              "All Categories",
              "Gift Cards",
              "Special Edits",
              "Testimonial",
              "Blog",
            ]}
          />
          <FooterColumn
            title="Other"
            items={[
              "Track package",
              "About us",
              "Contact us",
              "Terms and Conditions",
              "FAQ",
            ]}
          />
        </div>

        <div className="mt-14 pt-6 border-t border-cream/15 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-cream/50">
          <span>© {new Date().getFullYear()} Sssh! All rights reserved.</span>
          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-cream">
              Privacy
            </a>
            <a href="#" className="hover:text-cream">
              Cookies
            </a>
            <a href="#" className="hover:text-cream">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, items }) {
  return (
    <div className="md:col-span-2">
      <h4 className="text-[11px] tracking-[0.25em] uppercase text-cream/50 mb-4">
        {title}
      </h4>
      <ul className="space-y-2.5 text-sm">
        {items.map((i) => (
          <li key={i}>
            <a
              href="#"
              className="text-cream/85 hover:text-cream nav-link inline-block"
            >
              {i}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
