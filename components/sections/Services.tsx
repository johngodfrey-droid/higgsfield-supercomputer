'use client'

import { useState, useRef, MouseEvent } from 'react'
import { motion, useInView } from 'framer-motion'
import { Film, Layers, Zap, Code2, Palette, MessageSquare, ArrowUpRight } from 'lucide-react'

const services = [
  {
    icon: Film,
    title: 'Film & Video Production',
    desc: 'From concept to color grade — cinematic storytelling for brands, narratives, documentaries, and commercial spots.',
    color: 'from-indigo-600/20 to-indigo-600/5',
    border: 'hover:border-indigo-500/50',
    glow: 'rgba(99,102,241,0.15)',
    tag: 'Most Popular',
  },
  {
    icon: Layers,
    title: '3D Animation & VFX',
    desc: 'Photoreal environments, character animation, motion graphics, and visual effects that defy expectation.',
    color: 'from-purple-600/20 to-purple-600/5',
    border: 'hover:border-purple-500/50',
    glow: 'rgba(168,85,247,0.15)',
    tag: null,
  },
  {
    icon: Zap,
    title: 'AI-Powered Media',
    desc: 'Harness generative AI for hyper-personalised campaigns, AI avatars, synthetic voices, and automated content pipelines.',
    color: 'from-cyan-600/20 to-cyan-600/5',
    border: 'hover:border-cyan-500/50',
    glow: 'rgba(34,211,238,0.15)',
    tag: 'Trending',
  },
  {
    icon: Code2,
    title: 'Web & App Development',
    desc: 'High-performance, beautifully designed digital products — from marketing sites to complex SaaS platforms.',
    color: 'from-emerald-600/20 to-emerald-600/5',
    border: 'hover:border-emerald-500/50',
    glow: 'rgba(52,211,153,0.15)',
    tag: null,
  },
  {
    icon: Palette,
    title: 'Brand Identity',
    desc: 'Logos, visual systems, and brand strategies rooted in culture — built to own your market position.',
    color: 'from-rose-600/20 to-rose-600/5',
    border: 'hover:border-rose-500/50',
    glow: 'rgba(244,63,94,0.15)',
    tag: null,
  },
  {
    icon: MessageSquare,
    title: 'Creative Consulting',
    desc: 'Strategy sessions, creative direction, and technology audits to accelerate your vision and unlock growth.',
    color: 'from-amber-600/20 to-amber-600/5',
    border: 'hover:border-amber-500/50',
    glow: 'rgba(245,158,11,0.15)',
    tag: null,
  },
]

function TiltCard({ service, index }: { service: typeof services[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 })

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const cx = ((e.clientX - rect.left) / rect.width - 0.5) * 14
    const cy = ((e.clientY - rect.top) / rect.height - 0.5) * -14
    setTilt({ x: cy, y: cx })
    setGlowPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    })
  }

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 })
    setGlowPos({ x: 50, y: 50 })
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      style={{
        transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: 'transform 0.15s ease',
      }}
      className={`relative group bg-[#0a0a14] border border-white/5 ${service.border} rounded-2xl p-6 cursor-default overflow-hidden transition-all duration-300`}
    >
      {/* Gradient bg on hover */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
      />

      {/* Spotlight glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: `radial-gradient(180px circle at ${glowPos.x}% ${glowPos.y}%, ${service.glow}, transparent)`,
        }}
      />

      <div className="relative z-10">
        {/* Header row */}
        <div className="flex items-start justify-between mb-5">
          <div className="w-12 h-12 rounded-xl glass border border-white/10 flex items-center justify-center group-hover:border-white/20 transition-colors">
            <service.icon size={22} className="text-slate-300 group-hover:text-white transition-colors" />
          </div>
          <div className="flex items-center gap-2">
            {service.tag && (
              <span className="text-xs px-2.5 py-1 rounded-full glass border border-indigo-500/30 text-indigo-300">
                {service.tag}
              </span>
            )}
            <span className="w-8 h-8 rounded-full glass border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
              <ArrowUpRight size={14} className="text-white" />
            </span>
          </div>
        </div>

        <h3 className="font-display font-semibold text-white text-lg mb-3 group-hover:text-white transition-colors">
          {service.title}
        </h3>

        <p className="text-slate-500 text-sm leading-relaxed group-hover:text-slate-400 transition-colors">
          {service.desc}
        </p>
      </div>
    </motion.div>
  )
}

export function Services() {
  const titleRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(titleRef, { once: true })

  return (
    <section id="services" className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-transparent via-indigo-500/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div ref={titleRef} className="text-center mb-20">
          <motion.div
            className="flex items-center justify-center gap-3 mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="h-px w-12 bg-indigo-500" />
            <span className="text-xs text-indigo-400 font-mono tracking-widest uppercase">What We Do</span>
            <div className="h-px w-12 bg-indigo-500" />
          </motion.div>

          <motion.h2
            className="font-display text-5xl lg:text-6xl font-bold text-white mb-5"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            Services built for{' '}
            <span className="text-gradient-primary">impact</span>
          </motion.h2>

          <motion.p
            className="text-slate-400 text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            From a single creative asset to a full end-to-end production pipeline —
            we have the talent, tools, and tenacity to make it extraordinary.
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => (
            <TiltCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
