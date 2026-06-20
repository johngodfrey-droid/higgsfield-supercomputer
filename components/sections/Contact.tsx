'use client'

import { useState, FormEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, MapPin, Send, CheckCircle2, Loader2 } from 'lucide-react'

const divisions = ['Growth-as-a-Service', 'AI VFX Studio', 'Both Divisions']
const growthServices = ['Brand Launch Sprint (NGN 800K)', 'Growth Engine (NGN 600K/mo)', 'Market Dominance (NGN 1.5M/mo)', 'À La Carte Deliverable']
const vfxServices = ['Music Video VFX Package', 'Feature Film VFX Supervision', 'Spot VFX']

type FormState = 'idle' | 'loading' | 'success'

export function Contact() {
  const [state, setState] = useState<FormState>('idle')
  const [division, setDivision] = useState('')
  const [form, setForm] = useState({ name: '', email: '', company: '', service: '', message: '' })

  const serviceOptions = division === 'AI VFX Studio' ? vfxServices
    : division === 'Growth-as-a-Service' ? growthServices
    : [...growthServices, ...vfxServices]

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setState('loading')
    await new Promise(r => setTimeout(r, 1800))
    setState('success')
  }

  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[rgba(201,162,39,0.04)] blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[rgba(201,162,39,0.03)] blur-[80px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 bg-grid opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="flex items-center gap-3 mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="h-px w-8 bg-[#c9a227]" />
          <span className="text-[#c9a227] text-xs font-mono tracking-[0.2em] uppercase">Get in Touch</span>
        </motion.div>

        <div className="gold-line mb-12" />

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Left */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="font-display font-black text-4xl lg:text-5xl text-white leading-tight mb-5">
              Brief us on your <span className="text-gradient-gold">next project</span>
            </h2>
            <p className="text-[#6b6252] leading-relaxed mb-10 text-sm">
              Whether you&apos;re a brand ready to install a compound growth engine, or a film production
              that needs AI VFX — tell us what you&apos;re building. We respond within 24 hours.
            </p>

            <div className="space-y-5">
              {[
                { icon: Mail, label: 'Email', value: 'hello@cjsstudio.tech', href: 'mailto:hello@cjsstudio.tech' },
                { icon: MapPin, label: 'Location', value: 'Lagos, Nigeria', href: '#' },
              ].map(info => (
                <a key={info.label} href={info.href} className="flex items-center gap-4 group">
                  <div className="w-11 h-11 rounded-xl glass border border-[rgba(201,162,39,0.15)] group-hover:border-[rgba(201,162,39,0.4)] flex items-center justify-center transition-all duration-300 flex-shrink-0">
                    <info.icon size={16} className="text-[#c9a227]" />
                  </div>
                  <div>
                    <div className="text-[10px] text-[#6b6252] font-mono uppercase tracking-wider mb-0.5">{info.label}</div>
                    <div className="text-white text-sm font-medium group-hover:text-[#c9a227] transition-colors">{info.value}</div>
                  </div>
                </a>
              ))}
            </div>

            {/* Division selector */}
            <div className="mt-10">
              <p className="text-[#c9a227] text-xs font-mono tracking-widest uppercase mb-3">Which division?</p>
              <div className="flex flex-col gap-2">
                {divisions.map(d => (
                  <button
                    key={d}
                    onClick={() => setDivision(d)}
                    className={`text-left px-4 py-3 rounded-xl text-sm transition-all duration-200 border ${
                      division === d
                        ? 'bg-[rgba(201,162,39,0.1)] border-[rgba(201,162,39,0.4)] text-[#c9a227] font-semibold'
                        : 'glass border-[rgba(201,162,39,0.1)] text-[#6b6252] hover:border-[rgba(201,162,39,0.3)] hover:text-[#b8b0a0]'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            className="lg:col-span-3 gold-border rounded-2xl p-8"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <AnimatePresence mode="wait">
              {state === 'success' ? (
                <motion.div
                  key="success"
                  className="flex flex-col items-center justify-center py-16 text-center"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="w-14 h-14 rounded-full bg-[rgba(201,162,39,0.1)] border border-[rgba(201,162,39,0.3)] flex items-center justify-center mb-5">
                    <CheckCircle2 size={24} className="text-[#c9a227]" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white mb-2">Brief Received</h3>
                  <p className="text-[#6b6252] text-sm max-w-xs">
                    We&apos;ll review your brief and respond within 24 hours with a proposal or discovery call invite.
                  </p>
                  <p className="text-[#c9a227] text-xs font-mono mt-2">hello@cjsstudio.tech</p>
                  <button
                    onClick={() => { setState('idle'); setForm({ name: '', email: '', company: '', service: '', message: '' }) }}
                    className="mt-8 px-5 py-2.5 rounded-xl glass border border-[rgba(201,162,39,0.2)] hover:border-[rgba(201,162,39,0.4)] text-white text-sm transition-all"
                  >
                    Send Another Brief
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="space-y-5"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[10px] text-[#6b6252] font-mono uppercase tracking-wider mb-2">Name</label>
                      <input type="text" required placeholder="Your name"
                        value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                        className="w-full bg-white/5 border border-[rgba(255,255,255,0.06)] focus:border-[rgba(201,162,39,0.4)] rounded-xl px-4 py-3 text-white placeholder-[#3a3228] text-sm outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-[#6b6252] font-mono uppercase tracking-wider mb-2">Email</label>
                      <input type="email" required placeholder="your@email.com"
                        value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                        className="w-full bg-white/5 border border-[rgba(255,255,255,0.06)] focus:border-[rgba(201,162,39,0.4)] rounded-xl px-4 py-3 text-white placeholder-[#3a3228] text-sm outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] text-[#6b6252] font-mono uppercase tracking-wider mb-2">Company / Production</label>
                    <input type="text" placeholder="Brand name or film title"
                      value={form.company} onChange={e => setForm(f => ({ ...f, company: e.target.value }))}
                      className="w-full bg-white/5 border border-[rgba(255,255,255,0.06)] focus:border-[rgba(201,162,39,0.4)] rounded-xl px-4 py-3 text-white placeholder-[#3a3228] text-sm outline-none transition-colors"
                    />
                  </div>

                  {serviceOptions.length > 0 && (
                    <div>
                      <label className="block text-[10px] text-[#6b6252] font-mono uppercase tracking-wider mb-2">Service</label>
                      <select value={form.service} onChange={e => setForm(f => ({ ...f, service: e.target.value }))}
                        className="w-full bg-[#0d0a06] border border-[rgba(255,255,255,0.06)] focus:border-[rgba(201,162,39,0.4)] rounded-xl px-4 py-3 text-white text-sm outline-none transition-colors cursor-pointer"
                      >
                        <option value="" className="bg-[#0d0a06]">Select a service...</option>
                        {serviceOptions.map(opt => (
                          <option key={opt} value={opt} className="bg-[#0d0a06]">{opt}</option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div>
                    <label className="block text-[10px] text-[#6b6252] font-mono uppercase tracking-wider mb-2">Project Brief</label>
                    <textarea required rows={5}
                      placeholder={division === 'AI VFX Studio'
                        ? 'Describe your production: film or music video, VFX requirements, shot count estimate, timeline, and budget range...'
                        : 'Describe your brand, current challenges, target audience, and growth objectives...'}
                      value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                      className="w-full bg-white/5 border border-[rgba(255,255,255,0.06)] focus:border-[rgba(201,162,39,0.4)] rounded-xl px-4 py-3 text-white placeholder-[#3a3228] text-sm outline-none transition-colors resize-none"
                    />
                  </div>

                  <motion.button type="submit" disabled={state === 'loading'}
                    className="btn-shine w-full py-4 rounded-xl bg-[#c9a227] hover:bg-[#e4c060] text-black font-bold text-sm shadow-xl shadow-[rgba(201,162,39,0.2)] transition-colors duration-200 flex items-center justify-center gap-2 disabled:opacity-60"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {state === 'loading' ? (
                      <><Loader2 size={16} className="animate-spin" /> Sending Brief...</>
                    ) : (
                      <><Send size={14} /> Send Brief to CJS</>
                    )}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
