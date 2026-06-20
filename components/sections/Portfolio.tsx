'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';

const CJS_WORK = [
  {
    src: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&q=80&auto=format&fit=crop',
    alt: 'Cinematic film production',
    label: 'Feature Film VFX',
    category: 'VFX',
    span: 'row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80&auto=format&fit=crop',
    alt: 'Afrobeats live performance',
    label: 'Afrobeats Concert Campaign',
    category: 'Growth',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80&auto=format&fit=crop',
    alt: 'Brand fashion campaign',
    label: 'Fashion Brand Launch',
    category: 'Growth',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&q=80&auto=format&fit=crop',
    alt: 'Music video production',
    label: 'Music Video — Spot VFX',
    category: 'VFX',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&q=80&auto=format&fit=crop',
    alt: 'Film studio shoot',
    label: 'Nollywood Supervision',
    category: 'VFX',
    span: 'row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80&auto=format&fit=crop',
    alt: 'AI VFX post-production',
    label: 'AI Post-Production',
    category: 'VFX',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&q=80&auto=format&fit=crop',
    alt: 'Creative brand studio',
    label: 'Brand Content Engine',
    category: 'Growth',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80&auto=format&fit=crop',
    alt: 'Music performance visual',
    label: '15-Video Growth Sprint',
    category: 'Growth',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800&q=80&auto=format&fit=crop',
    alt: 'Luxury brand campaign',
    label: 'Luxury Market Dominance',
    category: 'Growth',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&q=80&auto=format&fit=crop',
    alt: 'Nollywood film direction',
    label: 'Nollywood Film Direction',
    category: 'VFX',
    span: '',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 32, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

function WorkCard({
  item,
  index,
}: {
  item: (typeof CJS_WORK)[number];
  index: number;
}) {
  return (
    <motion.div
      variants={itemVariants}
      className={`group relative overflow-hidden rounded-xl bg-[#0d0b08] ${item.span}`}
    >
      <div className="relative w-full h-full min-h-[220px]">
        <Image
          src={item.src}
          alt={item.alt}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Default dim overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(6,5,3,0.85)] via-[rgba(6,5,3,0.2)] to-transparent" />

        {/* Hover gold overlay */}
        <div className="absolute inset-0 bg-[rgba(201,162,39,0.12)] opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

        {/* Corner accent on hover */}
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#c9a227] opacity-0 group-hover:opacity-100 transition-all duration-400 rounded-tl-xl" />
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#c9a227] opacity-0 group-hover:opacity-100 transition-all duration-400 rounded-br-xl" />

        {/* Label */}
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 group-hover:translate-y-0 transition-transform duration-400">
          <span className="inline-block text-[9px] font-mono tracking-[0.2em] uppercase text-[#c9a227] border border-[rgba(201,162,39,0.35)] px-2 py-0.5 rounded-full mb-2">
            {item.category}
          </span>
          <p className="text-white font-display font-bold text-sm leading-tight">
            {item.label}
          </p>
        </div>

        {/* Index number */}
        <div className="absolute top-3 right-3 text-[10px] font-mono text-[rgba(201,162,39,0.5)]">
          {String(index + 1).padStart(2, '0')}
        </div>
      </div>
    </motion.div>
  );
}

export function Portfolio() {
  return (
    <section id="portfolio" className="relative bg-[#060503] py-24 overflow-hidden">
      {/* Section header */}
      <div className="max-w-7xl mx-auto px-6 mb-14 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex items-center justify-center gap-3 mb-5"
        >
          <div className="h-px w-8 bg-[#c9a227]" />
          <span className="text-[#c9a227] text-xs font-mono tracking-[0.2em] uppercase">
            06 · Creative Output
          </span>
          <div className="h-px w-8 bg-[#c9a227]" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display text-4xl md:text-6xl font-black text-white leading-tight"
        >
          The{' '}
          <span className="text-gradient-gold">Work.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-4 text-[#6b6252] text-sm max-w-lg mx-auto leading-relaxed font-mono tracking-wider"
        >
          Nollywood · Afrobeats · African Consumer Brands
        </motion.p>
      </div>

      {/* Masonry grid */}
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-[240px] gap-4"
        >
          {CJS_WORK.map((item, i) => (
            <WorkCard key={i} item={item} index={i} />
          ))}
        </motion.div>
      </div>

      {/* Bottom tagline */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.4 }}
        className="text-center mt-14"
      >
        <p className="text-[#6b6252] font-mono text-[11px] tracking-[0.25em] uppercase">
          Every frame is intentional. Every campaign is engineered.
        </p>
      </motion.div>
    </section>
  );
}
