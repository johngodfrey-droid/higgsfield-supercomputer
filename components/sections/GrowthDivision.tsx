'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

const phases = [
  { num: '01', title: 'Research', desc: 'Market intelligence: competitor ad libraries, audience psychographic mapping, category trend analysis. Output: a strategic brief that constrains all downstream creative decisions.' },
  { num: '02', title: 'Brand', desc: 'Visual identity system: colour palette, typography hierarchy, voice guidelines, strategic positioning. A scalable system that maintains consistency across 500+ content pieces.' },
  { num: '03', title: 'Content', desc: 'AI-powered cinematic video production. 15 videos per batch across the 3×5 matrix. Anamorphic framing, colour grading, and sound design to CJS standard.' },
  { num: '04', title: 'Website', desc: 'Conversion-optimised web deployment with full analytics instrumentation, tracking pixels, UTM architecture, event tracking, funnel analytics. Built as a PWA. A revenue engine, not a brochure.' },
  { num: '05', title: 'Launch', desc: 'Coordinated go-to-market: content published, ad campaigns activated, email sequences triggered, social distribution scheduled — simultaneously. One orchestrated push.' },
  { num: '06', title: 'Ads', desc: 'Performance creative tested across Meta, TikTok, and Google. Systematic A/B and multivariate testing. Every naira tracked to conversion-level attribution.' },
  { num: '07', title: 'Optimise', desc: 'Weekly data-driven iteration. Underperforming creative killed, winning creative scaled, new variants produced from performance data. Budget reallocated in real time.' },
  { num: '08', title: 'Compound', desc: 'Winners are templatised for the next production cycle. Data sharpens audience targeting. Cost-per-acquisition trends downward. Every cycle is cheaper and more effective than the last.' },
]

const formats = [
  { format: 'UGC-Style', desc: 'Authentic creator-led content with direct-to-camera delivery', platform: 'TikTok, Instagram Reels' },
  { format: 'Product Showcase', desc: 'Cinematic hero shots with motion and sound design', platform: 'Instagram, Meta Ads' },
  { format: 'Testimonial', desc: 'Social proof narratives — customer transformation stories', platform: 'Meta Ads, YouTube' },
  { format: 'Educational', desc: 'Value-first content positioning the brand as category authority', platform: 'YouTube, LinkedIn' },
  { format: 'Brand Film', desc: 'Cinematic story-driven flagship creative', platform: 'All platforms' },
]

