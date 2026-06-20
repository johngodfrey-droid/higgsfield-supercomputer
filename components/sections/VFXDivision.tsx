'use client'

import { motion } from 'framer-motion'
import { Zap, DollarSign, Sparkles } from 'lucide-react'

const capabilities = [
  {
    cap: 'Environment Extension & Creation',
    desc: 'Digital environment creation and extension — skylines, landscapes, architectural environments, period-accurate settings. Replaces or extends practical locations with photorealistic digital counterparts.',
  },
  {
    cap: 'Creature & Character Work',
    desc: 'AI-generated and animated creature characters, digital doubles, and character augmentation. Includes creature integration into live-action footage with physics-consistent lighting and shadow.',
  },
  {
    cap: 'Compositing',
    desc: 'Layer integration of live-action footage with digital elements. Keying, rotoscoping, colour matching, motion tracking, and seamless blending of practical and digital elements.',
  },
  {
    cap: 'Motion Graphics & Overlays',
    desc: 'Kinetic typography, UI/HUD elements, particle systems, energy effects, and graphic overlays. Common in music video productions for visual identity and narrative punctuation.',
  },
  {
    cap: 'Full CG Shots',
    desc: 'Complete computer-generated sequences where no practical element exists in the frame. Vehicles, crowds, destruction, fantastical sequences, and period reconstructions.',
  },
]

const valueProps = [
  {
    icon: Zap,
    title: 'Faster Turnaround',
    desc: 'Traditional VFX pipelines wait 6–8 weeks for environment extensions. CJS AI-native production delivers them in days. This is not a marginal improvement — it changes what is possible within a production schedule.',
  },
  {
    icon: DollarSign,
    title: 'Lower Cost at Comparable Quality',
    desc: 'AI generation dramatically reduces compute cost of environment creation, character work, and full CG shots. The quality benchmark is international standard — not "affordable but visibly cheap."',
  },
  {
    icon: Sparkles,
    title: 'AI-Native Techniques Traditional Houses Cannot Do',
    desc: 'Photorealistic environment generation from a single reference image, AI-driven creature animation without motion capture, and rapid iteration on full CG shots without re-rendering from scratch.',
  },
]

export function VFXDivision() {
  return (
    <section id="vfx" className="py-32 relative overflow-hidden">
      <div className="absolute left-0 top-1/3 w-[400px] h-[500px] bg-[rgba(201,162,39,0.03)] blur-[120px] rounded-full pointer-events-none" />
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
          <span className="text-[#c9a227] text-xs font-mono tracking-[0.2em] uppercase">07 · Service Line Two</span>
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
              AI VFX <span className="text-gradient-gold">Studio</span>
            </motion.h2>

            <motion.p
              className="text-[#6b6252] leading-relaxed mb-5"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
            >
              The CJS AI VFX Studio is a standalone service line providing cinematic visual effects
              for Nollywood feature films and Afrobeats music video productions. Every engagement
              is scoped and quoted per brief — no two productions have the same requirements.
            </motion.p>

            <motion.p
              className="text-[#6b6252] text-sm leading-relaxed italic border-l border-[rgba(201,162,39,0.3)] pl-4 mb-8"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              The division exists to fill a gap that has constrained African filmmaking for decades:
              the absence of a VFX studio that can deliver international-standard visual effects at
              African production budgets, with turnaround speeds that fit African production schedules.
            </motion.p>

            {/* Cinematic standard */}
            <motion.div
              className="glass border border-[rgba(201,162,39,0.15)] rounded-xl p-5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 }}
            >
              <p className="text-[#c9a227] text-xs font-mono tracking-widest uppercase mb-4">CJS Cinematic Standard</p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Aspect Ratio', value: 'IMAX 2.39:1' },
                  { label: 'Frame Rate', value: '24fps' },
                  { label: 'Audio Design', value: 'Sound-effects-led' },
                  { label: 'Grade', value: 'Intentional colour' },
                ].map(s => (
                  <div key={s.label}>
                    <div className="text-[10px] text-[#6b6252] font-mono uppercase tracking-wider mb-0.5">{s.label}</div>
                    <div className="text-white text-sm font-semibold font-display">{s.value}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Value proposition */}
          <div className="space-y-5">
            {valueProps.map((vp, i) => (
              <motion.div
                key={vp.title}
                className="gold-border rounded-xl p-5 group card-hover"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <div className="flex gap-4 items-start">
                  <div className="w-9 h-9 rounded-xl bg-[rgba(201,162,39,0.1)] border border-[rgba(201,162,39,0.2)] flex items-center justify-center flex-shrink-0">
                    <vp.icon size={16} className="text-[#c9a227]" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-white text-sm mb-2">{vp.title}</h4>
                    <p className="text-[#6b6252] text-xs leading-relaxed">{vp.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Technical Scope Table */}
        <div>
          <motion.div
            className="flex items-center gap-3 mb-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="h-px w-8 bg-[#c9a227]" />
            <span className="text-[#c9a227] text-xs font-mono tracking-[0.2em] uppercase">08 · VFX Capabilities & Technical Scope</span>
          </motion.div>

          <motion.div
            className="gold-border rounded-2xl overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <table className="cjs-table">
              <thead>
                <tr>
                  <th style={{ width: '28%' }}>Capability</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                {capabilities.map(c => (
                  <tr key={c.cap} className="group hover:bg-[rgba(201,162,39,0.03)] transition-colors">
                    <td className="font-semibold">{c.cap}</td>
                    <td>{c.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="px-6 py-4 border-t border-[rgba(201,162,39,0.15)]">
              <p className="text-[#6b6252] text-xs italic">
                All VFX output is reviewed against the CJS cinematic standard before delivery: anamorphic 2.39:1 framing compatibility,
                24fps cadence, and colour grading consistency with the production&apos;s established look.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
