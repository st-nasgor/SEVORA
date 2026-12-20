// Status scroll global: dibaca oleh marquee, skew, dll.
export const scroll = { velocity: 0, lenis: null }

export function scrollToEl(selector) {
  if (scroll.lenis) scroll.lenis.scrollTo(selector, { offset: -8, duration: 1.4 })
  else document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' })
}
