'use client'

import { motion } from 'framer-motion'

const diffs = [
  {
    num: '01',
    title: 'The Only Documented Dual-Division Creative Technology System',
    desc: 'CJS is the only operator in Nigeria running a documented 8-phase growth pipeline and a full-spectrum AI VFX studio under one roof. Both are built on transparent, repeatable system architecture — not vague "process" language.',
  },
  {
    num: '02',
    title: 'AI-Native Production at Cinematic Quality',
    desc: 'Not an agency that adopted AI as a feature — built from the ground up on AI infrastructure. The cinematic quality standard (IMAX anamorphic, colour grading, sound design) applied to both brand content and VFX separates CJS output from generic AI-generated material.',
  },
  {
    num: '03',
    title: 'Compound Growth Model (Not Campaign Model)',
    desc: 'The Growth division operates on compound logic: produce → deploy → measure → learn → produce better. Each cycle is measurably more efficient than the last. Traditional agencies start every campaign from zero.',
  },
  {
    num: '04',
    title: 'VFX Accessibility for African Productions',
    desc: 'For the first time, Nollywood and Afrobeats productions have access to international-standard VFX at African production budgets and turnaround speeds. CJS makes sequences possible that were previously cut from scripts for budget reasons.',
  },
  {
    num: '05',
    title: 'West African Cultural Fluency',
    desc: 'Built from Lagos with deep roots in West African culture, aesthetics, and consumer psychology. Content is produced with cultural fluency that international agencies and AI tools cannot replicate — including Nigerian Gen Z register, Pidgin stylistic variation, and culturally specific visual references.',
  },
  {
    num: '06',
    title: 'Community-Led Knowledge Authority',
    desc: 'CJS contributes to the Nigerian AI creative community through educational content, webinars, and digital products — positioning the company as a knowledge leader. The value ladder: free community content → digital products (NGN 1K–5K) → premium cohort programmes (NGN 50K).',
  },
]

const prospects = [
  'DANG Lifestyle', 'ORIKI Group', 'Nuban Beauty', '1403 Luxury',
  'Arami Essentials', 'Kilimanjaro Restaurant', 'Chicken Republic',
  'PiggyVest', 'Ashluxe', 'Orange Culture', 'Aso Ebi Bella', 'Andrea Iyamah',
]

export function Differentiators() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section label */}
        <motion.div
          className="flex items-center gap-3 mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="h-px w-8 bg-[#c9a227]" />
          <span className="text-[#c9a227] text-xs font-mono tracking-[0.2em] uppercase">15 · Authority Positioning</span>
        </motion.div>

        <div className="gold-line mb-12" />

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div>
            <motion.h2
              className="font-display font-black text-5xl lg:text-6xl text-white leading-tight mb-5"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              Six <span className="text-gradient-gold">Differentiators</span>
            </motion.h2>
            <motion.p
              className="text-[#6b6252] leading-relaxed"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
            >
              Authority is demonstrated, not claimed. CJS establishes authority through six concrete
              differentiators that no competitor in the Nigerian market currently combines.
            </motion.p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
          {diffs.map((d, i) => (
            <motion.div
              key={d.num}
              className="glass border border-[rgba(201,162,39,0.1)] hover:border-[rgba(201,162,39,0.3)] rounded-2xl p-6 transition-all duration-300 card-hover group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
            >
              <div className="font-mono text-5xl font-black text-[rgba(201,162,39,0.12)] group-hover:text-[rgba(201,162,39,0.22)] transition-colors mb-4 leading-none">
                {d.num}
              </div>
              <h4 className="font-display font-bold text-white text-sm mb-3 leading-snug">{d.title}</h4>
              <p className="text-[#6b6252] text-xs leading-relaxed">{d.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Active Prospect Pipeline */}
        <div>
          <motion.div
            className="flex items-center gap-3 mb-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="h-px w-8 bg-[#c9a227]" />
            <span className="text-[#c9a227] text-xs font-mono tracking-[0.2em] uppercase">14 · Active Prospect Pipeline — Growth Division</span>
          </motion.div>

          <motion.div
            className="glass border border-[rgba(201,162,39,0.1)] rounded-2xl p-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-[#6b6252] text-sm mb-5">
              Nigerian and African consumer brands in beauty, fashion, lifestyle, food/beverage, and fintech
              at the revenue tier where organic growth has stalled. Target: annual revenue NGN 5M–50M.
            </p>
            <div className="overflow-hidden">
              <motion.div
                className="flex gap-3 w-max"
                animate={{ x: ['0%', '-50%'] }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              >
                {[...prospects, ...prospects].map((p, i) => (
                  <div
                    key={`${p}-${i}`}
                    className="px-4 py-2 rounded-full bg-[rgba(201,162,39,0.06)] border border-[rgba(201,162,39,0.15)] text-[#b8b0a0] text-xs font-medium whitespace-nowrap flex-shrink-0"
                  >
                    {p}
                  </div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
