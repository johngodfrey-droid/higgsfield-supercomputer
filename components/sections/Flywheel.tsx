'use client'

import { motion } from 'framer-motion'
import { ArrowRight, RotateCcw } from 'lucide-react'

export function Flywheel() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(201,162,39,0.03)] to-transparent pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[rgba(201,162,39,0.04)] blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="flex items-center gap-3 mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="h-px w-8 bg-[#c9a227]" />
          <span className="text-[#c9a227] text-xs font-mono tracking-[0.2em] uppercase">09 · Strategic Architecture</span>
        </motion.div>

        <div className="gold-line mb-12" />

        <div className="text-center mb-16">
          <motion.h2
            className="font-display font-black text-5xl lg:text-6xl text-white mb-5"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            The Cross-Sell <span className="text-gradient-gold">Flywheel</span>
          </motion.h2>
          <motion.p
            className="text-[#6b6252] max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
          >
            The two service lines form a compounding flywheel — each division generates leads for the other,
            creating a client acquisition loop that requires no paid acquisition to sustain.
          </motion.p>
        </div>

        {/* Flywheel diagram */}
        <div className="grid lg:grid-cols-3 gap-6 items-center mb-16">
          {/* Growth box */}
          <motion.div
            className="gold-border rounded-2xl p-7 text-center relative overflow-hidden"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c9a227] to-transparent" />
            <div className="w-12 h-12 rounded-full bg-[#c9a227] flex items-center justify-center mx-auto mb-4">
              <span className="font-display font-black text-black text-xs">GaaS</span>
            </div>
            <h3 className="font-display font-bold text-white text-lg mb-3">Growth-as-a-Service</h3>
            <p className="text-[#6b6252] text-sm leading-relaxed">
              Brand clients on a Growth Engine retainer eventually want a{' '}
              <span className="text-[#b8b0a0]">brand film</span> — a cinematic hero piece requiring
              VFX-grade production quality: environment work, compositing, motion graphics.
            </p>
            <div className="mt-4 text-xs text-[#c9a227] font-mono">
              → becomes VFX client
            </div>
          </motion.div>

          {/* Center arrows */}
          <motion.div
            className="flex flex-col items-center justify-center gap-6 py-8"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Spin icon */}
            <div className="relative w-20 h-20">
              <motion.div
                className="absolute inset-0 rounded-full border border-[rgba(201,162,39,0.2)]"
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
              />
              <div className="absolute inset-3 rounded-full bg-[rgba(201,162,39,0.06)] flex items-center justify-center">
                <RotateCcw size={20} className="text-[#c9a227]" />
              </div>
            </div>

            {/* Top arrow — VFX to Growth */}
            <div className="flex items-center gap-2 text-xs text-[#6b6252] font-mono">
              <ArrowRight size={12} className="text-[#c9a227]" />
              <span>VFX → Growth</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#6b6252] font-mono flex-row-reverse">
              <ArrowRight size={12} className="text-[#c9a227] rotate-180" />
              <span>Growth → VFX</span>
            </div>

            {/* Pull quote */}
            <div className="hidden lg:block text-center">
              <p className="text-[10px] text-[rgba(201,162,39,0.5)] font-mono tracking-wider leading-relaxed">
                Every VFX client is a future<br />
                Growth client. Every Growth<br />
                client is a future VFX client.
              </p>
            </div>
          </motion.div>

          {/* VFX box */}
          <motion.div
            className="gold-border rounded-2xl p-7 text-center relative overflow-hidden"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c9a227] to-transparent" />
            <div className="w-12 h-12 rounded-full bg-[rgba(201,162,39,0.15)] border border-[rgba(201,162,39,0.3)] flex items-center justify-center mx-auto mb-4">
              <span className="font-display font-black text-[#c9a227] text-xs">VFX</span>
            </div>
            <h3 className="font-display font-bold text-white text-lg mb-3">AI VFX Studio</h3>
            <p className="text-[#6b6252] text-sm leading-relaxed">
              A Nollywood production that uses CJS for VFX on their film has an immediate need when the
              film releases:{' '}
              <span className="text-[#b8b0a0]">a marketing system</span> to drive audience and distribute
              the film across digital platforms.
            </p>
            <div className="mt-4 text-xs text-[#c9a227] font-mono">
              → becomes Growth client
            </div>
          </motion.div>
        </div>

        {/* Pull quote */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <div className="inline-block glass border border-[rgba(201,162,39,0.2)] rounded-2xl px-10 py-6 max-w-2xl">
            <p className="text-[#b8b0a0] text-lg italic leading-relaxed">
              &ldquo;CJS is the only operator in the Nigerian market that can serve both needs
              from a single, integrated creative technology infrastructure.&rdquo;
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
