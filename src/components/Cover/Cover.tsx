export function Cover() {
  return (
    <svg className="w-full rounded-[15px]" viewBox="0 0 440 154" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x2=".2" y2="1">
          <stop stopColor="#3631ae" />
          <stop offset=".46" stopColor="#9469f9" />
          <stop offset=".78" stopColor="#ffb5bc" />
          <stop offset="1" stopColor="#ffdda5" />
        </linearGradient>
        <radialGradient id="halo">
          <stop stopColor="#ffddab" />
          <stop offset="1" stopColor="#ffb09d" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="440" height="154" fill="url(#sky)" />
      <circle cx="284" cy="88" r="105" fill="url(#halo)" />
      <circle cx="284" cy="88" r="29" fill="#fff4dc" />
      {Array.from({ length: 70 }, (_, i) => (
        <circle
          key={i}
          cx={(i * 137) % 440}
          cy={(i * i * 13) % 79}
          r={(i % 3) * 0.32 + 0.25}
          fill="white"
          opacity=".7"
        />
      ))}
      {['#ae7ade', '#8257d5', '#563bc1', '#36279b', '#201966'].map((fill, k) => {
        const points = Array.from({ length: 221 }, (_, i) => {
          const x = i * 2
          const y =
            85 +
            k * 14 -
            Math.abs(x - 225) * 0.14 +
            Math.sin(x / 48 + k * 4) * 18 +
            Math.sin(x / 17 + k) * 5 +
            Math.sin(x / 6 + k) * 2 +
            Math.sin(i * 73 + k) * 1.6
          return x + ',' + y.toFixed(1)
        })
        return <polygon key={fill} fill={fill} points={'0,160 ' + points.join(' ') + ' 440,160'} />
      })}
    </svg>
  )
}
