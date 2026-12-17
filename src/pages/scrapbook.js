import { layouts } from '../data/photos.js';
import { polaroid, it, img } from '../components/polaroid.js';
import { flower, heart, star, camera, moon, curtains, border, tape } from '../components/props.js';

const L = layouts, hand = (t, o) => it(t, { ...o, c: 'hand ' + (o.c || '') });
const cell = (k, l) => `<div><b data-b="${k}"></b><small>${l}</small></div>`;

const PAGES = [
{ bg: '#efe2c6', ink: '#3a2a1c', html: () => [
  curtains(), it(moon(), { x: 38, y: 6, w: 24 }),
  it(`<h1 class="script">Happy<br>Birthday</h1>`, { x: 6, y: 30, w: 88, f: 15, c: 'ctr' }),
  hand(`<span data-b="headline"></span> ✦ <span data-b="birthLabel"></span>`, { x: 6, y: 62, w: 88, f: 5, c: 'ctr' }),
  polaroid(L.cover[0], { x: 6, y: 72, w: 40, r: -6 }), polaroid(L.cover[1], { x: 48, y: 78, w: 46, r: 5 }, '#a8d5c4'),
  polaroid(L.cover[2], { x: 26, y: 112, w: 40, r: -2 }, '#f2d27a'),
  it(flower('#e98aa6', 16), { x: 78, y: 66, r: 20 }), it(flower('#f2b544', 12), { x: 2, y: 124, r: -15 }), it(heart('#d9566f', 9), { x: 72, y: 112, r: 15 }),
  it(star(), { x: 14, y: 58 }), it(star('#d9566f', 5), { x: 88, y: 104 }), hand('scrapbook · vol. I', { x: 6, y: 152, w: 60, f: 5 }) ].join('') },
{ bg: '#ecd9d2', ink: '#4a2c2c', html: () => [
  border(), hand('little moments', { x: 8, y: 7, w: 84, f: 10, c: 'ctr' }),
  polaroid(L.memories[0], { x: 7, y: 20, w: 52, r: 4 }, '#a8d5c4'), polaroid(L.memories[1], { x: 52, y: 44, w: 40, r: -5 }),
  polaroid(L.memories[2], { x: 10, y: 78, w: 42, r: 3 }, '#f2d27a'),
  hand('every picture is a<br>tiny piece of you ♡', { x: 54, y: 100, w: 42, f: 6.2, r: -4 }),
  it(flower('#c8566e', 18), { x: 70, y: 126, r: 10 }), it(flower('#f7b7c6', 12), { x: -2, y: 40, r: -20 }), it(heart('#c8566e', 10), { x: 44, y: 16, r: -10 }),
  it(star('#e8c46a', 9), { x: 86, y: 18 }), it(star('#c8566e', 6), { x: 6, y: 124 }),
  hand('✦ ✦ ✦', { x: 30, y: 128, w: 30, f: 7, c: 'ctr' }) ].join('') },
{ bg: '#1c2b31', ink: '#f2e6c9', html: () => [
  hand('side A — your song', { x: 8, y: 6, w: 84, f: 9, c: 'ctr' }),
  it(`<div class="vinyl"><div class="lbl">${img(L.vinyl[0], 'cir')}</div></div>`, { x: 12, y: 20, w: 76 }),
  it(`<div class="arm"></div>`, { x: 70, y: 14, w: 22 }),
  hand('press play ♪ top right', { x: 8, y: 102, w: 50, f: 5.5, r: -3 }),
  polaroid(L.vinyl[1], { x: 8, y: 112, w: 42, r: -4 }, '#9bd0e0'), it(camera(), { x: 56, y: 118, w: 34, r: 6 }),
  it(flower('#f2b544', 13), { x: 84, y: 98, r: 12 }), it(star('#f2e6c9', 6), { x: 4, y: 20 }), it(star('#f2b544', 8), { x: 90, y: 54 }), it(heart('#e5546b', 8), { x: 52, y: 152, r: 12 }) ].join('') },
{ bg: '#f5eed9', ink: '#2f3c52', html: () => [
  `<div class="lines"></div><div class="margin"></div>`,
  hand('Dear birthday star,', { x: 14, y: 9, w: 80, f: 8 }),
  hand(`Today the world gets to celebrate <span data-b="age"></span> years of you. Keep laughing at waterfalls, chasing sunsets and wearing those shades like you own the sky.<br><br>May every year be brighter than the last. ♡`, { x: 14, y: 22, w: 58, f: 5.2 }),
  polaroid(L.notes[0], { x: 66, y: 24, w: 30, r: 7 }, '#a8d5c4'),
  hand('— with love', { x: 40, y: 82, w: 50, f: 8, r: -3 }),
  polaroid(L.notes[1], { x: 10, y: 100, w: 76, r: -3 }, '#f4b6c2'),
  it(heart('#d9566f', 10), { x: 82, y: 86, r: 14 }), it(flower('#e98aa6', 14), { x: 78, y: 126, r: -10 }), it(star('#e8c46a', 8), { x: 4, y: 90 }) ].join('') },
{ bg: '#241a16', ink: '#f2e6c9', html: () => [
  border(), hand('by the numbers', { x: 8, y: 7, w: 84, f: 10, c: 'ctr' }),
  polaroid(L.stats[0], { x: 33, y: 20, w: 34, r: -3 }),
  `<div class="stats it" style="--x:8;--y:60;--w:84">${[
    ['birthLabel', 'born'], ['age', 'age today'], ['totalYears', 'years lived'], ['totalDays', 'days lived'], ['nextLabel', 'next birthday'], ['cdDays', 'days to go']]
    .map(([k, l]) => `<p><small>${l}</small><b data-b="${k}"></b></p>`).join('')}</div>`,
  hand('time since birth', { x: 8, y: 118, w: 84, f: 5.5, c: 'ctr' }),
  `<div class="grid it" style="--x:8;--y:127;--w:84">${cell('ey', 'yrs')}${cell('em', 'mos')}${cell('ed', 'days')}${cell('eh', 'hrs')}${cell('en', 'min')}${cell('es', 'sec')}</div>`,
  hand('thank you for existing ♡', { x: 8, y: 150, w: 84, f: 6.5, c: 'ctr' }),
  it(star('#e8c46a', 8), { x: 6, y: 22 }), it(star('#e8c46a', 6), { x: 86, y: 30 }), it(heart('#e5546b', 8), { x: 80, y: 8, r: 12 }) ].join('') },
];

