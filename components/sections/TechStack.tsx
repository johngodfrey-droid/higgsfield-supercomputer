'use client'

import { motion } from 'framer-motion'

const stack = [
  { layer: 'Video Generation', tool: 'Higgsfield — Seedance 2.0, Marketing Studio, Kling 3.0', fn: 'AI cinematic video: brand content, UGC, product showcase, VFX sequences, creature work, environment creation' },
  { layer: 'Strategy & Reasoning', tool: 'Claude (Anthropic)', fn: 'Market research, content strategy, ad copy, VFX brief analysis, script writing, competitive intelligence, client communication' },
  { layer: 'Workflow Orchestration', tool: 'n8n', fn: 'Pipeline automation — connecting API calls, routing data, triggering jobs, client notifications, and validation gates across both service lines' },
  { layer: 'Ad Intelligence', tool: 'Foreplay MCP', fn: "Competitor ad library analysis, brand discovery, creative velocity tracking for the Growth division's research phase" },
  { layer: 'Prompt Engineering', tool: 'Seedance Director (custom skill)', fn: 'Bilingual EN+ZH prompt system optimised for Seedance 2.0 — action, dialogue, atmospheric, and VFX-specific scene types' },
  { layer: '3D & Asset Work', tool: 'Higgsfield 3D generation', fn: 'GLB mesh generation for creature and environment assets; rigging for animation sequences' },
  { layer: 'Client Dashboard', tool: 'Command Center PWA', fn: 'Client-facing Progressive Web App — deliverables, milestones, metrics, VFX shot review, and project status in real time' },
  { layer: 'Prospect Management', tool: 'Google Drive + Gmail', fn: 'Prospect tracking, cold outreach campaigns, and document management for both Growth and VFX sales pipelines' },
]

export function TechStack() {
  return (
    <section id="process" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-15 pointer-events-none" />
      <div className="absolute right-0 bottom-1/4 w-[400px] h-[400px] bg-[rgba(201,162,39,0.03)] blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="flex items-center gap-3 mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="h-px w-8 bg-[#c9a227]" />
          <span className="text-[#c9a227] text-xs font-mono tracking-[0.2em] uppercase">10 · Technology Stack & Infrastructure</span>
        </motion.div>

        <div className="gold-line mb-12" />

        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          <div>
            <motion.h2
              className="font-display font-black text-5xl lg:text-6xl text-white leading-tight mb-5"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              The Engine <span className="text-gradient-gold">Room</span>
            </motion.h2>
            <motion.p
              className="text-[#6b6252] leading-relaxed"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
            >
              Both service lines run on a shared AI infrastructure stack. The same tools power
              brand content production and VFX shot creation — the difference is in how they are
              directed and what quality gates are applied.
            </motion.p>
          </div>

          {/* Core trinity */}
          <motion.div
            className="grid grid-cols-3 gap-3"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            {[
              { name: 'Higgsfield', role: 'Video Generation', color: '#c9a227' },
              { name: 'Claude', role: 'Strategy & Reasoning', color: '#e4c060' },
              { name: 'n8n', role: 'Workflow Orchestration', color: '#8a6c12' },
            ].map((t, i) => (
              <motion.div
                key={t.name}
                className="glass border border-[rgba(201,162,39,0.15)] rounded-xl p-4 text-center animate-float card-hover"
                style={{ animationDelay: `${i * 1.5}s` }}
              >
                <div
                  className="w-10 h-10 rounded-full mx-auto mb-3 flex items-center justify-center text-xs font-black font-display"
                  style={{ background: `${t.color}20`, border: `1px solid ${t.color}40`, color: t.color }}
                >
                  {t.name[0]}
                </div>
                <div className="text-white text-xs font-bold font-display mb-1">{t.name}</div>
                <div className="text-[#6b6252] text-[10px] font-mono leading-tight">{t.role}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Full stack table */}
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
                <th style={{ width: '18%' }}>Layer</th>
                <th style={{ width: '25%' }}>Tool</th>
                <th>Function</th>
              </tr>
            </thead>
            <tbody>
              {stack.map((s, i) => (
                <motion.tr
                  key={s.layer}
                  className="group hover:bg-[rgba(201,162,39,0.03)] transition-colors"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                >
                  <td>{s.layer}</td>
                  <td>
                    <span className="text-[#c9a227] font-mono text-xs">{s.tool}</span>
                  </td>
                  <td className="text-[#6b6252] text-xs leading-relaxed">{s.fn}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* Known Risks — briefly mentioned */}
        <motion.div
          className="mt-10 glass border border-[rgba(201,162,39,0.1)] rounded-2xl p-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <p className="text-[#c9a227] text-xs font-mono tracking-widest uppercase mb-4">Known Technical Risks — Identified & Mitigated</p>
          <div className="grid sm:grid-cols-3 gap-5">
            {[
              { risk: 'Claude statelessness', mitigation: "Claude's API does not retain context between n8n calls. Mitigated with JSON schema validation gates at every handoff point." },
              { risk: 'Higgsfield API timeouts', mitigation: 'Long video generation jobs risk failure. Mitigated with polling-based status checks and automatic retry logic in n8n.' },
              { risk: 'Seedance prompt quality', mitigation: 'The primary production bottleneck is prompt engineering quality, not tool capability. Addressed via the custom Seedance Director skill.' },
            ].map(r => (
              <div key={r.risk}>
                <div className="text-[#b8b0a0] text-xs font-semibold mb-1">⚠ {r.risk}</div>
                <div className="text-[#6b6252] text-xs leading-relaxed">{r.mitigation}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
