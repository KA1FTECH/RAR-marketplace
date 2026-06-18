'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';

const categories = [
  {
    name: 'Rare Manga',
    desc: 'First prints, limited runs & signed volumes',
    count: '1,247 listings',
    glyph: '漫',
    gradient: 'from-rose-950/80 via-red-900/30 to-transparent',
    accent: '#E8622A',
  },
  {
    name: 'Original Manga Art',
    desc: 'Hand-drawn panels and character sketches',
    count: '328 listings',
    glyph: '筆',
    gradient: 'from-blue-950/80 via-indigo-900/30 to-transparent',
    accent: '#4A90D9',
  },
  {
    name: 'Comic Original Art',
    desc: 'Silver & golden age splash pages',
    count: '512 listings',
    glyph: 'Σ',
    gradient: 'from-yellow-950/80 via-amber-900/30 to-transparent',
    accent: '#C9A84C',
  },
  {
    name: 'Anime Production Art',
    desc: 'Cels, genga & production materials',
    count: '194 listings',
    glyph: '映',
    gradient: 'from-teal-950/80 via-cyan-900/30 to-transparent',
    accent: '#2AB8A0',
  },
  {
    name: 'Signed Editions',
    desc: 'Author & artist signatures with provenance',
    count: '619 listings',
    glyph: 'Ω',
    gradient: 'from-purple-950/80 via-violet-900/30 to-transparent',
    accent: '#9B6DD9',
  },
  {
    name: 'Rare Books',
    desc: 'First editions, incunabula & illuminated manuscripts',
    count: '283 listings',
    glyph: '書',
    gradient: 'from-emerald-950/80 via-green-900/30 to-transparent',
    accent: '#3AB877',
  },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' as const } },
};

export default function Categories() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="relative py-28 px-6 overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(201,168,76,0.03),transparent_70%)]" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <p className="text-[11px] tracking-[0.3em] text-[#C9A84C]/70 uppercase mb-4">
            Browse by Category
          </p>
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <h2
              className="text-[clamp(2rem,5vw,3.5rem)] font-light text-white/90 leading-tight"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              Every format.<br />
              <span className="gold-text italic">Every era.</span>
            </h2>
            <a
              href="#marketplace"
              className="text-sm text-white/40 hover:text-[#C9A84C] transition-colors flex items-center gap-1.5"
            >
              View all categories <ArrowUpRight size={14} />
            </a>
          </div>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {categories.map((cat) => (
            <motion.a
              key={cat.name}
              href="#marketplace"
              variants={cardVariants}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              className="group relative overflow-hidden rounded-xl border border-white/[0.07] hover:border-[#C9A84C]/25 bg-[#0f0f0f] transition-all duration-300 cursor-pointer"
            >
              {/* Card gradient fill */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${cat.gradient} opacity-40 group-hover:opacity-60 transition-opacity duration-300`}
              />

              {/* Glyph */}
              <div
                className="absolute top-4 right-5 text-5xl font-light opacity-[0.07] group-hover:opacity-[0.12] transition-opacity select-none"
                style={{ fontFamily: 'var(--font-cormorant)', color: cat.accent }}
              >
                {cat.glyph}
              </div>

              <div className="relative z-10 p-6">
                {/* Accent dot */}
                <div
                  className="w-1.5 h-1.5 rounded-full mb-5"
                  style={{ backgroundColor: cat.accent }}
                />

                <h3 className="text-[1.05rem] font-semibold text-white/90 mb-2 group-hover:text-white transition-colors">
                  {cat.name}
                </h3>
                <p className="text-sm text-white/35 leading-relaxed mb-6">{cat.desc}</p>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-white/25 tracking-wide">{cat.count}</span>
                  <ArrowUpRight
                    size={15}
                    className="text-white/20 group-hover:text-[#C9A84C]/70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
                  />
                </div>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
