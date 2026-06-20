'use client'

import { motion } from 'framer-motion'

export function Footer() {
  return (
    <footer className="relative pt-20 pb-8 border-t border-[rgba(201,162,39,0.1)] overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(201,162,39,0.3)] to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-[rgba(201,162,39,0.03)] blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* CTA Banner */}
        <motion.div
          className="gold-border rounded-2xl p-10 lg:p-14 text-center mb-16 relative overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c9a227] to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-br from-[rgba(201,162,39,0.05)] to-transparent pointer-events-none" />
          <div className="absolute inset-0 bg-grid opacity-15 pointer-events-none" />

          <div className="relative z-10">
            <p className="text-[#c9a227] text-xs font-mono tracking-[0.2em] uppercase mb-4">The system compounds. So should you.</p>
            <h2 className="font-display font-black text-4xl lg:text-5xl text-white mb-4 leading-tight">
              Ready to install the{' '}
              <span className="text-gradient-gold">growth engine?</span>
            </h2>
            <p className="text-[#6b6252] mb-8 max-w-lg mx-auto text-sm leading-relaxed">
              Taking on select new clients across both divisions. Brief us on your brand or production
              and we&apos;ll respond within 24 hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-shine inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#c9a227] text-black font-bold shadow-xl shadow-[rgba(201,162,39,0.25)] hover:bg-[#e4c060] transition-colors"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                Brief the Growth Division
              </motion.button>
              <motion.button
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl glass border border-[rgba(201,162,39,0.3)] text-[#c9a227] font-bold hover:border-[rgba(201,162,39,0.6)] transition-all"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                Brief the VFX Studio
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Footer grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#c9a227] to-[#8a6c12] flex items-center justify-center">
                <span className="text-black font-display font-black text-sm">CJS</span>
              </div>
              <div>
                <p className="font-display font-bold text-white text-sm">CJS Studio Technologies</p>
                <p className="text-[10px] text-[#c9a227] font-mono tracking-widest">Lagos, Nigeria · 2026</p>
              </div>
            </div>
            <p className="text-[#3a3228] text-xs leading-relaxed max-w-xs">
              Africa&apos;s only AI-native studio operating both a compound growth engine and a full-spectrum VFX studio under one roof.
            </p>
          </div>

          {/* Growth */}
          <div>
            <h4 className="font-display font-bold text-white text-xs mb-4 tracking-wider uppercase">Growth Division</h4>
            <ul className="space-y-2.5">
              {['Brand Launch Sprint', 'Growth Engine', 'Market Dominance', 'À La Carte', '8-Phase Pipeline', '3×5 Framework'].map(l => (
                <li key={l}>
                  <span className="text-[#3a3228] hover:text-[#6b6252] text-xs transition-colors cursor-default">{l}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* VFX */}
          <div>
            <h4 className="font-display font-bold text-white text-xs mb-4 tracking-wider uppercase">AI VFX Studio</h4>
            <ul className="space-y-2.5">
              {['Environment Extension', 'Creature & Character', 'Compositing', 'Motion Graphics', 'Full CG Shots', 'Music Video VFX'].map(l => (
                <li key={l}>
                  <span className="text-[#3a3228] hover:text-[#6b6252] text-xs transition-colors cursor-default">{l}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technology */}
          <div>
            <h4 className="font-display font-bold text-white text-xs mb-4 tracking-wider uppercase">Technology</h4>
            <ul className="space-y-2.5">
              {['Higgsfield', 'Claude (Anthropic)', 'n8n Orchestration', 'Foreplay MCP', 'Command Center PWA', 'Seedance Director'].map(l => (
                <li key={l}>
                  <span className="text-[#3a3228] hover:text-[#6b6252] text-xs font-mono transition-colors cursor-default">{l}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="gold-line mb-6" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#3a3228] text-xs font-mono">
            © 2026 CJS Studio Technologies. Lagos, Nigeria. Confidential.
          </p>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c9a227] pulse-dot" />
            <a href="mailto:hello@cjsstudio.tech" className="text-[#3a3228] hover:text-[#c9a227] text-xs font-mono transition-colors">
              hello@cjsstudio.tech
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