export function GrowthDivision() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] })
  const lineH = useTransform(scrollYProgress, [0.1, 0.9], ['0%', '100%'])

  return (
    <section id="growth" ref={sectionRef} className="py-32 relative overflow-hidden">
      <div className="absolute right-0 top-1/4 w-[400px] h-[600px] bg-[rgba(201,162,39,0.03)] blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 bg-grid opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Label */}
        <motion.div
          className="flex items-center gap-3 mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="h-px w-8 bg-[#c9a227]" />
          <span className="text-[#c9a227] text-xs font-mono tracking-[0.2em] uppercase">04 · Service Line One</span>
        </motion.div>

        <div className="gold-line mb-10" />

        <div className="grid lg:grid-cols-2 gap-16 items-start mb-20">
          <div>
            <motion.h2
              className="font-display font-black text-5xl lg:text-6xl text-white leading-tight mb-5"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              Growth-as-a-<span className="text-gradient-gold">Service</span>
            </motion.h2>
            <motion.p
              className="text-[#6b6252] leading-relaxed mb-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
            >
              The Growth division designs, builds, and operates AI-powered content production and
              growth marketing systems for African consumer brands — primarily in beauty, fashion,
              lifestyle, food/beverage, and fintech.
            </motion.p>
            <motion.p
              className="text-[#6b6252] leading-relaxed text-sm italic border-l border-[rgba(201,162,39,0.3)] pl-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              The fundamental difference from a traditional agency: CJS sells a{' '}
              <span className="text-[#b8b0a0] not-italic font-semibold">compound growth engine</span>,
              not campaign deliverables. Every cycle generates data that sharpens the next cycle.
              Cost-per-acquisition trends downward over time.
            </motion.p>
          </div>

          <div>
            <p className="text-[#c9a227] text-xs font-mono tracking-[0.15em] uppercase mb-5">What Clients Buy</p>
            <div className="space-y-3">
              {[
                'An always-on content production machine generating 15 cinematic videos per batch',
                'Systematic paid media testing across Meta, TikTok, and Google',
                'A brand system that maintains consistency from the 5th piece to the 500th',
                'A live Command Center dashboard showing every deliverable, metric, and decision',
                'A compounding intelligence layer that makes every subsequent cycle more efficient',
              ].map((item, i) => (
                <motion.div
                  key={i}
                  className="flex gap-3 items-start"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-[#c9a227] mt-2 flex-shrink-0" />
                  <p className="text-[#b8b0a0] text-sm leading-relaxed">{item}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* 8-Phase Pipeline */}
        <div className="mb-20">
          <motion.div
            className="flex items-center gap-3 mb-10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="h-px w-8 bg-[#c9a227]" />
            <span className="text-[#c9a227] text-xs font-mono tracking-[0.2em] uppercase">05 · The 8-Phase Growth Engine</span>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="hidden lg:block absolute left-[27px] top-8 bottom-8 w-px bg-[rgba(201,162,39,0.1)]">
              <motion.div
                className="w-full bg-gradient-to-b from-[#c9a227] to-[rgba(201,162,39,0.3)]"
                style={{ height: lineH }}
              />
            </div>

            <div className="space-y-4">
              {phases.map((phase, i) => (
                <motion.div
                  key={phase.num}
                  className="flex gap-6 items-start"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                >
                  {/* Phase number circle */}
                  <div className="hidden lg:flex w-14 h-14 rounded-full bg-[#0d0a06] border border-[rgba(201,162,39,0.3)] items-center justify-center flex-shrink-0 z-10">
                    <span className="font-mono text-xs text-[#c9a227] font-bold">{phase.num}</span>
                  </div>

                  {/* Content */}
                  <div className="flex-1 gold-border p-5 rounded-xl group card-hover">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="lg:hidden font-mono text-xs text-[#c9a227] font-bold">{phase.num}</span>
                      <h4 className="font-display font-bold text-white">{phase.title}</h4>
                      {phase.num === '08' && (
                        <span className="ml-auto text-[10px] px-2 py-0.5 rounded-full bg-[rgba(201,162,39,0.1)] border border-[rgba(201,162,39,0.2)] text-[#c9a227] font-mono">
                          ↩ feeds Phase 01
                        </span>
                      )}
                    </div>
                    <p className="text-[#6b6252] text-sm leading-relaxed">{phase.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* 3×5 Matrix */}
        <div>
          <motion.div
            className="flex items-center gap-3 mb-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="h-px w-8 bg-[#c9a227]" />
            <span className="text-[#c9a227] text-xs font-mono tracking-[0.2em] uppercase">06 · The 3×5 Content Production Matrix</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="gold-border rounded-2xl overflow-hidden"
          >
            {/* 3 Strategic Angles */}
            <div className="p-6 border-b border-[rgba(201,162,39,0.15)]">
              <p className="text-[#c9a227] text-xs font-mono tracking-[0.15em] uppercase mb-4">3 Strategic Angles</p>
              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  { name: 'Pain', desc: 'Names the audience\'s frustration. Highest-performing for cold audiences.', badge: 'Cold Traffic' },
                  { name: 'Desire', desc: 'Visualises the aspirational outcome. Most effective for warm audiences and retargeting.', badge: 'Warm Traffic' },
                  { name: 'Contrarian', desc: 'Challenges category assumptions. Designed for maximum shareability.', badge: 'Viral / Engagement' },
                ].map(a => (
                  <div key={a.name} className="glass-light rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-display font-bold text-white text-sm">{a.name}</span>
                      <span className="text-[10px] text-[#6b6252] font-mono">{a.badge}</span>
                    </div>
                    <p className="text-[#6b6252] text-xs leading-relaxed">{a.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 5 Formats table */}
            <div>
              <div className="px-6 py-3 border-b border-[rgba(201,162,39,0.15)]">
                <p className="text-[#c9a227] text-xs font-mono tracking-[0.15em] uppercase">5 Content Formats = 15 Videos Per Batch</p>
              </div>
              <table className="cjs-table">
                <thead>
                  <tr>
                    <th>Format</th>
                    <th>Description</th>
                    <th>Primary Platform</th>
                  </tr>
                </thead>
                <tbody>
                  {formats.map(f => (
                    <tr key={f.format}>
                      <td>{f.format}</td>
                      <td>{f.desc}</td>
                      <td><span className="font-mono text-[#6b6252] text-xs">{f.platform}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
