'use client'

import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

const growthPackages = [
  {
    name: 'Brand Launch Sprint',
    price: 'NGN 800K',
    model: 'One-time',
    tag: null,
    scope: ['Research & competitive intelligence', 'Full brand system (colour, type, voice)', 'Initial content batch (15 cinematic videos)', 'Conversion-optimised website (PWA)', 'Coordinated launch execution'],
  },
  {
    name: 'Growth Engine',
    price: 'NGN 600K',
    model: 'Per Month',
    tag: 'Most Popular',
    scope: ['Ongoing content production (monthly batch)', 'Ad management across Meta, TikTok, Google', 'Weekly optimisation & performance reports', 'Command Center dashboard access', 'Compounding intelligence layer'],
  },
  {
    name: 'Market Dominance',
    price: 'NGN 1.5M',
    model: 'Per Month',
    tag: 'Full Pipeline',
    scope: ['Full 8-phase pipeline every cycle', 'Competitive intelligence (Foreplay MCP)', 'Multi-platform ad management + buying', 'Priority support & dedicated creative director', 'VFX-grade brand film included quarterly'],
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-15 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent via-[rgba(201,162,39,0.4)] to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="flex items-center gap-3 mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="h-px w-8 bg-[#c9a227]" />
          <span className="text-[#c9a227] text-xs font-mono tracking-[0.2em] uppercase">11 · Service Architecture & Pricing</span>
        </motion.div>

        <div className="gold-line mb-12" />

        {/* Growth Pricing */}
        <div className="mb-20">
          <motion.div
            className="mb-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display font-black text-4xl text-white mb-2">
              Growth Division — <span className="text-gradient-gold">Fixed Packages</span>
            </h2>
            <p className="text-[#6b6252] text-sm">Compound growth engine pricing. The longer you run it, the more valuable it becomes.</p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-5">
            {growthPackages.map((pkg, i) => (
              <motion.div
                key={pkg.name}
                className={`relative gold-border rounded-2xl p-7 overflow-hidden card-hover ${
                  pkg.tag === 'Most Popular' ? 'ring-1 ring-[rgba(201,162,39,0.4)]' : ''
                }`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                {pkg.tag && (
                  <div className="absolute top-5 right-5">
                    <span className="text-[10px] px-2.5 py-1 rounded-full bg-[#c9a227] text-black font-bold font-mono">
                      {pkg.tag}
                    </span>
                  </div>
                )}
                {pkg.name === 'Market Dominance' && (
                  <div className="absolute inset-0 bg-gradient-to-br from-[rgba(201,162,39,0.05)] to-transparent pointer-events-none" />
                )}

                <div className="relative z-10">
                  <p className="text-[#6b6252] text-xs font-mono uppercase tracking-wider mb-3">{pkg.model}</p>
                  <h3 className="font-display font-bold text-white text-xl mb-2">{pkg.name}</h3>
                  <div className="mb-6">
                    <span className="font-display font-black text-4xl text-gradient-gold counter-glow">{pkg.price}</span>
                    {pkg.model !== 'One-time' && <span className="text-[#6b6252] text-sm ml-1">/month</span>}
                  </div>

                  <div className="space-y-3 mb-7">
                    {pkg.scope.map(item => (
                      <div key={item} className="flex gap-2.5 text-sm">
                        <CheckCircle2 size={14} className="text-[#c9a227] mt-0.5 flex-shrink-0" />
                        <span className="text-[#b8b0a0]">{item}</span>
                      </div>
                    ))}
                  </div>

                  <motion.button
                    onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                    className={`btn-shine w-full py-3 rounded-xl text-sm font-bold transition-all duration-200 ${
                      pkg.tag === 'Most Popular'
                        ? 'bg-[#c9a227] text-black hover:bg-[#e4c060]'
                        : 'glass border border-[rgba(201,162,39,0.3)] text-[#c9a227] hover:border-[rgba(201,162,39,0.6)]'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    Get Started
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* À La Carte */}
          <motion.div
            className="mt-5 glass border border-[rgba(201,162,39,0.1)] rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-display font-bold text-white">À La Carte</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[rgba(201,162,39,0.1)] border border-[rgba(201,162,39,0.2)] text-[#c9a227] font-mono">Per deliverable</span>
              </div>
              <p className="text-[#6b6252] text-sm">Individual video batches, brand audits, ad creative packages, or website builds</p>
            </div>
            <div className="text-right flex-shrink-0">
              <div className="font-display font-black text-2xl text-[#c9a227]">NGN 150K–400K</div>
              <div className="text-[10px] text-[#6b6252] font-mono">per deliverable</div>
            </div>
          </motion.div>
        </div>

        {/* VFX Pricing */}
        <div>
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display font-black text-4xl text-white mb-2">
              VFX Division — <span className="text-gradient-gold">Quoted Per Brief</span>
            </h2>
            <p className="text-[#6b6252] text-sm max-w-2xl">
              VFX engagements are scoped and priced per production brief. No fixed packages —
              every film and music video has different requirements, schedules, and shot counts.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-5">
            {[
              {
                name: 'Music Video VFX Package',
                desc: 'End-to-end VFX for a single music video — environment work, compositing, motion graphics, colour pipeline.',
                detail: 'Typically 1–3 week turnaround',
              },
              {
                name: 'Feature Film VFX Supervision',
                desc: 'Ongoing engagement across a feature production — VFX supervision from pre-production through post, covering multiple sequences.',
                detail: 'Full production timeline',
              },
              {
                name: 'Spot VFX',
                desc: 'Individual shots or sequences for productions that need specific AI-native capabilities (environment extension, creature work) their in-house team cannot deliver.',
                detail: 'Per shot / per sequence',
              },
            ].map((vfx, i) => (
              <motion.div
                key={vfx.name}
                className="gold-border rounded-2xl p-6 card-hover"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="text-[10px] text-[#c9a227] font-mono uppercase tracking-wider mb-3">{vfx.detail}</div>
                <h4 className="font-display font-bold text-white text-base mb-3">{vfx.name}</h4>
                <p className="text-[#6b6252] text-sm leading-relaxed mb-4">{vfx.desc}</p>
                <button
                  onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-[#c9a227] text-xs font-mono hover:text-[#e4c060] transition-colors"
                >
                  Submit a brief →
                </button>
              </motion.div>
            ))}
          </div>

          <motion.p
            className="mt-6 text-center text-[#6b6252] text-sm"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            A standard brief response includes: shot breakdown, technique recommendation, timeline estimate, and project quote.
          </motion.p>
        </div>
      </div>
    </section>
  )
}
