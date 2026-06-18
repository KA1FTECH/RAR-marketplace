'use client';

import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion';
import { useRef, useEffect } from 'react';

const stats = [
  { label: 'Collectors', value: 12847, prefix: '', suffix: '', display: '12,847' },
  { label: 'Collections Tracked', value: 48293, prefix: '', suffix: '', display: '48,293' },
  { label: 'Listings', value: 3421, prefix: '', suffix: '', display: '3,421' },
  { label: 'Marketplace Volume', value: 8.4, prefix: '£', suffix: 'M', display: '£8.4M' },
];

function CountUp({ value, prefix = '', suffix = '', display }: {
  value: number; prefix?: string; suffix?: string; display: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const motionVal = useMotionValue(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(motionVal, value, {
      duration: 2.2,
      ease: 'easeOut',
      onUpdate(v) {
        if (!ref.current) return;
        if (suffix === 'M') {
          ref.current.textContent = `${prefix}${v.toFixed(1)}${suffix}`;
        } else {
          ref.current.textContent = `${prefix}${Math.round(v).toLocaleString()}${suffix}`;
        }
      },
    });
    return controls.stop;
  }, [inView, value, prefix, suffix, motionVal]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}0{suffix}
    </span>
  );
}

export default function Community() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="relative py-28 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[#080808]" />

      {/* Gold divider lines */}
      <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/15 to-transparent" />
      <div className="absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/15 to-transparent" />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-[11px] tracking-[0.3em] text-[#C9A84C]/70 uppercase mb-5">
            The Community
          </p>
          <h2
            className="text-[clamp(2rem,5vw,3.5rem)] font-light text-white/90 leading-tight"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            Where serious collectors
            <br />
            <span className="gold-text italic">come together.</span>
          </h2>
        </motion.div>

        {/* Stats grid */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.05] rounded-2xl overflow-hidden border border-white/[0.06]"
        >
          {stats.map(({ label, value, prefix, suffix, display }) => (
            <div
              key={label}
              className="relative group bg-[#0f0f0f] hover:bg-[#141414] transition-colors duration-300 px-8 py-10 flex flex-col items-center text-center"
            >
              {/* Hover accent */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-px bg-[#C9A84C]/0 group-hover:bg-[#C9A84C]/40 transition-colors duration-300" />

              <div
                className="text-[clamp(2.4rem,5vw,3.8rem)] font-light leading-none mb-3 gold-text"
                style={{ fontFamily: 'var(--font-cormorant)' }}
              >
                <CountUp value={value} prefix={prefix} suffix={suffix} display={display} />
              </div>
              <p className="text-sm text-white/35 font-light tracking-wide">{label}</p>
            </div>
          ))}
        </motion.div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-16 text-center"
        >
          <blockquote
            className="text-[clamp(1rem,2.5vw,1.5rem)] font-light italic text-white/30 max-w-2xl mx-auto leading-relaxed"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            "RAR is the only platform that understands what serious collectors actually need —
            not just a marketplace, but a place to live with the things we love."
          </blockquote>
          <p className="mt-4 text-sm text-white/20">— Beta user, manga collection valued at £140,000+</p>
        </motion.div>
      </div>
    </section>
  );
}
