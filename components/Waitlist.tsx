'use client';

import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, Sparkles } from 'lucide-react';

export default function Waitlist() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section ref={ref} id="waitlist" className="relative py-32 px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0a0a0a]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_70%_at_50%_50%,rgba(201,168,76,0.05),transparent_70%)]" />
      <div className="absolute inset-0 dot-grid opacity-40" />

      {/* Decorative ring */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-[#C9A84C]/[0.04] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full border border-[#C9A84C]/[0.025] pointer-events-none" />

      <div className="relative max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#C9A84C]/8 border border-[#C9A84C]/20 mb-8">
            <Sparkles size={22} className="text-[#C9A84C]/80" />
          </div>

          <p className="text-[11px] tracking-[0.3em] text-[#C9A84C]/70 uppercase mb-5">
            Early Access
          </p>

          <h2
            className="text-[clamp(2.2rem,6vw,4rem)] font-light text-white/90 leading-tight mb-5"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            Be first to the
            <br />
            <span className="gold-text italic">rarest finds.</span>
          </h2>

          <p className="text-white/40 text-base leading-relaxed mb-10 font-light max-w-md mx-auto">
            Join the waitlist for early access to RAR. Get notified when we launch,
            and receive an exclusive first-collector badge and fee waiver.
          </p>

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col items-center gap-4"
              >
                <div className="w-14 h-14 rounded-full bg-emerald-400/10 border border-emerald-400/25 flex items-center justify-center">
                  <Check size={22} className="text-emerald-400" />
                </div>
                <p className="text-lg font-light text-white/80" style={{ fontFamily: 'var(--font-cormorant)' }}>
                  You&apos;re on the list.
                </p>
                <p className="text-sm text-white/35">
                  We&apos;ll be in touch at{' '}
                  <span className="text-[#C9A84C]/70">{email}</span>
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <div className="flex-1">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setError(''); }}
                    placeholder="your@email.com"
                    className="w-full px-5 py-3.5 bg-white/[0.04] border border-white/10 focus:border-[#C9A84C]/40 rounded text-white/80 placeholder-white/20 text-sm outline-none transition-colors duration-200"
                  />
                  {error && (
                    <p className="text-xs text-red-400/70 mt-2 text-left">{error}</p>
                  )}
                </div>
                <button
                  type="submit"
                  className="group flex items-center justify-center gap-2 px-7 py-3.5 bg-[#C9A84C] hover:bg-[#E8C97A] text-[#080808] font-semibold text-sm tracking-wide rounded transition-colors duration-200 whitespace-nowrap"
                >
                  Join Waitlist
                  <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                </button>
              </motion.form>
            )}
          </AnimatePresence>

          {/* Trust micro-copy */}
          {!submitted && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.5 }}
              className="mt-5 text-[11px] text-white/20"
            >
              No spam. Unsubscribe at any time.{' '}
              <span className="text-white/15">·</span>{' '}
              Already {(2847).toLocaleString()} collectors waiting.
            </motion.p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
