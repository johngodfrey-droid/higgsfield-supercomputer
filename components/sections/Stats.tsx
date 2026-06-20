'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const stats = [
  { value: 120, suffix: '+', label: 'Projects Completed', desc: 'Across film, animation, web & brand' },
  { value: 80, suffix: '+', label: 'Happy Clients', desc: 'Brands, agencies, and creators' },
  { value: 7, suffix: 'yrs', label: 'Years of Excellence', desc: 'Est. 2018 · Lagos, Nigeria' },
  { value: 25, suffix: '+', label: 'Team Members', desc: 'Creatives, engineers & storytellers' },
]

function Counter({ value, suffix, isActive }: { value: number; suffix: string; isActive: boolean }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isActive) return
    let start = 0
    const duration = 1800
    const step = duration / value
    const timer = setInterval(() => {
      start += 1
      setCount(start)
      if (start >= value) clearInterval(timer)
    }, step)
    return () => clearInterval(timer)
  }, [isActive, value])

  return (
    <span className="font-display text-6xl lg:text-7xl font-black text-white counter-glow">
      {count}{suffix}
    </span>
  )
}

export function Stats() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/20 to-transparent pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-indigo-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-amber-500" />
            <span className="text-xs text-amber-400 font-mono tracking-widest uppercase">By The Numbers</span>
            <div className="h-px w-12 bg-amber-500" />
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-white">
            Results that <span className="text-gradient-gold">speak loudly</span>
          </h2>
        </motion.div>

        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="relative gradient-border p-8 rounded-2xl text-center group card-hover"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-amber-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">
                <Counter value={stat.value} suffix={stat.suffix} isActive={isInView} />
                <div className="text-white font-display font-semibold mt-3 mb-1">{stat.label}</div>
                <div className="text-slate-500 text-xs">{stat.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