export function buildBook(host, onChange) {
  let cur = 0;
  host.innerHTML = `<div id="sb"><div class="book">${PAGES.map(p => `<section class="pg" style="--bg:${p.bg};--ink:${p.ink}">${p.html()}</section>`).join('')}
  <nav><button id="pv">PREV</button><div class="dots">${PAGES.map(() => '<i></i>').join('')}</div><button id="nx">NEXT</button></nav></div></div>`;
  const pg = [...host.querySelectorAll('.pg')], dots = [...host.querySelectorAll('.dots i')], pv = host.querySelector('#pv'), nx = host.querySelector('#nx');
  const go = i => {
    cur = Math.max(0, Math.min(PAGES.length - 1, i));
    pg.forEach((p, j) => p.className = 'pg' + (j < cur ? ' out' : j === cur ? ' on' : ''));
    dots.forEach((d, j) => d.classList.toggle('on', j === cur)); pv.disabled = cur === 0; nx.disabled = cur === PAGES.length - 1;
  };
  pv.onclick = () => go(cur - 1); nx.onclick = () => go(cur + 1);
  dots.forEach((d, j) => d.onclick = () => go(j));
  addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(cur + 1); if (e.key === 'ArrowLeft') go(cur - 1); });
  let x0; host.addEventListener('touchstart', e => x0 = e.touches[0].clientX, { passive: true });
  host.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1)); });
  go(0); onChange && onChange();
}
