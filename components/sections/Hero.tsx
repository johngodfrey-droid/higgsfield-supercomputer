'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { SplineScene } from '@/components/ui/splite'
import { ParticleCanvas } from '@/components/ui/ParticleCanvas'

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section id="hero" ref={ref} className="relative min-h-screen flex items-center overflow-hidden">

      {/* ── Layer 0: Cinematic video background ── */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
        style={{ filter: 'brightness(0.45) saturate(0.7)' }}
      >
        <source
          src="https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-city-at-night-39-large.mp4"
          type="video/mp4"
        />
        <source
          src="https://assets.mixkit.co/videos/preview/mixkit-landscape-of-a-dark-forest-at-night-32941-large.mp4"
          type="video/mp4"
        />
      </video>

      {/* ── Layer 1: Cinematic overlay stack ── */}
      {/* Base dark vignette — stronger on text side */}
      <div className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background: 'linear-gradient(105deg, rgba(6,5,3,0.92) 0%, rgba(6,5,3,0.78) 45%, rgba(6,5,3,0.55) 100%)',
        }}
      />
      {/* Gold atmospheric bloom — centre-left */}
      <div className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 30% 60%, rgba(201,162,39,0.07) 0%, transparent 70%)',
        }}
      />
      {/* Letterbox vignette top + bottom */}
      <div className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, rgba(6,5,3,0.8) 0%, transparent 18%, transparent 82%, rgba(6,5,3,0.8) 100%)',
        }}
      />
      {/* Film grain */}
      <div
        className="absolute inset-0 z-[2] pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '128px 128px',
        }}
      />

      {/* ── Layer 2: Gold blobs ── */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full bg-[rgba(201,162,39,0.05)] blur-[120px] pointer-events-none z-[3]" />
      <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] rounded-full bg-[rgba(201,162,39,0.03)] blur-[100px] pointer-events-none z-[3]" />

      {/* ── Layer 3: Particle field ── */}
      <div className="absolute inset-0 z-[4]">
        <ParticleCanvas count={40} />
      </div>

      {/* ── Layer 4: Grid ── */}
      <div className="absolute inset-0 bg-grid opacity-[0.12] pointer-events-none z-[4]" />

      {/* ── Layer 5: Cinematic letterbox bars ── */}
      <div className="absolute top-0 left-0 right-0 h-[6vh] bg-[#060503] z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-[6vh] bg-[#060503] z-10 pointer-events-none" />

      {/* ── Layer 6: Content ── */}
      <motion.div style={{ y, opacity }} className="relative z-[6] max-w-7xl mx-auto px-6 w-full pt-28 pb-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">

          {/* Left — text */}
          <div className="flex flex-col justify-center">
            {/* Section label */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex items-center gap-3 mb-7"
            >
              <div className="h-px w-8 bg-[#c9a227]" />
              <span className="text-[#c9a227] text-xs font-mono tracking-[0.2em] uppercase">
                Growth · VFX · Technology
              </span>
            </motion.div>

            {/* Headline */}
            <div className="overflow-hidden mb-2">
              <motion.h1
                className="font-display font-black text-5xl sm:text-6xl lg:text-7xl text-white leading-[0.92] tracking-tight"
                initial={{ y: 80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                Africa&apos;s
              </motion.h1>
            </div>
            <div className="overflow-hidden mb-2">
              <motion.h1
                className="font-display font-black text-5xl sm:text-6xl lg:text-7xl leading-[0.92] tracking-tight text-gradient-gold"
                initial={{ y: 80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
              >
                AI-Native
              </motion.h1>
            </div>
            <div className="overflow-hidden mb-8">
              <motion.h1
                className="font-display font-black text-5xl sm:text-6xl lg:text-7xl text-white leading-[0.92] tracking-tight"
                initial={{ y: 80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.54, ease: [0.22, 1, 0.36, 1] }}
              >
                Creative Studio.
              </motion.h1>
            </div>

            {/* Pull quote */}
            <motion.div
              className="border-l-2 border-[#c9a227] pl-5 mb-8"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.7 }}
            >
              <p className="text-[#b8b0a0] text-base leading-relaxed italic">
                &ldquo;CJS does not use AI as a feature. It uses AI as infrastructure —
                the way a film studio uses cameras. The technology is invisible.
                The output is what matters.&rdquo;
              </p>
            </motion.div>

            {/* Sub copy */}
            <motion.p
              className="text-[#6b6252] text-sm leading-relaxed max-w-md mb-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.8 }}
            >
              Two divisions. One infrastructure. Growth-as-a-Service for African consumer brands.
              AI VFX Studio for Nollywood films and Afrobeats music videos. Lagos, Nigeria · 2026.
            </motion.p>

            {/* CTAs */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.9 }}
            >
              <motion.button
                onClick={() => document.querySelector('#growth')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-shine px-8 py-4 rounded-xl bg-[#c9a227] text-black font-bold text-sm shadow-xl shadow-[rgba(201,162,39,0.25)] hover:bg-[#e4c060] transition-colors duration-200 flex items-center justify-center gap-2"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                Explore Growth Division
              </motion.button>
              <motion.button
                onClick={() => document.querySelector('#vfx')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 rounded-xl glass border border-[rgba(201,162,39,0.3)] text-[#c9a227] font-bold text-sm hover:border-[rgba(201,162,39,0.6)] hover:bg-[rgba(201,162,39,0.05)] transition-all duration-200 flex items-center justify-center gap-2"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                Brief the VFX Studio →
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="flex items-center gap-8 mt-12 pt-10 border-t border-white/5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 1.1 }}
            >
              {[
                { value: '2', label: 'Divisions' },
                { value: '8', label: 'Phase Pipeline' },
                { value: '15', label: 'Videos / Batch' },
              ].map(s => (
                <div key={s.label}>
                  <p className="font-display text-2xl font-black text-[#c9a227]">{s.value}</p>
                  <p className="text-[10px] text-[#6b6252] mt-0.5 font-mono tracking-wider uppercase">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — 3D scene */}
          <motion.div
            className="relative h-[480px] lg:h-[580px] rounded-2xl overflow-hidden"
            style={{ border: '1px solid rgba(201,162,39,0.15)' }}
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Gold radial glow */}
            <div className="absolute inset-0 bg-radial-gold opacity-60 pointer-events-none z-10" />

            <SplineScene
              scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
              className="w-full h-full"
            />

            {/* Floating badges — output / format focused */}
            {[
              { label: 'Cinematic 2.39:1 · 24fps', delay: 0, x: '4%', y: '18%' },
              { label: 'Nollywood · Afrobeats', delay: 0.4, x: '52%', y: '8%' },
              { label: '15 Videos per Batch', delay: 0.8, x: '55%', y: '80%' },
              { label: 'Lagos, Nigeria · 2026', delay: 1.2, x: '2%', y: '78%' },
            ].map(b => (
              <motion.div
                key={b.label}
                className="absolute glass border border-[rgba(201,162,39,0.2)] px-3 py-1.5 rounded-full text-xs font-mono text-[#b8b0a0] whitespace-nowrap z-20"
                style={{ left: b.x, top: b.y }}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, delay: b.delay, repeat: Infinity, ease: 'easeInOut' }}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
              >
                {b.label}
              </motion.div>
            ))}

            {/* Aspect ratio label */}
            <div className="absolute bottom-4 right-4 z-20 font-mono text-[10px] text-[rgba(201,162,39,0.5)] tracking-widest">
              2.39:1 · 24fps
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.button
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#6b6252] hover:text-[#c9a227] transition-colors"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          onClick={() => document.querySelector('#thesis')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <span className="text-[10px] font-mono tracking-[0.2em] uppercase">Scroll</span>
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity }}>
            <ArrowDown size={14} />
          </motion.div>
        </motion.button>
      </motion.div>
    </section>
  )
}
