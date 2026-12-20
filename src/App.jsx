import { useEffect, useRef, useState } from 'react'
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
import BudgetPlan from '@/pages/BudgetPlan'
import { useRoute } from '@/lib/router'

gsap.registerPlugin(ScrollTrigger)

const reduceMotion =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function App() {
  const route = useRoute()
  const [shownRoute, setShownRoute] = useState(route)
  const shownRef = useRef(route)
  const overlayRef = useRef(null)
  const contentRef = useRef(null)
  const tlRef = useRef(null)
  const isBudgetPlan = shownRoute === '/budget-plan'

  // Transisi halaman: tirai hijau menyapu naik, konten ditukar, lalu tirai keluar.
  useEffect(() => {
    if (route === shownRef.current) return
    const target = route
    const overlay = overlayRef.current
    const swap = () => {
      shownRef.current = target
      setShownRoute(target)
      if (scroll.lenis) scroll.lenis.scrollTo(0, { immediate: true, force: true })
      window.scrollTo(0, 0)
    }
    if (reduceMotion || !overlay) {
      swap()
      return
    }
    tlRef.current?.kill()
    scroll.lenis?.stop()
    gsap.set(overlay, { display: 'block', yPercent: 100 })
    const tl = gsap.timeline({
      onComplete: () => {
        tlRef.current = null
        scroll.lenis?.start()
      },
    })
    tlRef.current = tl
    tl.to(overlay, { yPercent: 0, duration: 0.42, ease: 'power3.inOut' })
      .add(() => {
        swap()
        if (contentRef.current) {
          gsap.fromTo(contentRef.current, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: 'power2.out', clearProps: 'opacity' })
        }
      })
      .to(overlay, { yPercent: -100, duration: 0.5, ease: 'power3.inOut' }, '+=0.05')
      .set(overlay, { display: 'none' })
  }, [route])

  useEffect(() => () => {
    tlRef.current?.kill()
    scroll.lenis?.start()
  }, [])

  useEffect(() => {
    document.title = isBudgetPlan
      ? 'Budget Plan | Avocado Seed Antiseptic Soap'
      : 'Avocado Seed Antiseptic Soap'
    ScrollTrigger.refresh()
  }, [isBudgetPlan])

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
      <div ref={contentRef}>
        {isBudgetPlan ? (
          <BudgetPlan />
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
        <Footer onBudgetPlan={isBudgetPlan} />
      </div>
      <div ref={overlayRef} aria-hidden="true" style={{ display: 'none' }}
        className="fixed inset-0 z-[100] border-t-[6px] border-flesh bg-skin" />
    </>
  )
}
