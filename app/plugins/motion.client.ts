// Client-only motion layer, ported from the original page script:
// scroll reveal (+ staggered delays), number counters, card spotlight,
// avatar parallax, orbiting dot radius and the experience timeline progress line.
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.hook('app:mounted', () => {
    const calm = matchMedia('(prefers-reduced-motion:reduce)').matches

    // ---- reveal + counters ----
    const els = document.querySelectorAll<HTMLElement>(
      'h2,.sub,.eye:not(ellipse),.card,.stackrow,.proc li,.box,.tl details,.fq,.stats>div,blockquote,.hl li',
    )
    els.forEach((e, i) => {
      e.classList.add('rv')
      e.style.transitionDelay = (i % 4) * 70 + 'ms'
    })

    const count = (n: HTMLElement) => {
      const to = +(n.dataset.count || 0)
      const s = performance.now()
      if (calm) { n.textContent = String(to); return }
      const f = (now: number) => {
        const p = Math.min((now - s) / 1200, 1)
        n.textContent = String(Math.round(to * (1 - Math.pow(1 - p, 3))))
        if (p < 1) requestAnimationFrame(f)
      }
      f(s)
    }

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((x) => {
          if (!x.isIntersecting) return
          const t = x.target as HTMLElement
          t.classList.add('in')
          t.querySelectorAll<HTMLElement>('[data-count]').forEach(count)
          io.unobserve(t)
        })
      }, { threshold: 0.1 })
      els.forEach(e => io.observe(e))
    } else {
      els.forEach(e => e.classList.add('in'))
    }

    if (calm) return

    // ---- card spotlight follows the cursor ----
    document.addEventListener('mousemove', (e) => {
      const c = (e.target as Element)?.closest?.('.card') as HTMLElement | null
      if (!c) return
      const r = c.getBoundingClientRect()
      c.style.setProperty('--mx', e.clientX - r.left + 'px')
      c.style.setProperty('--my', e.clientY - r.top + 'px')
    })

    // ---- avatar parallax ----
    const av = document.querySelector<HTMLElement>('.av')
    document.addEventListener('mousemove', (e) => {
      if (!av) return
      const x = (e.clientX / innerWidth - 0.5) * 14
      const y = (e.clientY / innerHeight - 0.5) * 14
      av.style.transform = `translate(${x}px,${y}px)`
    })

    // ---- orbiting dot radius tracks avatar size ----
    const orb = document.querySelector<HTMLElement>('.orb')
    if (orb && av) {
      const rr = () => orb.style.setProperty('--r', av.offsetWidth * 0.42 + 'px')
      rr()
      addEventListener('resize', rr)
    }

    // ---- timeline progress line ----
    const tl = document.querySelector<HTMLElement>('.tl')
    const tp = () => {
      if (!tl) return
      const r = tl.getBoundingClientRect()
      const p = Math.max(0, Math.min(1, (innerHeight * 0.6 - r.top) / r.height))
      tl.style.setProperty('--tlh', p * 100 + '%')
    }
    addEventListener('scroll', tp, { passive: true })
    tp()
  })
})
