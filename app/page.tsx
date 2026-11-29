import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import Work from '@/components/Work'
import Process from '@/components/Process'
import TechStack from '@/components/TechStack'
import About from '@/components/About'
import Pricing from '@/components/Pricing'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col selection:bg-blue-500 selection:text-white" style={{ backgroundColor: 'var(--bg-page)', color: 'var(--text-primary)' }}>
      <Navbar />
      <main className="flex-1 w-full pt-20">
        <Hero />
        <Services />
        <Work />
        <Process />
        <TechStack />
        <About />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
