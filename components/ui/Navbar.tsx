'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const links = [
  { label: 'Growth Engine', href: '#growth' },
  { label: 'AI VFX Studio', href: '#vfx' },
  { label: 'Our Work', href: '#portfolio' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (href: string) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Top gold bar — matches PDF cover */}
      <div className="h-0.5 bg-gradient-to-r from-transparent via-[#c9a227] to-transparent" />

      <div
        className={`mx-4 mt-2 rounded-2xl transition-all duration-500 ${
          scrolled
            ? 'glass border border-[rgba(201,162,39,0.18)] shadow-lg shadow-black/50'
            : 'bg-transparent border border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <motion.button
            onClick={() => scrollTo('#hero')}
            className="flex items-center gap-3 group"
            whileHover={{ scale: 1.02 }}
          >
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#c9a227] to-[#8a6c12] flex items-center justify-center shadow-lg">
              <span className="text-black font-display font-black text-sm tracking-tight">CJS</span>
            </div>
            <div className="hidden sm:block text-left">
              <p className="font-display font-bold text-white text-sm leading-none">CJS Studio</p>
              <p className="text-[10px] text-[#c9a227] mt-0.5 tracking-widest uppercase font-mono">Growth · VFX · Technology</p>
            </div>
          </motion.button>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {links.map(link => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="animated-underline px-4 py-2 text-sm text-[#b8b0a0] hover:text-white transition-colors duration-200 font-medium"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center">
            <motion.button
              onClick={() => scrollTo('#contact')}
              className="btn-shine px-5 py-2.5 rounded-xl bg-[#c9a227] text-black text-sm font-bold shadow-lg shadow-[rgba(201,162,39,0.25)] hover:bg-[#e4c060] transition-colors duration-200"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              Brief Us
            </motion.button>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-[#b8b0a0] hover:text-white p-2 rounded-lg transition-colors"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="md:hidden mx-4 mt-2 rounded-2xl glass border border-[rgba(201,162,39,0.18)] overflow-hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="p-4 flex flex-col gap-1">
              {links.map((link, i) => (
                <motion.button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="text-left px-4 py-3 rounded-xl text-[#b8b0a0] hover:text-white hover:bg-[rgba(201,162,39,0.05)] text-sm font-medium transition-colors"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  {link.label}
                </motion.button>
              ))}
              <motion.button
                onClick={() => scrollTo('#contact')}
                className="mt-2 px-4 py-3 rounded-xl bg-[#c9a227] text-black text-sm font-bold"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                Brief Us
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
