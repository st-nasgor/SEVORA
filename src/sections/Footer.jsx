import MaskLines from '@/components/MaskLines'

export default function Footer() {
  return (
    <footer className="bg-ink px-6 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-16 text-paper">
      <div className="mx-auto max-w-3xl">
        <MaskLines lines={['Ingin tahu', 'lebih dalam?']} className="font-display text-5xl font-bold leading-tight" />
        <p className="mt-4 max-w-sm text-paper/70">Metode, data mentah, dan daftar pustaka lengkap ada di makalah.</p>
        <a href="/FULL_PAPER.pdf" download
          className="mt-8 inline-flex rounded-full bg-flesh px-7 py-4 font-semibold text-skin transition-transform active:scale-95">
          Unduh makalah lengkap (PDF)
        </a>
        <p className="mt-14 max-w-md text-xs leading-relaxed text-paper/50">
          Hasil uji laboratorium skala penelitian sekolah, belum diuji klinis pada manusia. SMA Negeri 1 Surabaya, 2026.
        </p>
      </div>
    </footer>
  )
}
