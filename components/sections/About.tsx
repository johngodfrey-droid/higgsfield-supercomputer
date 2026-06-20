'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import { CheckCircle2, Award, Users, Globe } from 'lucide-react'

const pillars = [
  { icon: Award, title: 'Award-Winning', desc: 'Recognised across West Africa for creative excellence' },
  { icon: Users, title: 'Diverse Team', desc: '25+ creatives, engineers, and storytellers' },
  { icon: Globe, title: 'Global Reach', desc: 'Clients across Africa, Europe, and North America' },
]

const highlights = [
  'AI-powered media production pipeline',
  'End-to-end creative services under one roof',
  'Deep roots in African storytelling & culture',
  'Cutting-edge 3D & VFX capabilities',
  'Agile sprints with transparent delivery',
]

export function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(contentRef, { once: true, margin: '-100px' })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const bgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  const leftX = useTransform(scrollYProgress, [0, 1], ['-3%', '3%'])
  const rightX = useTransform(scrollYProgress, [0, 1], ['3%', '-3%'])

  return (
    <section id="about" ref={sectionRef} className="relative py-32 overflow-hidden">
      {/* Parallax background blob */}
      <motion.div
        style={{ y: bgY }}
        className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-indigo-600/5 blur-[120px] pointer-events-none"
      />
      <motion.div
        style={{ y: bgY }}
        className="absolute -bottom-40 -left-40 w-[400px] h-[400px] rounded-full bg-cyan-500/5 blur-[100px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-4"
        >
          <div className="h-px w-12 bg-indigo-500" />
          <span className="text-xs text-indigo-400 font-mono tracking-widest uppercase">Who We Are</span>
        </motion.div>

        <div ref={contentRef} className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Text */}
          <motion.div style={{ x: leftX }}>
            <motion.h2
              className="font-display text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              Born in Lagos,{' '}
              <span className="text-gradient-primary">built for the world</span>
            </motion.h2>

            <motion.p
              className="text-slate-400 text-lg leading-relaxed mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              CJS Studio Technologies was founded with a single conviction: the stories of Africa
              deserve the world's most sophisticated tools. We combine creative instinct with
              technical mastery to produce media that resonates — and endures.
            </motion.p>

            <motion.p
              className="text-slate-500 leading-relaxed mb-10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.25 }}
            >
              From short films and AI-generated campaigns to full-stack web platforms, we sit at
              the intersection of art and engineering — where imagination becomes reality.
            </motion.p>

            {/* Highlights list */}
            <motion.ul
              className="space-y-3"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.35 }}
            >
              {highlights.map((item, i) => (
                <motion.li
                  key={item}
                  className="flex items-center gap-3 text-sm text-slate-300"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.35 + i * 0.08 }}
                >
                  <CheckCircle2 size={16} className="text-indigo-400 flex-shrink-0" />
                  {item}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Right — Cards + image */}
          <motion.div style={{ x: rightX }} className="space-y-4">
            {/* Main visual card */}
            <motion.div
              className="relative gradient-border p-8 rounded-3xl overflow-hidden"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Background pattern */}
              <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
              <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/10 blur-[60px] rounded-full pointer-events-none" />

              <div className="relative z-10">
                <div className="text-7xl font-display font-black text-gradient-primary mb-2">7+</div>
                <div className="text-slate-300 font-medium mb-1">Years of Excellence</div>
                <div className="text-slate-500 text-sm">Consistently delivering transformative creative work</div>

                <div className="grid grid-cols-2 gap-4 mt-8">
                  <div className="glass rounded-2xl p-4">
                    <div className="text-3xl font-display font-bold text-white mb-1">120+</div>
                    <div className="text-xs text-slate-400">Projects Shipped</div>
                  </div>
                  <div className="glass rounded-2xl p-4">
                    <div className="text-3xl font-display font-bold text-white mb-1">80+</div>
                    <div className="text-xs text-slate-400">Happy Clients</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Pillar cards */}
            <div className="grid grid-cols-3 gap-3">
              {pillars.map((pillar, i) => (
                <motion.div
                  key={pillar.title}
                  className="glass border border-white/5 hover:border-indigo-500/30 rounded-2xl p-4 transition-all duration-300 card-hover"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                >
                  <pillar.icon size={20} className="text-indigo-400 mb-3" />
                  <div className="text-xs font-semibold text-white mb-1">{pillar.title}</div>
                  <div className="text-xs text-slate-500 leading-relaxed">{pillar.desc}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
