'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { TrendingUp, BarChart2, ArrowUpRight, Clock } from 'lucide-react';

const recentItems = [
  { name: 'Dragon Ball Z Vol.1', type: 'Rare Manga', value: '£2,450', change: '+14.2%', up: true },
  { name: 'Akira Panel — Otomo', type: 'Original Art', value: '£18,750', change: '+8.7%', up: true },
  { name: 'Eva Production Cel', type: 'Anime Art', value: '£3,200', change: '-2.1%', up: false },
  { name: 'One Piece Vol.1 Signed', type: 'Signed Edition', value: '£4,750', change: '+21.5%', up: true },
];

const chartPoints = [
  { x: 0, y: 88 }, { x: 40, y: 82 }, { x: 80, y: 75 }, { x: 120, y: 70 },
  { x: 160, y: 73 }, { x: 200, y: 58 }, { x: 240, y: 50 }, { x: 280, y: 42 },
  { x: 320, y: 38 }, { x: 360, y: 28 }, { x: 400, y: 22 }, { x: 440, y: 14 },
];

function smoothPath(pts: { x: number; y: number }[]): string {
  if (pts.length < 2) return '';
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1];
    const curr = pts[i];
    const cx = (prev.x + curr.x) / 2;
    d += ` C ${cx} ${prev.y} ${cx} ${curr.y} ${curr.x} ${curr.y}`;
  }
  return d;
}

const linePath = smoothPath(chartPoints);
const areaPath =
  linePath +
  ` L ${chartPoints[chartPoints.length - 1].x} 100 L ${chartPoints[0].x} 100 Z`;

export default function CollectionTracker() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} id="tracker" className="relative py-28 px-6 overflow-hidden">
      {/* BG gradient */}
      <div className="absolute inset-0 bg-[#0a0a0a]" />
      <div className="absolute left-0 top-0 bottom-0 w-1/2 bg-[radial-gradient(ellipse_80%_80%_at_0%_50%,rgba(201,168,76,0.04),transparent)]" />

      <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* Left — copy */}
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="text-[11px] tracking-[0.3em] text-[#C9A84C]/70 uppercase mb-5">
            Collection Tracker
          </p>
          <h2
            className="text-[clamp(2rem,4.5vw,3.2rem)] font-light text-white/90 leading-tight mb-6"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            Your entire collection.
            <br />
            <span className="gold-text italic">One dashboard.</span>
          </h2>
          <p className="text-white/40 text-base leading-relaxed mb-8 max-w-md font-light">
            Track the market value of every item in your collection in real-time.
            Monitor growth, spot trends and know exactly when to buy or sell.
          </p>

          <ul className="space-y-4 mb-10">
            {[
              'Live market valuations updated daily',
              'Portfolio analytics and growth tracking',
              'Price alerts for your watchlist',
              'Sale history and provenance records',
            ].map((feat) => (
              <li key={feat} className="flex items-center gap-3 text-sm text-white/50">
                <span className="w-1 h-1 rounded-full bg-[#C9A84C]/60 flex-shrink-0" />
                {feat}
              </li>
            ))}
          </ul>

          <a
            href="#waitlist"
            className="group inline-flex items-center gap-2 text-sm text-[#C9A84C]/80 hover:text-[#C9A84C] transition-colors border-b border-[#C9A84C]/25 pb-0.5"
          >
            Start tracking your collection
            <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </motion.div>

        {/* Right — dashboard mockup */}
        <motion.div
          initial={{ opacity: 0, x: 32 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="relative"
        >
          {/* Outer glow */}
          <div className="absolute -inset-4 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(201,168,76,0.06),transparent)] rounded-2xl" />

          <div className="relative bg-[#0f0f0f] border border-white/[0.08] rounded-2xl overflow-hidden">
            {/* Dashboard header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.06]">
              <div className="flex items-center gap-2">
                <BarChart2 size={14} className="text-[#C9A84C]/70" />
                <span className="text-xs text-white/40 tracking-wide">Portfolio Overview</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-[#C9A84C]/60 animate-pulse" />
                <span className="text-[10px] text-white/30">Live</span>
              </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-px bg-white/[0.04] border-b border-white/[0.06]">
              {[
                { label: 'Portfolio Value', value: '£24,847', sub: '+12.4%', up: true },
                { label: 'Monthly Growth', value: '+£2,918', sub: 'vs last month', up: true },
                { label: 'Items Tracked', value: '23', sub: 'across 4 categories', up: null },
              ].map(({ label, value, sub, up }) => (
                <div key={label} className="bg-[#0f0f0f] p-4">
                  <p className="text-[10px] text-white/30 mb-1.5">{label}</p>
                  <p className="text-base font-semibold text-white/90">{value}</p>
                  <p className={`text-[10px] mt-1 ${up === true ? 'text-emerald-400/70' : up === false ? 'text-red-400/70' : 'text-white/25'}`}>
                    {sub}
                  </p>
                </div>
              ))}
            </div>

            {/* Chart */}
            <div className="p-5 border-b border-white/[0.06]">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] text-white/30">12 Month Performance</span>
                <div className="flex gap-2">
                  {['1M', '3M', '6M', '1Y'].map((t, i) => (
                    <button
                      key={t}
                      className={`text-[9px] px-2 py-0.5 rounded ${i === 3 ? 'bg-[#C9A84C]/15 text-[#C9A84C]/80' : 'text-white/20 hover:text-white/40'} transition-colors`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div className="relative">
                <svg viewBox="0 0 440 100" className="w-full h-24" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#C9A84C" stopOpacity="0.18" />
                      <stop offset="100%" stopColor="#C9A84C" stopOpacity="0.01" />
                    </linearGradient>
                    {/* Horizontal grid lines */}
                  </defs>
                  {/* Grid */}
                  {[25, 50, 75].map((y) => (
                    <line key={y} x1="0" y1={y} x2="440" y2={y} stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
                  ))}
                  {/* Area fill */}
                  <path d={areaPath} fill="url(#areaGrad)" />
                  {/* Line */}
                  <motion.path
                    d={linePath}
                    fill="none"
                    stroke="#C9A84C"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={inView ? { pathLength: 1, opacity: 1 } : {}}
                    transition={{ duration: 1.6, delay: 0.4, ease: 'easeInOut' }}
                  />
                  {/* Last point dot */}
                  <motion.circle
                    cx="440" cy="14" r="3"
                    fill="#C9A84C"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={inView ? { scale: 1, opacity: 1 } : {}}
                    transition={{ delay: 2, duration: 0.3 }}
                  />
                </svg>
              </div>
            </div>

            {/* Top items */}
            <div className="p-5">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp size={12} className="text-[#C9A84C]/50" />
                <span className="text-[10px] text-white/30 tracking-wide uppercase">Top Performers</span>
              </div>
              <div className="space-y-3">
                {recentItems.map((item) => (
                  <div key={item.name} className="flex items-center justify-between gap-3">
                    {/* Colour swatch */}
                    <div className="w-1 h-7 rounded-full bg-[#C9A84C]/20 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-white/70 truncate">{item.name}</p>
                      <p className="text-[10px] text-white/25">{item.type}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-medium text-white/80">{item.value}</p>
                      <p className={`text-[10px] ${item.up ? 'text-emerald-400/70' : 'text-red-400/60'}`}>
                        {item.change}
                      </p>
                    </div>
                    <Clock size={10} className="text-white/15 flex-shrink-0" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
