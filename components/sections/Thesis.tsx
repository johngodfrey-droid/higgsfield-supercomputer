'use client'

import { motion } from 'framer-motion'
import { TrendingDown, Film } from 'lucide-react'

export function Thesis() {
  return (
    <section id="thesis" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section label */}
        <motion.div
          className="flex items-center gap-3 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="h-px w-8 bg-[#c9a227]" />
          <span className="text-[#c9a227] text-xs font-mono tracking-[0.2em] uppercase">02 · The Core Thesis</span>
        </motion.div>

        <div className="gold-line mb-16" />

        <motion.h2
          className="font-display font-black text-5xl lg:text-6xl text-white mb-6 leading-tight"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          Why CJS Exists
        </motion.h2>

        <motion.p
          className="text-[#6b6252] text-lg max-w-2xl mb-20 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          Two parallel market failures exist side by side in the African creative industry.
          CJS was built to solve both simultaneously.
        </motion.p>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Market Failure One */}
          <motion.div
            className="gold-border p-8 rounded-2xl relative overflow-hidden group card-hover"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-[#c9a227] via-[#e4c060] to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-br from-[rgba(201,162,39,0.05)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-[rgba(201,162,39,0.1)] border border-[rgba(201,162,39,0.2)] flex items-center justify-center">
                  <TrendingDown size={18} className="text-[#c9a227]" />
                </div>
                <span className="text-[#c9a227] text-xs font-mono tracking-widest uppercase">Market Failure 01</span>
              </div>

              <h3 className="font-display font-bold text-white text-2xl mb-4">The Brand Growth Gap</h3>

              <p className="text-[#6b6252] text-sm leading-relaxed mb-6">
                African consumer brands at the NGN 5M–50M annual revenue tier have reached the point
                where organic growth stalls without systematic content production and paid media. But they
                cannot afford the production budgets, agency retainers, and media buying expertise
                that international brands deploy.
              </p>

              <div className="space-y-3">
                {[
                  { bold: 'Production cost barrier.', rest: 'A single professional brand video shoot in Lagos costs NGN 500K–2M. A growth system requires 15–30 content pieces per month.' },
                  { bold: 'Fragmented execution.', rest: 'Separate freelancers for video, design, social, ads, and web operate in isolation with no system connecting research to distribution.' },
                  { bold: 'No compounding mechanism.', rest: 'Without a feedback loop between ad performance and content production, every cycle starts from zero.' },
                ].map(item => (
                  <div key={item.bold} className="flex gap-3 text-sm">
                    <div className="w-1 h-1 rounded-full bg-[#c9a227] mt-2 flex-shrink-0" />
                    <p className="text-[#6b6252]">
                      <span className="text-[#b8b0a0] font-semibold">{item.bold}</span>{' '}{item.rest}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Market Failure Two */}
          <motion.div
            className="gold-border p-8 rounded-2xl relative overflow-hidden group card-hover"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-[#c9a227] via-[#e4c060] to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-br from-[rgba(201,162,39,0.05)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-[rgba(201,162,39,0.1)] border border-[rgba(201,162,39,0.2)] flex items-center justify-center">
                  <Film size={18} className="text-[#c9a227]" />
                </div>
                <span className="text-[#c9a227] text-xs font-mono tracking-widest uppercase">Market Failure 02</span>
              </div>

              <h3 className="font-display font-bold text-white text-2xl mb-4">The VFX Access Gap</h3>

              <p className="text-[#6b6252] text-sm leading-relaxed mb-6">
                Nigerian and African film productions face a binary choice for visual effects: pay for slow,
                expensive, and inconsistent output from local VFX houses, or attempt to access international
                studios whose pricing is built for Hollywood budgets. There is no credible middle option.
              </p>

              <div className="space-y-3">
                {[
                  { bold: 'Nollywood VFX houses', rest: 'are constrained by legacy workflows, limited AI adoption, and inconsistent quality control. Turnaround is slow; revision cycles are expensive.' },
                  { bold: 'International VFX studios', rest: 'are inaccessible — budgets, time zones, currency risk, and cultural unfamiliarity with African storytelling make them a non-option.' },
                  { bold: 'AI-native VFX', rest: 'changes the equation. Tools like Higgsfield enable environment extensions, creature work, and full CG shots at a fraction of the compute cost.' },
                ].map(item => (
                  <div key={item.bold} className="flex gap-3 text-sm">
                    <div className="w-1 h-1 rounded-full bg-[#c9a227] mt-2 flex-shrink-0" />
                    <p className="text-[#6b6252]">
                      <span className="text-[#b8b0a0] font-semibold">{item.bold}</span>{' '}{item.rest}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Three Pillars */}
        <div className="mt-20">
          <motion.div
            className="flex items-center gap-3 mb-10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="h-px w-8 bg-[#c9a227]" />
            <span className="text-[#c9a227] text-xs font-mono tracking-[0.2em] uppercase">03 · What Makes CJS Work</span>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-5">
            {[
              {
                num: '01',
                title: 'Systems Thinking Over Creative Services',
                desc: 'CJS does not sell individual deliverables. It sells the machine that produces them. The intellectual property is the system, not the output.',
              },
              {
                num: '02',
                title: 'AI as Cost Arbitrage',
                desc: 'Higgsfield + Claude + n8n is infrastructure, not marketing. It enables price points and turnaround speeds structurally impossible for competitors using traditional workflows.',
              },
              {
                num: '03',
                title: "The Filmmaker's Eye as Quality Gate",
                desc: 'AI production without creative direction produces generic output. CJS applies IMAX anamorphic framing (2.39:1), 24fps cadence, and intentional colour grading as a quality gate to every output.',
              },
            ].map((p, i) => (
              <motion.div
                key={p.num}
                className="glass border border-[rgba(201,162,39,0.1)] hover:border-[rgba(201,162,39,0.3)] rounded-2xl p-6 transition-all duration-300 card-hover group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <div className="font-mono text-5xl font-black text-[rgba(201,162,39,0.15)] group-hover:text-[rgba(201,162,39,0.25)] transition-colors mb-5 leading-none">
                  {p.num}
                </div>
                <h4 className="font-display font-bold text-white text-base mb-3">{p.title}</h4>
                <p className="text-[#6b6252] text-sm leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
