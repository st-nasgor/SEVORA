import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export const fmt = (n, d = 2) => Number(n).toFixed(d).replace('.', ',')

// Regresi linear sederhana: dipakai untuk menghitung kemiringan dan R² dari data penelitian.
export function linreg(pts) {
  const n = pts.length
  const mx = pts.reduce((s, p) => s + p.x, 0) / n
  const my = pts.reduce((s, p) => s + p.y, 0) / n
  let sxx = 0, sxy = 0, syy = 0
  pts.forEach((p) => {
    sxx += (p.x - mx) ** 2
    sxy += (p.x - mx) * (p.y - my)
    syy += (p.y - my) ** 2
  })
  return { slope: sxy / sxx, r2: (sxy * sxy) / (sxx * syy) }
}
