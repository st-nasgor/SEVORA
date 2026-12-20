import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { scroll } from '@/lib/scroll'
import Hero from '@/sections/Hero'
import Strip from '@/sections/Strip'
import Statement from '@/sections/Statement'
import Stats from '@/sections/Stats'
import Compare from '@/sections/Compare'
import Process from '@/sections/Process'
import Evidence from '@/sections/Evidence'
import Mechanism from '@/sections/Mechanism'
import Conclusion from '@/sections/Conclusion'
import Footer from '@/sections/Footer'
import PriceDetails from '@/pages/PriceDetails'
import { useRoute } from '@/lib/router'

gsap.registerPlugin(ScrollTrigger)

const reduceMotion =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function App() {
  const route = useRoute()
  const isPriceDetails = route === '/price-details'

  useEffect(() => {
    document.title = isPriceDetails
      ? 'Budget Plan | Avocado Seed Antiseptic Soap'
      : 'Avocado Seed Antiseptic Soap'
    ScrollTrigger.refresh()
  }, [isPriceDetails])

  useEffect(() => {
    if (reduceMotion) {
      gsap.globalTimeline.timeScale(50) // animasi langsung selesai
      return
    }
    // Lenis + GSAP berbagi satu ticker supaya ScrollTrigger tetap sinkron
    const lenis = new Lenis({ lerp: 0.1 })
    scroll.lenis = lenis
    lenis.on('scroll', (e) => {
      scroll.velocity = e.velocity
      ScrollTrigger.update()
    })
    const tick = (t) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    // Hitung ulang posisi setelah font selesai dimuat
    document.fonts?.ready.then(() => ScrollTrigger.refresh())

    const bar = gsap.to('#progress', {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
    })

    return () => {
      bar.scrollTrigger?.kill()
      bar.kill()
      gsap.ticker.remove(tick)
      lenis.destroy()
      scroll.lenis = null
      scroll.velocity = 0
    }
  }, [])

  return (
    <>
      <div id="progress" className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left scale-x-0 bg-skin" />
      {isPriceDetails ? (
        <PriceDetails />
      ) : (
        <main>
          <Hero />
          <Strip />
          <Statement />
          <Stats />
          <Compare />
          <Process />
          <Evidence />
          <Mechanism />
          <Conclusion />
        </main>
      )}
      <Footer />
    </>
  )
}
