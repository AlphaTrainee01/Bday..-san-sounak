export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const COLS = ['#e5546b', '#f2b544', '#5aa9c8', '#8bc17a', '#b583d6', '#f08fb0'];

export function countUp(el, to, ms = 1800, done) {
  if (reduced) { el.textContent = to; return done && done(); }
  const t0 = performance.now();
  const f = t => { const p = Math.min(1, (t - t0) / ms); el.textContent = Math.round(to * (1 - (1 - p) ** 4)); p < 1 ? requestAnimationFrame(f) : done && done(); };
  requestAnimationFrame(f);
}
export const letters = t => [...t].map((c, i) => `<span style="--i:${i}">${c}</span>`).join('');
export const balloons = (host, n = 14) => {
  if (reduced || host.children.length) return;
  host.innerHTML = Array.from({ length: n }, (_, i) =>
    `<i class="bl" style="--x:${Math.random() * 92}vw;--s:${48 + Math.random() * 40}px;--c:${COLS[i % 6]};--d:${10 + Math.random() * 9}s;animation-delay:${-Math.random() * 16}s"></i>`).join('');
};

// Glowing dust + confetti on one canvas.
export function createFx(cv) {
  const g = cv.getContext('2d'); let W, H, rain = false; const dust = [], conf = [];
  const size = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; }; size(); addEventListener('resize', size);
  for (let i = 0, N = reduced ? 0 : Math.min(60, innerWidth / 8 | 0); i < N; i++)
    dust.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.8 + .4, v: Math.random() * .25 + .05, p: Math.random() * 6 });
  const piece = (x, y, vx, vy, i) => conf.push({ x, y, vx, vy, w: Math.random() * 7 + 4, h: Math.random() * 4 + 3, c: COLS[i % 6], r: Math.random() * 6, vr: Math.random() * .4 - .2 });
  const burst = (n = 120) => { if (reduced) return; for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, s = Math.random() * 9 + 3; piece(W / 2, H * .4, Math.cos(a) * s, Math.sin(a) * s - 6, i); } };
  const loop = t => {
    g.clearRect(0, 0, W, H);
    for (const d of dust) { d.y -= d.v; d.x += Math.sin(t / 2000 + d.p) * .15; if (d.y < -5) { d.y = H + 5; d.x = Math.random() * W; }
      g.globalAlpha = .25 + .25 * Math.sin(t / 700 + d.p); g.fillStyle = '#f3d58a'; g.beginPath(); g.arc(d.x, d.y, d.r, 0, 6.3); g.fill(); }
    if (rain && !reduced && conf.length < 140 && Math.random() < .4) piece(Math.random() * W, -10, Math.random() * 2 - 1, Math.random() * 2 + 1.5, conf.length);
    g.globalAlpha = 1;
    for (let i = conf.length - 1; i >= 0; i--) {
      const c = conf[i]; c.vy += .14; c.vx *= .985; c.vy *= .99; c.x += c.vx; c.y += c.vy; c.r += c.vr;
      if (c.y > H + 20) { conf.splice(i, 1); continue; }
      g.save(); g.translate(c.x, c.y); g.rotate(c.r); g.fillStyle = c.c; g.fillRect(-c.w / 2, -c.h / 2, c.w, c.h); g.restore();
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
  return { burst, rain: v => { rain = v; } };
}
