"use client";
import Image from "next/image";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";

export function Showcase() {
  return (
    <section className="bg-[#060503] overflow-hidden">
      <ContainerScroll
        titleComponent={
          <div className="mb-6">
            <div className="flex items-center justify-center gap-3 mb-5">
              <div className="h-px w-8 bg-[#c9a227]" />
              <span className="text-[#c9a227] text-xs font-mono tracking-[0.2em] uppercase">
                03 · Command Center
              </span>
              <div className="h-px w-8 bg-[#c9a227]" />
            </div>
            <h2 className="font-display text-4xl md:text-6xl font-black text-white leading-tight">
              15 Videos.{" "}
              <span
                className="text-gradient-gold"
              >
                One Brief.
              </span>
            </h2>
            <p className="mt-4 text-[#6b6252] text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              Every client gets a live Command Center PWA — a real-time dashboard
              tracking every deliverable from brief to publish. Full visibility.
              Zero guesswork.
            </p>
          </div>
        }
      >
        <div className="relative w-full h-full">
          <Image
            src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1400&q=80&auto=format&fit=crop"
            alt="CJS Command Center — real-time client dashboard"
            fill
            className="object-cover object-center rounded-xl"
            draggable={false}
          />
          {/* Gold overlay tint to match brand */}
          <div className="absolute inset-0 bg-gradient-to-br from-[rgba(6,5,3,0.5)] via-transparent to-[rgba(201,162,39,0.08)] rounded-xl pointer-events-none" />

          {/* Floating stat pills */}
          <div className="absolute top-4 left-4 flex gap-2 flex-wrap">
            {[
              "Phase 1 — Brief",
              "Phase 4 — Production",
              "Phase 7 — Publish",
            ].map((label) => (
              <div
                key={label}
                className="bg-[rgba(6,5,3,0.75)] border border-[rgba(201,162,39,0.3)] backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-mono text-[#c9a227] tracking-widest"
              >
                {label}
              </div>
            ))}
          </div>

          {/* Bottom metric bar */}
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between bg-[rgba(6,5,3,0.8)] border border-[rgba(201,162,39,0.15)] backdrop-blur-md rounded-xl px-5 py-3">
            {[
              { value: "15", label: "Videos / Batch" },
              { value: "8", label: "Pipeline Phases" },
              { value: "100%", label: "Client Visibility" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-display text-xl font-black text-[#c9a227]">
                  {stat.value}
                </p>
                <p className="text-[9px] font-mono text-[#6b6252] tracking-wider uppercase mt-0.5">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </ContainerScroll>
    </section>
  );
}
