import { tape } from './props.js';
export const it = (inner, { x = 0, y = 0, w = 30, r = 0, c = '', f } = {}) =>
  `<div class="it ${c}" style="--x:${x};--y:${y};--w:${w};--r:${r}deg${f ? `;--f:${f}` : ''}">${inner}</div>`;
export const img = (p, cls = '') =>
  `<img class="${cls}" src="${p.src}" alt="${p.cap || 'Photo'}" loading="lazy" decoding="async" style="aspect-ratio:${p.ratio};object-position:${p.pos}" onload="this.classList.add('ok')" onerror="this.classList.add('bad')">`;
export const polaroid = (p, o = {}, t = '#f4b6c2') =>
  it(`${tape(t)}${img(p)}<figcaption>${p.cap}</figcaption>`, { ...o, c: 'pol ' + (o.c || '') });
