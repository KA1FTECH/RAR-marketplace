'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ShieldCheck, Search, Users, Lock } from 'lucide-react';

const features = [
  {
    icon: ShieldCheck,
    title: 'Verified Sellers',
    desc: 'Every seller on RAR goes through a rigorous identity and track-record verification process before listing a single item.',
    stat: '100%',
    statLabel: 'Seller verified',
  },
  {
    icon: Search,
    title: 'Provenance Tracking',
    desc: 'Full chain-of-ownership records for every item. Know exactly where your piece has been and who owned it before.',
    stat: '48K+',
    statLabel: 'Items with provenance',
  },
  {
    icon: Users,
    title: 'Authentication Partners',
    desc: 'We partner with CGC, CBCS and specialist manga authentication houses to provide independent grading.',
    stat: '12',
    statLabel: 'Authentication partners',
  },
  {
    icon: Lock,
    title: 'Secure Transactions',
    desc: 'Escrow-protected payments and insured delivery as standard. Your funds are held safely until you confirm receipt.',
    stat: '£0',
    statLabel: 'Disputes unresolved',
  },
];

const containerV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const itemV = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' as const } },
};

export default function Trust() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="relative py-28 px-6 overflow-hidden">
      {/* Subtle dark band */}
      <div className="absolute inset-0 bg-[#0a0a0a]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_100%,rgba(201,168,76,0.03),transparent)]" />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-[11px] tracking-[0.3em] text-[#C9A84C]/70 uppercase mb-5">
            Trust &amp; Safety
          </p>
          <h2
            className="text-[clamp(2rem,5vw,3.5rem)] font-light text-white/90 leading-tight max-w-2xl mx-auto"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            Built for serious collectors.
            <br />
            <span className="gold-text italic">Trusted by institutions.</span>
          </h2>
        </motion.div>

        <motion.div
          variants={containerV}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {features.map(({ icon: Icon, title, desc, stat, statLabel }) => (
            <motion.div
              key={title}
              variants={itemV}
              className="group relative p-6 bg-[#0f0f0f] border border-white/[0.07] hover:border-[#C9A84C]/20 rounded-xl transition-all duration-300 flex flex-col"
            >
              {/* Top accent */}
              <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="w-10 h-10 rounded-lg bg-[#C9A84C]/8 border border-[#C9A84C]/15 flex items-center justify-center mb-5">
                <Icon size={18} className="text-[#C9A84C]/70" />
              </div>

              <h3 className="text-[0.95rem] font-semibold text-white/85 mb-3">{title}</h3>
              <p className="text-sm text-white/35 leading-relaxed mb-6 flex-1 font-light">{desc}</p>

              {/* Stat */}
              <div className="pt-5 border-t border-white/[0.06]">
                <span
                  className="text-2xl font-light gold-text-sm"
                  style={{ fontFamily: 'var(--font-cormorant)' }}
                >
                  {stat}
                </span>
                <p className="text-[10px] text-white/25 mt-0.5 uppercase tracking-wider">{statLabel}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
