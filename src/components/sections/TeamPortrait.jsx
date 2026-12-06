const portraitStyles = {
  founder: 'portrait-founder',
  cofounder: 'portrait-cofounder',
  analyst: 'portrait-analyst',
  yash: 'portrait-yash',
}

function YashIllustration() {
  return (
    <>
      <circle className="yash-halo" cx="215" cy="48" r="52" />
      <path className="yash-suit" d="M35 190c5-43 35-67 81-75l24 17 24-17c46 8 76 32 81 75z" />
      <path className="yash-shirt" d="m113 119 27 18 27-18 17 15-17 56h-54l-17-56z" />
      <path className="yash-neck" d="M124 101h32v29c-8 12-24 12-32 0z" />
      <path className="yash-skin" d="M101 61c0-28 17-44 39-44s39 16 39 44v20c0 25-18 43-39 43s-39-18-39-43z" />
      <path className="yash-ear" d="M103 65c-12-5-13 12-4 19l7 2m64-21c12-5 13 12 4 19l-7 2" />
      <path className="yash-hair" d="M100 67c-7-28 3-54 25-61 8-3 15-2 22 1 11-2 23 4 29 15 7 12 7 29 2 46l-8-12-3-15c-10 10-25 13-38 12-11 0-19-3-25-8z" />
      <path className="yash-hair-detail" d="m107 43 7-20m2 22 8-27m1 27 9-30m4 30 9-28m2 29 8-24m3 25 6-17" />
      <path className="yash-fringe" d="M105 57c7-8 12-7 17-15 5 6 10 5 16-4 5 7 11 5 17-3 5 7 12 5 19 0l6 22c-7-5-11-8-17-10-6 8-11 10-18 10-7 0-12-2-18-8-6 5-12 7-20 8z" />
      <path className="yash-brow" d="m113 67 15-3m23 0 15 3" />
      <path className="yash-eye" d="M115 76q6-5 12 0m28 0q6-5 12 0" />
      <circle className="yash-pupil" cx="121" cy="76" r="2" />
      <circle className="yash-pupil" cx="159" cy="76" r="2" />
      <path className="yash-nose" d="m140 75-3 19 6 2" />
      <path className="yash-mustache" d="M125 101c5-5 10-6 15-3 5-3 10-2 15 3-5 4-10 5-15 2-5 3-10 2-15-2z" />
      <path className="yash-smile" d="M130 109c6 4 14 4 20 0" />
      <circle className="yash-earring" cx="177" cy="82" r="2.5" />
      <path className="yash-lapel" d="m113 119 27 18-17 16-22-20m66-14-27 18 17 16 22-20" />
      <path className="yash-tie" d="m134 137 6 5 6-5 7 9-8 44h-10l-8-44z" />
      <path className="yash-tie-knot" d="m134 137 6-5 6 5-6 8z" />
    </>
  )
}

export default function TeamPortrait({ name, variant }) {
  const isYash = variant === 'yash'

  return (
    <div
      className={`team-portrait ${portraitStyles[variant] || 'portrait-analyst'}`}
      role="img"
      aria-label={isYash
        ? `Illustrated portrait of ${name}, based on his supplied photo`
        : `Illustrated avatar for ${name}; actual portrait not supplied`}
    >
      <svg viewBox="0 0 280 190" aria-hidden="true">
        {isYash ? (
          <YashIllustration />
        ) : (
          <>
            <circle className="portrait-orb" cx="218" cy="47" r="44" />
            <path className="portrait-body" d="M43 190c5-39 34-62 73-69l24 17 24-17c39 7 68 30 73 69z" />
            <path className="portrait-shirt" d="m116 122 24 16 24-16 17 12-17 56h-48l-17-56z" />
            <path className="portrait-neck" d="M124 104h32v29c-9 12-23 12-32 0z" />
            <ellipse className="portrait-skin" cx="140" cy="76" rx="39" ry="48" />
            <path className="portrait-hair" d="M101 70c-4-33 11-55 40-56 32-1 43 23 38 56l-10-17c-15-6-44-5-59 8z" />
            <path className="portrait-face" d="M123 79h1m31 0h1m-20 8-2 10m-9 9c9 7 18 7 27 0" />
            <path className="portrait-collar" d="m116 122 24 16-14 16-20-20m58-12-24 16 14 16 20-20" />
          </>
        )}
      </svg>
    </div>
  )
}
