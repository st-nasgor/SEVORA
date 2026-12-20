import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import MaskLines from '@/components/MaskLines'
import { steps } from '@/data/content'

gsap.registerPlugin(ScrollTrigger)

// Satu layar yang "dikunci": scroll ke bawah menggeser kartu ke samping.
export default function Process() {
  const root = useRef(null)
  const track = useRef(null)

  useGSAP(
    () => {
      const dist = () => Math.max(track.current.scrollWidth - window.innerWidth, 200)
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: root.current, start: 'top top', end: () => '+=' + dist(),
          scrub: 1, pin: true, anticipatePin: 1, invalidateOnRefresh: true,
        },
      })
      tl.to(track.current, { x: () => -dist() }, 0).to('[data-prog]', { scaleX: 1 }, 0)
    },
    { scope: root }
  )

  return (
    <section ref={root} className="flex h-svh flex-col justify-center overflow-hidden bg-paper">
      <div className="mx-auto w-full max-w-3xl px-6">
        <MaskLines lines={['Dari biji ke sabun', 'dalam empat langkah.']} className="font-display text-4xl font-bold leading-tight" />
      </div>

      <div ref={track} className="mt-8 flex w-max gap-4 px-6">
        {steps.map((s, i) => (
          <article key={s.title} className="flex w-[80vw] max-w-md shrink-0 flex-col rounded-3xl bg-white p-6 ring-1 ring-mist">
            <span className="outline-text font-display text-7xl font-bold leading-none">{i + 1}</span>
            <h3 className="mt-4 font-display text-2xl font-bold">{s.title}</h3>
            <p className="mt-2 flex-1 leading-relaxed text-ink/75">{s.text}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {s.chips.map((c) => (
                <span key={c} className="rounded-full bg-flesh/60 px-3 py-1 text-xs font-semibold text-skin">{c}</span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="mx-6 mt-8 h-[3px] bg-mist sm:mx-auto sm:w-full sm:max-w-3xl">
        <div data-prog className="h-full origin-left scale-x-0 bg-skin" />
      </div>
    </section>
  )
}
