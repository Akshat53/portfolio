'use client';

import { useEffect, useRef } from 'react';

// The hero necklace: a fine bead chain falling to one diamond, lit like a showcase piece. The stone is drawn facet by
// facet, and each facet is shaded from the direction of the light, which follows the pointer.
// Server-rendered with the light at the top left, so it is complete without JavaScript.

const R = 58; // stone radius, in viewBox units
const CY = 22 + R; // stone centre, below the bail
const REST = 318; // resting light direction, degrees clockwise from the top

type Facet = { pts: string; az: number; ring: 0 | 1 | 2 | 3; i: number };

const at = (r: number, deg: number): [number, number] => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [r * Math.cos(a), CY + r * Math.sin(a)];
};
const poly = (...p: [number, number][]) => p.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' ');

const FACETS: Facet[] = (() => {
  const out: Facet[] = [];
  const T = (k: number) => at(R * 0.5, 22.5 + 45 * k); // table corners
  const M = (k: number) => at(R * 0.76, 45 * k); // where star, kite and girdle facets meet
  const G = (j: number) => at(R, 22.5 * j); // girdle
  let i = 0;
  out.push({ pts: poly(...Array.from({ length: 8 }, (_, k) => T(k))), az: 0, ring: 0, i: i++ });
  for (let k = 0; k < 8; k++) {
    out.push({ pts: poly(T(k), T(k + 1), M(k + 1)), az: 45 * (k + 1), ring: 1, i: i++ });
    out.push({ pts: poly(M(k), T(k), M(k + 1), G(2 * k + 1)), az: 22.5 + 45 * k, ring: 2, i: i++ });
    out.push({ pts: poly(M(k), G(2 * k - 1), G(2 * k)), az: 45 * k - 11.25, ring: 3, i: i++ });
    out.push({ pts: poly(M(k), G(2 * k), G(2 * k + 1)), az: 45 * k + 11.25, ring: 3, i: i++ });
  }
  return out;
})();

// diamond on green velvet: the shadows pick up the cloth, the lit facets go to white
const STOPS: [number, number, number][] = [
  [70, 118, 102],
  [208, 230, 221],
  [255, 255, 255],
];
const mix = (a: number[], b: number[], t: number) => a.map((v, n) => Math.round(v + (b[n] - v) * t));

function shade(f: Facet, light: number) {
  const d = ((f.az - light) * Math.PI) / 180;
  const direct = Math.max(0, Math.cos(d)) ** 2;
  const bounce = Math.max(0, Math.cos(2 * d)) ** 3; // light returning from the far side of the stone
  const grain = ((f.i * 37) % 11) / 11 - 0.5;
  let v: number;
  if (f.ring === 0) v = 0.74 + 0.12 * Math.cos(d * 0.5);
  else if (f.ring === 1) v = 0.3 + 0.52 * direct + 0.2 * bounce;
  else if (f.ring === 2) v = 0.2 + 0.6 * direct + 0.14 * bounce;
  else v = 0.12 + 0.5 * direct + 0.32 * bounce;
  v = Math.min(1, Math.max(0, v + grain * 0.12));
  const c = v < 0.5 ? mix(STOPS[0], STOPS[1], v * 2) : mix(STOPS[1], STOPS[2], (v - 0.5) * 2);
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}

// the two sides of the chain, falling from above the page to the clasp of the pendant
const LEFT = 'M 40 -12 C 120 170 240 290 300 318';
const RIGHT = 'M 560 -12 C 480 170 360 290 300 318';

export default function Necklace() {
  const stone = useRef<SVGGElement>(null);

  useEffect(() => {
    const g = stone.current;
    if (!g) return;
    const facets = Array.from(g.querySelectorAll<SVGPolygonElement>('polygon'));
    const paint = (light: number) => facets.forEach((el, n) => el.setAttribute('fill', shade(FACETS[n], light)));
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = 0;
    let light = REST;
    let target = REST;
    let last = 0;
    const settle = () => {
      const diff = ((target - light + 540) % 360) - 180;
      light += diff * 0.14;
      paint(light);
      raf = Math.abs(diff) > 0.2 ? requestAnimationFrame(settle) : 0;
    };
    const onMove = (e: PointerEvent) => {
      const b = g.getBoundingClientRect();
      const dx = e.clientX - (b.left + b.width / 2);
      const dy = e.clientY - (b.top + b.height / 2);
      target = (Math.atan2(dx, -dy) * 180) / Math.PI;
      last = performance.now();
      if (!raf) raf = requestAnimationFrame(settle);
    };

    // once the stone has settled on its chain, turn it through the light one time
    const t0 = performance.now() + 2300;
    let intro = requestAnimationFrame(function turn(t: number) {
      if (last) return; // the visitor has taken over
      const p = Math.min(1, Math.max(0, (t - t0) / 2200));
      const eased = 1 - (1 - p) ** 3;
      light = REST - 200 * (1 - eased);
      paint(light);
      if (p < 1) intro = requestAnimationFrame(turn);
    });

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(intro);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <svg className="qj-necklace" viewBox="0 0 600 480" aria-hidden="true" focusable="false">
      <defs>
        <mask id="qj-fall" maskUnits="userSpaceOnUse" x="0" y="-20" width="600" height="360">
          <path className="qj-fall" d={LEFT} pathLength={1} fill="none" stroke="#fff" strokeWidth="14" />
          <path className="qj-fall" d={RIGHT} pathLength={1} fill="none" stroke="#fff" strokeWidth="14" />
        </mask>
        <linearGradient id="qj-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f3dc9c" />
          <stop offset="0.5" stopColor="#d0a851" />
          <stop offset="1" stopColor="#a67c2c" />
        </linearGradient>
        <radialGradient id="qj-lamp">
          <stop offset="0" stopColor="#fff3cf" stopOpacity="0.42" />
          <stop offset="0.45" stopColor="#fff3cf" stopOpacity="0.12" />
          <stop offset="1" stopColor="#fff3cf" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g mask="url(#qj-fall)" fill="none" stroke="#d9b766" strokeWidth="3" strokeLinecap="round" strokeDasharray="0.01 5.6">
        <path d={LEFT} />
        <path d={RIGHT} />
      </g>
      <g transform="translate(300 318)">
        <g className="qj-pendant">
          <circle className="qj-halo" cx="0" cy={CY} r={R * 2.7} fill="url(#qj-lamp)" />
          <ellipse cx="0" cy="10" rx="5" ry="10.5" fill="none" stroke="url(#qj-gold)" strokeWidth="2.8" />
          <circle cx="0" cy={CY} r={R + 5} fill="#062119" stroke="url(#qj-gold)" strokeWidth="3.4" />
          <g ref={stone} stroke="rgba(6,33,25,0.3)" strokeWidth="0.5" strokeLinejoin="round">
            {FACETS.map((f) => (
              <polygon key={f.i} points={f.pts} fill={shade(f, REST)} />
            ))}
          </g>
          <g transform={`translate(-21 ${CY - 24})`}>
            <path className="qj-spark" d="M0 -17 L2.6 -2.6 L17 0 L2.6 2.6 L0 17 L-2.6 2.6 L-17 0 L-2.6 -2.6 Z" fill="#fff" />
          </g>
        </g>
      </g>
    </svg>
  );
}
