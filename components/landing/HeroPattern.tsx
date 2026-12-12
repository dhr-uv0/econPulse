// Deterministic decorative backdrop for the dark hero panel: a faint field of
// crossing lines (evoking supply/demand curves), seeded so server and client
// render identically — no randomness, no images, no gradients.
function seededRandom(seed: number) {
  let s = seed
  return () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
}

export function HeroPattern() {
  const rand = seededRandom(17)
  const lines = Array.from({ length: 14 }, (_, i) => {
    const y0 = rand() * 100
    const y1 = y0 + (rand() - 0.5) * 70
    const x0 = (i / 14) * 100 + rand() * 4
    return { x0, y0, x1: x0 + 18 + rand() * 10, y1 }
  })

  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07]"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {lines.map((l, i) => (
        <line key={i} x1={l.x0} y1={l.y0} x2={l.x1} y2={l.y1} stroke="var(--accent)" strokeWidth="0.3" vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  )
}
