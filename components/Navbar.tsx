'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Marketplace', href: '#marketplace' },
  { label: 'Collections', href: '#tracker' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#080808]/90 backdrop-blur-xl border-b border-white/[0.06]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-8 h-8 rounded border border-[#C9A84C]/60 flex items-center justify-center bg-[#C9A84C]/8 group-hover:bg-[#C9A84C]/14 transition-colors">
                <span className="text-[#C9A84C] text-xs font-bold tracking-widest">R</span>
              </div>
            </div>
            <span
              className="text-lg font-bold tracking-[0.22em] text-white/90 group-hover:text-white transition-colors"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              RAR
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-[13px] tracking-wide text-white/50 hover:text-white/90 transition-colors duration-200 font-medium"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="#waitlist"
              className="px-5 py-2 text-[13px] font-semibold tracking-wide text-[#080808] bg-[#C9A84C] hover:bg-[#E8C97A] rounded transition-colors duration-200"
            >
              Join Waitlist
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-white/60 hover:text-white transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed top-16 left-0 right-0 z-40 bg-[#0d0d0d]/98 backdrop-blur-xl border-b border-white/[0.06] px-6 py-6 md:hidden"
          >
            <nav className="flex flex-col gap-5 mb-6">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="text-base text-white/60 hover:text-white transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {l.label}
                </a>
              ))}
            </nav>
            <a
              href="#waitlist"
              className="block w-full text-center px-5 py-3 text-sm font-semibold text-[#080808] bg-[#C9A84C] rounded"
              onClick={() => setMobileOpen(false)}
            >
              Join Waitlist
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
