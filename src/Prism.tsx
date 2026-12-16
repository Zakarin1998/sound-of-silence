/** Static, decorative vector artwork. No canvas, animation or external assets. */
export default function Prism() {
  const waves = Array.from({ length: 9 }, (_, i) => {
    const spread = (i - 4) * 4.7;
    return Array.from({ length: 121 }, (_, j) => {
      const t = j / 120;
      const x = 340 + 300 * t;
      const y = 172 + 23 * Math.sin(t * Math.PI * 3.1) * Math.sin(t * Math.PI / 2)
        + spread * Math.pow(t, .8);
      return (j === 0 ? 'M' : 'L') + x.toFixed(2) + ' ' + y.toFixed(2);
    }).join(' ');
  });
  return (
    <svg className="prism-static" viewBox="0 0 640 330" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="prism-face" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#b8c5bb" stopOpacity=".19" />
          <stop offset="1" stopColor="#b8c5bb" stopOpacity=".015" />
        </linearGradient>
        <linearGradient id="prism-side" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#b8c5bb" stopOpacity=".045" />
          <stop offset="1" stopColor="#b8c5bb" stopOpacity=".12" />
        </linearGradient>
        <linearGradient id="prism-input" gradientUnits="userSpaceOnUse" x1="0" y1="172" x2="280" y2="172">
          <stop stopColor="#b8c5bb" stopOpacity=".03" />
          <stop offset=".7" stopColor="#eeefeb" stopOpacity=".8" />
          <stop offset="1" stopColor="#eeefeb" stopOpacity=".95" />
        </linearGradient>
        <linearGradient id="prism-output" gradientUnits="userSpaceOnUse" x1="340" y1="172" x2="640" y2="172">
          <stop stopColor="#b8c5bb" stopOpacity=".58" />
          <stop offset=".42" stopColor="#b8c5bb" stopOpacity=".46" />
          <stop offset="1" stopColor="#b8c5bb" stopOpacity=".09" />
        </linearGradient>
      </defs>
      <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.15">
        <path d="M266 52 L167 246 L309 248 Z" fill="url(#prism-face)" stroke="#b8c5bb" strokeOpacity=".78" />
        <path d="M266 52 L380 225 L309 248 Z" fill="url(#prism-side)" stroke="#b8c5bb" strokeOpacity=".40" />
        <path d="M167 246 L292 208 L380 225" fill="none" stroke="#b8c5bb" strokeOpacity=".29" />
        <path d="M0 172 H280" fill="none" stroke="url(#prism-input)" strokeWidth="1.6" />
        <path d="M280 172 L340 172" fill="none" stroke="#eeefeb" strokeOpacity=".52" />
        <path d="M280 172 L350 158 L365 185 Z" fill="#b8c5bb" fillOpacity=".06" />
        <g fill="none" stroke="url(#prism-output)" strokeWidth=".95">
          {waves.map((wave, i) => <path key={i} d={wave} />)}
        </g>
      </g>
    </svg>
  );
}
