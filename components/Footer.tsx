'use client';

import { motion } from 'framer-motion';

const links = {
  Platform: ['Marketplace', 'Collection Tracker', 'Pricing', 'Authentication'],
  Company: ['About', 'Blog', 'Careers', 'Press'],
  Support: ['Contact', 'Help Centre', 'Terms', 'Privacy'],
};

export default function Footer() {
  return (
    <footer className="relative bg-[#080808] border-t border-white/[0.06] px-6 pt-16 pb-8 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_0%,rgba(201,168,76,0.02),transparent)]" />

      <div className="relative max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 rounded border border-[#C9A84C]/50 flex items-center justify-center bg-[#C9A84C]/6">
                <span className="text-[#C9A84C] text-xs font-bold tracking-widest">R</span>
              </div>
              <span
                className="text-xl font-bold tracking-[0.22em] text-white/80"
                style={{ fontFamily: 'var(--font-cormorant)' }}
              >
                RAR
              </span>
            </div>
            <p className="text-sm text-white/30 leading-relaxed max-w-xs font-light mb-6">
              The premier marketplace and collection tracking platform
              for rare manga, original art, comics and collectible books.
            </p>
            <a
              href="#waitlist"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C9A84C]/10 border border-[#C9A84C]/25 hover:bg-[#C9A84C]/18 text-[#C9A84C]/80 hover:text-[#C9A84C] text-sm rounded transition-all duration-200"
            >
              Join Waitlist
            </a>
          </div>

          {/* Links */}
          {Object.entries(links).map(([group, items]) => (
            <div key={group}>
              <p className="text-[10px] tracking-[0.2em] text-white/25 uppercase mb-5">{group}</p>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-white/35 hover:text-white/65 transition-colors duration-200"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-white/20">
            © 2026 RAR. All rights reserved.
          </p>
          <p className="text-[11px] text-white/15 italic" style={{ fontFamily: 'var(--font-cormorant)' }}>
            Rare · Authenticated · Rare
          </p>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400/60" />
            <span className="text-[11px] text-white/20">All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
