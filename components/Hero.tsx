'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, TrendingUp, Shield, Layers } from 'lucide-react';

const floatingStats = [
  { icon: TrendingUp, label: '£8.4M', sub: 'Marketplace Volume' },
  { icon: Layers, label: '48K+', sub: 'Collections Tracked' },
  { icon: Shield, label: '100%', sub: 'Authenticated Items' },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.3 },
  },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' as const } },
};

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Layered background */}
      <div className="absolute inset-0 bg-[#080808]" />

      {/* Radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_60%,rgba(201,168,76,0.07),transparent_70%)]" />

      {/* Dot grid */}
      <div className="absolute inset-0 dot-grid opacity-60" />

      {/* Horizontal lines (alt.xyz-style) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[20, 40, 60, 80].map((pct) => (
          <div
            key={pct}
            className="absolute left-0 right-0 border-t border-white/[0.03]"
            style={{ top: `${pct}%` }}
          />
        ))}
      </div>

      {/* Vertical lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[20, 40, 60, 80].map((pct) => (
          <div
            key={pct}
            className="absolute top-0 bottom-0 border-l border-white/[0.025]"
            style={{ left: `${pct}%` }}
          />
        ))}
      </div>

      {/* Corner accent — top right */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[radial-gradient(circle_at_top_right,rgba(201,168,76,0.06),transparent_60%)]" />

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-28 pb-16 flex flex-col items-center text-center"
      >
        <motion.div variants={container} initial="hidden" animate="show" className="w-full">

          {/* Eyebrow label */}
          <motion.div variants={item} className="flex items-center justify-center gap-2 mb-8">
            <span className="w-6 h-px bg-[#C9A84C]/50" />
            <span className="text-[11px] tracking-[0.3em] text-[#C9A84C]/80 uppercase font-medium">
              Rare · Authenticated · Rare
            </span>
            <span className="w-6 h-px bg-[#C9A84C]/50" />
          </motion.div>

          {/* Main headline */}
          <motion.h1
            variants={item}
            className="text-[clamp(3rem,8vw,7rem)] font-light leading-[0.95] tracking-tight mb-6"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            <span className="block text-white/90">The Home of</span>
            <span className="block gold-text italic font-semibold">
              Rare Collectibles
            </span>
          </motion.h1>

          {/* Sub */}
          <motion.p
            variants={item}
            className="text-white/45 text-[clamp(0.9rem,2vw,1.15rem)] max-w-xl mx-auto leading-relaxed mb-10 font-light"
          >
            Track, discover, buy and sell rare manga, original art,
            comics and collectible books.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={item} className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <a
              href="#waitlist"
              className="group flex items-center justify-center gap-2 px-8 py-3.5 bg-[#C9A84C] hover:bg-[#E8C97A] text-[#080808] font-semibold text-sm tracking-wide rounded transition-all duration-200"
            >
              Join Waitlist
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#marketplace"
              className="flex items-center justify-center gap-2 px-8 py-3.5 border border-white/15 hover:border-[#C9A84C]/40 text-white/70 hover:text-white/90 text-sm tracking-wide rounded transition-all duration-200"
            >
              Explore Collections
            </a>
          </motion.div>

          {/* Floating stat pills */}
          <motion.div
            variants={item}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
          >
            {floatingStats.map(({ icon: Icon, label, sub }) => (
              <div
                key={label}
                className="flex items-center gap-3 px-5 py-3 bg-white/[0.04] border border-white/[0.07] hover:border-[#C9A84C]/25 rounded-full transition-colors duration-300"
              >
                <Icon size={14} className="text-[#C9A84C]/70" />
                <span className="text-sm font-semibold text-white/80">{label}</span>
                <span className="text-xs text-white/35">{sub}</span>
              </div>
            ))}
          </motion.div>

        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.2em] text-white/25 uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-8 bg-gradient-to-b from-[#C9A84C]/40 to-transparent"
        />
      </motion.div>
    </section>
  );
}
