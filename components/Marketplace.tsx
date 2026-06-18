'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowUpRight, BadgeCheck, TrendingUp, ArrowRight } from 'lucide-react';

const listings = [
  {
    id: 1,
    title: 'Dragon Ball Z Vol.1 — Shōnen Jump 1st Print',
    category: 'Rare Manga',
    badge: 'Authenticated',
    estValue: '£2,450',
    lastSale: '£2,100',
    changeLabel: '+16.7%',
    up: true,
    grad: ['#1a0520', '#2d0a3a', '#3d0a1a'],
    glyph: '悟',
    accent: '#E8622A',
  },
  {
    id: 2,
    title: 'Akira Original Panel Art — Katsuhiro Otomo',
    category: 'Original Manga Art',
    badge: 'Museum Quality',
    estValue: '£18,750',
    lastSale: '£17,200',
    changeLabel: '+9.0%',
    up: true,
    grad: ['#050f2a', '#0a1a40', '#101a5a'],
    glyph: '鉄',
    accent: '#4A90D9',
  },
  {
    id: 3,
    title: 'Evangelion Production Cel — Gainax Studio',
    category: 'Anime Production Art',
    badge: 'Verified',
    estValue: '£3,200',
    lastSale: '£2,950',
    changeLabel: '+8.5%',
    up: true,
    grad: ['#001a14', '#002a1e', '#001428'],
    glyph: '使',
    accent: '#2AB8A0',
  },
  {
    id: 4,
    title: 'Amazing Fantasy #15 — CGC 9.0',
    category: 'Comic Original Art',
    badge: 'CGC Graded',
    estValue: '£45,000',
    lastSale: '£41,500',
    changeLabel: '+8.4%',
    up: true,
    grad: ['#1a0a00', '#2a1400', '#3a0800'],
    glyph: 'Σ',
    accent: '#C9A84C',
  },
  {
    id: 5,
    title: 'Nausicaä Vol.1 — Studio Ghibli 1st Edition',
    category: 'Rare Manga',
    badge: 'First Edition',
    estValue: '£1,850',
    lastSale: '£1,600',
    changeLabel: '+15.6%',
    up: true,
    grad: ['#0a0a1e', '#121230', '#0a1a28'],
    glyph: '風',
    accent: '#8870E0',
  },
  {
    id: 6,
    title: 'One Piece Vol.1 — Signed by Eiichiro Oda',
    category: 'Signed Edition',
    badge: 'Artist Signed',
    estValue: '£4,750',
    lastSale: '£4,200',
    changeLabel: '+13.1%',
    up: true,
    grad: ['#1a1000', '#2a1a00', '#3a1000'],
    glyph: '海',
    accent: '#C9A84C',
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
};

const card = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
};

export default function Marketplace() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} id="marketplace" className="relative py-28 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[#080808]" />
      <div className="absolute inset-0 dot-grid opacity-30" />

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <p className="text-[11px] tracking-[0.3em] text-[#C9A84C]/70 uppercase mb-4">
            Featured Listings
          </p>
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <h2
              className="text-[clamp(2rem,5vw,3.5rem)] font-light text-white/90 leading-tight"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              Curated by experts.
              <br />
              <span className="gold-text italic">Authenticated always.</span>
            </h2>
            <a href="#" className="text-sm text-white/35 hover:text-[#C9A84C] transition-colors flex items-center gap-1.5">
              Browse all <ArrowRight size={14} />
            </a>
          </div>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {listings.map((item) => (
            <motion.div
              key={item.id}
              variants={card}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="group relative bg-[#0f0f0f] border border-white/[0.07] hover:border-[#C9A84C]/20 rounded-xl overflow-hidden transition-all duration-300"
            >
              {/* Image area */}
              <div
                className="relative h-52 overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, ${item.grad[0]}, ${item.grad[1]}, ${item.grad[2]})`,
                }}
              >
                {/* Decorative circles */}
                <div
                  className="absolute -top-8 -right-8 w-32 h-32 rounded-full opacity-20"
                  style={{ background: `radial-gradient(circle, ${item.accent}, transparent)` }}
                />
                <div
                  className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full opacity-10"
                  style={{ background: `radial-gradient(circle, ${item.accent}, transparent)` }}
                />

                {/* Glyph */}
                <div
                  className="absolute inset-0 flex items-center justify-center select-none pointer-events-none"
                  style={{ fontFamily: 'var(--font-cormorant)' }}
                >
                  <span
                    className="text-[6rem] font-light opacity-[0.08] group-hover:opacity-[0.14] transition-opacity duration-500"
                    style={{ color: item.accent }}
                  >
                    {item.glyph}
                  </span>
                </div>

                {/* Horizontal scan lines */}
                <div className="absolute inset-0 opacity-[0.03]"
                  style={{
                    backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,255,255,0.5) 3px, rgba(255,255,255,0.5) 4px)',
                  }}
                />

                {/* Badge */}
                <div className="absolute top-3 left-3">
                  <span className="flex items-center gap-1.5 text-[10px] font-medium px-2.5 py-1 bg-black/60 backdrop-blur-sm border border-white/10 rounded-full text-white/60">
                    <BadgeCheck size={9} className="text-[#C9A84C]/80" />
                    {item.badge}
                  </span>
                </div>

                {/* Category */}
                <div className="absolute bottom-3 right-3">
                  <span className="text-[9px] tracking-wide text-white/30 uppercase">{item.category}</span>
                </div>
              </div>

              {/* Card body */}
              <div className="p-5">
                <h3 className="text-sm font-medium text-white/85 leading-snug mb-4 line-clamp-2 group-hover:text-white transition-colors">
                  {item.title}
                </h3>

                <div className="flex items-end justify-between mb-5">
                  <div>
                    <p className="text-[10px] text-white/25 mb-1">Est. Value</p>
                    <p
                      className="text-xl font-light"
                      style={{ fontFamily: 'var(--font-cormorant)', color: '#E8C97A' }}
                    >
                      {item.estValue}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-white/25 mb-1">Last Sale</p>
                    <p className="text-sm text-white/50">{item.lastSale}</p>
                    <div className="flex items-center justify-end gap-1 mt-0.5">
                      <TrendingUp size={9} className="text-emerald-400/70" />
                      <span className="text-[10px] text-emerald-400/70">{item.changeLabel}</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 py-2.5 bg-[#C9A84C] hover:bg-[#E8C97A] text-[#080808] text-xs font-semibold tracking-wide rounded transition-colors duration-200">
                    Buy Now
                  </button>
                  <button className="px-3 py-2.5 border border-white/10 hover:border-[#C9A84C]/30 rounded transition-colors duration-200 text-white/30 hover:text-[#C9A84C]/60">
                    <ArrowUpRight size={13} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Load more */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="mt-10 text-center"
        >
          <button className="px-8 py-3 border border-white/10 hover:border-[#C9A84C]/30 text-sm text-white/40 hover:text-white/70 rounded transition-all duration-200">
            Load more listings
          </button>
        </motion.div>
      </div>
    </section>
  );
}
