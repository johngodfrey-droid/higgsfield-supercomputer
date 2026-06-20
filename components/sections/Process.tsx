'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Search, Lightbulb, PenTool, Code2, Rocket } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Discovery & Brief',
    desc: 'We start by deeply understanding your goals, audience, brand, and competitive landscape. No assumptions — just clarity.',
    color: 'text-indigo-400',
    bg: 'bg-indigo-500/10 border-indigo-500/30',
  },
  {
    number: '02',
    icon: Lightbulb,
    title: 'Creative Strategy',
    desc: 'Our strategy team develops a creative roadmap — narratives, moodboards, concepts, and a production plan aligned to your KPIs.',
    color: 'text-amber-400',
    bg: 'bg-amber-500/10 border-amber-500/30',
  },
  {
    number: '03',
    icon: PenTool,
    title: 'Design & Production',
    desc: 'Our multidisciplinary team brings the vision to life — design, animation, cinematography, and development running in parallel.',
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10 border-cyan-500/30',
  },
  {
    number: '04',
    icon: Code2,
    title: 'Review & Refine',
    desc: 'Collaborative feedback rounds with your team ensure every detail aligns with your brand standards and objectives.',
    color: 'text-purple-400',
    bg: 'bg-purple-500/10 border-purple-500/30',
  },
  {
    number: '05',
    icon: Rocket,
    title: 'Launch & Support',
    desc: 'We deploy, publish, and distribute your work — then provide ongoing support to ensure sustained performance and impact.',
    color: 'text-green-400',
    bg: 'bg-green-500/10 border-green-500/30',
  },
]

export function Process() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const lineHeight = useTransform(scrollYProgress, [0.1, 0.9], ['0%', '100%'])

  return (
    <section ref={sectionRef} className="py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[400px] h-[600px] bg-indigo-600/4 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            className="flex items-center justify-center gap-3 mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="h-px w-12 bg-purple-500" />
            <span className="text-xs text-purple-400 font-mono tracking-widest uppercase">How We Work</span>
            <div className="h-px w-12 bg-purple-500" />
          </motion.div>

          <motion.h2
            className="font-display text-5xl lg:text-6xl font-bold text-white mb-5"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            A process built for{' '}
            <span className="text-gradient-primary">precision</span>
          </motion.h2>

          <motion.p
            className="text-slate-400 text-lg max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
          >
            Five battle-tested phases that turn your vision into something remarkable — on time, every time.
          </motion.p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Animated vertical line */}
          <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-px bg-white/5 -translate-x-1/2">
            <motion.div
              className="w-full bg-gradient-to-b from-indigo-500 via-purple-500 to-cyan-500"
              style={{ height: lineHeight }}
            />
          </div>

          <div className="space-y-12">
            {steps.map((step, i) => {
              const isLeft = i % 2 === 0

              return (
                <motion.div
                  key={step.number}
                  className={`relative flex flex-col lg:flex-row items-start gap-8 ${
                    isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                  initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Content card */}
                  <div className={`flex-1 lg:max-w-[46%] ${isLeft ? 'lg:text-right' : 'lg:text-left'}`}>
                    <div className={`gradient-border p-6 rounded-2xl card-hover group`}>
                      <div className={`flex items-center gap-3 mb-4 ${isLeft ? 'lg:flex-row-reverse' : ''}`}>
                        <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${step.bg} flex-shrink-0`}>
                          <step.icon size={18} className={step.color} />
                        </div>
                        <span className="font-mono text-xs text-slate-500">{step.number}</span>
                      </div>
                      <h3 className="font-display font-bold text-white text-xl mb-3">{step.title}</h3>
                      <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 top-6 w-4 h-4 rounded-full bg-indigo-500 border-4 border-[#04040a] shadow-lg shadow-indigo-500/50 z-10" />

                  {/* Empty spacer */}
                  <div className="hidden lg:block flex-1 lg:max-w-[46%]" />
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
