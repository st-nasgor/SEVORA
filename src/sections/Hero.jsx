import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import MaskLines from '@/components/MaskLines'
import { scrollToEl } from '@/lib/scroll'

gsap.registerPlugin(ScrollTrigger)

const chips = [
  { big: '18,53 mm', small: 'zona hambat F3', cls: 'self-start rotate-[-3deg]' },
  { big: 'Lolos SNI', small: 'sabun mandi padat', cls: 'self-end rotate-[2deg]' },
  { big: 'Cold process', small: 'tanpa panas lama', cls: 'self-start rotate-[-1deg]' },
]

export default function Hero() {
  const ref = useRef(null)

  useGSAP(
    () => {
      gsap.from('[data-fade]', { opacity: 0, y: 16, duration: 0.8, stagger: 0.12, delay: 1.1, ease: 'power3.out' })
      gsap.from('[data-chip]', { scale: 0.6, opacity: 0, duration: 0.7, stagger: 0.14, delay: 1.5, ease: 'back.out(1.8)' })
      // Setiap chip bergeser dengan kecepatan berbeda saat scroll (paralaks)
      gsap.utils.toArray('[data-chip]').forEach((el, i) => {
        gsap.to(el, {
          y: -50 - i * 35, ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
        })
      })
    },
    { scope: ref }
  )

  return (
    <header ref={ref} className="relative isolate overflow-hidden">
      <div className="blob -left-20 top-24 size-72 bg-flesh" />
      <div className="blob -right-24 bottom-32 size-80 bg-skin/30 [animation-delay:-6s]" />

      <div className="mx-auto flex min-h-svh max-w-3xl flex-col justify-between px-6 pb-10 pt-[max(1.5rem,env(safe-area-inset-top))]">
        <p data-fade className="text-sm font-medium text-skin/80">SMAN 1 Surabaya</p>

        <div className="py-10">
          <MaskLines
            as="h1"
            onScroll={false}
            delay={0.25}
            lines={['Biji alpukat', 'yang kamu buang', 'bisa melawan', 'bakteri.']}
            className="font-display text-[clamp(2.3rem,10.5vw,5.5rem)] font-bold leading-[1.02] tracking-tight"
          />
          <p data-fade className="mt-6 max-w-md text-lg leading-relaxed text-ink/75">
            Kami mengubah limbah biji alpukat menjadi sabun antiseptik, lalu mengujinya langsung pada bakteri penyebab bisul dan jerawat.
          </p>
          <div data-fade className="mt-7 flex flex-wrap gap-3">
            <button onClick={() => scrollToEl('#bukti')}
              className="rounded-full bg-skin px-6 py-3.5 font-semibold text-paper transition-transform active:scale-95">
              Lihat buktinya
            </button>
            <a href="/FULL_PAPER.pdf" download
              className="rounded-full border border-skin/30 px-6 py-3.5 font-semibold text-skin transition-transform active:scale-95">
              Unduh makalah
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {chips.map((c) => (
            <div key={c.big} data-chip className={`rounded-2xl bg-white px-4 py-3 shadow-sm ring-1 ring-mist ${c.cls}`}>
              <p className="font-display text-xl font-bold leading-none">{c.big}</p>
              <p className="mt-1 text-xs text-ink/60">{c.small}</p>
            </div>
          ))}
        </div>
      </div>
    </header>
  )
}
