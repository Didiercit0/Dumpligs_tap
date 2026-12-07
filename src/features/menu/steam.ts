// Soft canvas steam: particles rise, swell and fade from a source rectangle (the steamer).
type Puff = { x: number; y: number; vx: number; vy: number; r: number; grow: number; age: number; ttl: number; a: number; seed: number }

export function createSteam(canvas: HTMLCanvasElement, source: () => DOMRect | undefined) {
  const ctx = canvas.getContext('2d')!
  const sprite = document.createElement('canvas')
  sprite.width = sprite.height = 128
  const sctx = sprite.getContext('2d')!
  const g = sctx.createRadialGradient(64, 64, 0, 64, 64, 64)
  g.addColorStop(0, 'rgba(255,251,242,.6)')
  g.addColorStop(.45, 'rgba(255,248,236,.22)')
  g.addColorStop(1, 'rgba(255,248,236,0)')
  sctx.fillStyle = g
  sctx.fillRect(0, 0, 128, 128)

  const puffs: Puff[] = []
  let mode: 'idle' | 'open' | 'off' = 'off'
  let raf = 0, last = 0, budget = 0, visible = true
  let dirty: { left: number; top: number; right: number; bottom: number } | undefined

  function spawn(count: number, big = false) {
    const box = source()
    if (!box) return
    const c = canvas.getBoundingClientRect()
    const w = box.width
    // Closed: wisps leak from the lid seam. Open: vapor rises from the whole basket mouth.
    const open = mode === 'open' || big
    for (let i = 0; i < count; i++) {
      const x = box.left - c.left + w * (open ? .18 + Math.random() * .64 : Math.random() < .5 ? .04 + Math.random() * .1 : .86 + Math.random() * .1)
      const y = box.top - c.top + box.height * (open ? .3 + Math.random() * .15 : .5)
      const r = w * (big ? .14 + Math.random() * .12 : open ? .07 + Math.random() * .06 : .035 + Math.random() * .03)
      puffs.push({
        x, y, r,
        vx: (Math.random() - .5) * w * (big ? .5 : .08),
        vy: -w * (big ? .45 + Math.random() * .5 : .12 + Math.random() * .12),
        grow: r * (big ? 1.6 : 1.1),
        age: 0,
        ttl: big ? 1.6 + Math.random() : 2.2 + Math.random() * 1.6,
        a: big ? .72 : open ? .55 : .35,
        seed: Math.random() * 6.28,
      })
    }
  }

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2)
    canvas.width = canvas.clientWidth * dpr
    canvas.height = canvas.clientHeight * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    dirty = undefined
  }

  function frame(now: number) {
    const dt = Math.min(.05, (now - last) / 1000 || 0)
    last = now
    budget += dt * (mode === 'open' ? 9 : mode === 'idle' ? 2.2 : 0)
    if (budget >= 1) {
      const count = Math.floor(budget)
      spawn(count)
      budget -= count
    }
    // Clear only the rectangle touched on the previous frame, including its pixel edges.
    if (dirty) ctx.clearRect(dirty.left, dirty.top, dirty.right - dirty.left, dirty.bottom - dirty.top)
    let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity
    for (let i = puffs.length - 1; i >= 0; i--) {
      const p = puffs[i]
      p.age += dt
      if (p.age >= p.ttl) { puffs.splice(i, 1); continue }
      const t = p.age / p.ttl
      p.x += (p.vx + Math.sin(p.seed + p.age * 1.7) * p.r * .6) * dt
      p.y += p.vy * dt
      p.vy *= 1 - dt * .35
      p.vx *= 1 - dt * .8
      const r = p.r + p.grow * t
      ctx.globalAlpha = p.a * Math.min(1, t * 6) * (1 - t) ** 1.4
      ctx.drawImage(sprite, p.x - r, p.y - r, r * 2, r * 2)
      left = Math.min(left, p.x - r)
      top = Math.min(top, p.y - r)
      right = Math.max(right, p.x + r)
      bottom = Math.max(bottom, p.y + r)
    }
    dirty = puffs.length ? { left: Math.floor(left), top: Math.floor(top), right: Math.ceil(right), bottom: Math.ceil(bottom) } : undefined
    ctx.globalAlpha = 1
    raf = visible && (puffs.length || mode !== 'off') ? requestAnimationFrame(frame) : 0
  }

  function wake() {
    if (!raf && visible) { last = performance.now(); raf = requestAnimationFrame(frame) }
  }

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible) wake()
    else {
      cancelAnimationFrame(raf)
      raf = 0
    }
  })
  io.observe(canvas)
  addEventListener('resize', resize)
  resize()

  return {
    set(next: typeof mode) { mode = next; wake() },
    burst(count: number) { spawn(count, true); wake() },
    destroy() {
      cancelAnimationFrame(raf)
      io.disconnect()
      removeEventListener('resize', resize)
      if (dirty) ctx.clearRect(dirty.left, dirty.top, dirty.right - dirty.left, dirty.bottom - dirty.top)
    },
  }
}
