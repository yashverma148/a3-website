// Shared SVG defs: liquid (goo) filters, image warp filter and the A3 mark glyph.
// Rendered once at the top of the app.
export default function GooFilters() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <filter id="goo">
          <feGaussianBlur in="SourceGraphic" stdDeviation="14" />
          <feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 24 -10" />
        </filter>
        <filter id="gb" x="-20%" y="-70%" width="140%" height="240%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="6" />
          <feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 20 -8" />
        </filter>
        <filter id="warp">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves="2" result="n">
            <animate attributeName="baseFrequency" dur="7s" values=".012 .02;.022 .012;.012 .02" repeatCount="indefinite" />
          </feTurbulence>
          <feDisplacementMap id="dm" in="SourceGraphic" in2="n" scale="0" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <text id="a3" x="150" y="205" textAnchor="middle" fontSize="190" fontWeight="700" letterSpacing="-8">A3</text>
      </defs>
    </svg>
  )
}
