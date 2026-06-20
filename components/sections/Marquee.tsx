'use client'

import { motion } from 'framer-motion'

const techs = [
  'Adobe Creative Suite', 'Unreal Engine', 'Cinema 4D', 'After Effects',
  'Blender 3D', 'DaVinci Resolve', 'Stable Diffusion', 'Midjourney',
  'Three.js', 'Next.js', 'Spline', 'Runway ML', 'ElevenLabs', 'Sora',
]

const clients = [
  'MTN Nigeria', 'GTBank', 'Access Bank', 'Nigerian Breweries',
  'Dangote Group', 'Airtel Africa', 'Flutterwave', 'Paystack',
  'Nollywood Producers', 'Lagos State Govt', 'UBA', 'Jumia',
]

function MarqueeRow({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const doubled = [...items, ...items]

  return (
    <div className="overflow-hidden">
      <motion.div
        className="flex gap-6 w-max"
        animate={{ x: reverse ? ['0%', '50%'] : ['0%', '-50%'] }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
      >
        {doubled.map((item, i) => (
          <div
            key={`${item}-${i}`}
            className="flex items-center gap-2 px-5 py-2.5 glass border border-white/5 rounded-full text-sm text-slate-400 font-medium whitespace-nowrap hover:border-indigo-500/30 hover:text-slate-200 transition-all duration-200 cursor-default"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500/60" />
            {item}
          </div>
        ))}
      </motion.div>
    </div>
  )
}

export function Marquee() {
  return (
    <section className="py-16 relative overflow-hidden border-y border-white/5">
      {/* Fade masks */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#04040a] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#04040a] to-transparent z-10 pointer-events-none" />

      <div className="space-y-4">
        <div className="flex items-center gap-3 max-w-7xl mx-auto px-6 mb-6">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />
          <span className="text-xs text-slate-500 font-mono tracking-widest uppercase">Tools & Technologies</span>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />
        </div>

        <MarqueeRow items={techs} />
        <MarqueeRow items={clients} reverse />
      </div>
    </section>
  )
}
