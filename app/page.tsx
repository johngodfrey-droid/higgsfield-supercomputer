import { Navbar } from '@/components/ui/Navbar'
import { CustomCursor } from '@/components/ui/CustomCursor'
import { Hero } from '@/components/sections/Hero'
import { Showcase } from '@/components/sections/Showcase'
import { Thesis } from '@/components/sections/Thesis'
import { GrowthDivision } from '@/components/sections/GrowthDivision'
import { VFXDivision } from '@/components/sections/VFXDivision'
import { Portfolio } from '@/components/sections/Portfolio'
import { Flywheel } from '@/components/sections/Flywheel'
import { Pricing } from '@/components/sections/Pricing'
import { Differentiators } from '@/components/sections/Differentiators'
import { Contact } from '@/components/sections/Contact'
import { Footer } from '@/components/sections/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-[#060503] text-[#f0ebe0] overflow-x-hidden">
      <div className="hidden lg:block">
        <CustomCursor />
      </div>
      <Navbar />
      <Hero />
      <Showcase />
      <Thesis />
      <GrowthDivision />
      <VFXDivision />
      <Portfolio />
      <Flywheel />
      <Pricing />
      <Differentiators />
      <Contact />
      <Footer />
    </main>
  )
}
