// Drop your photos in assets/photos and list them here. Frames adopt each photo's own ratio,
// so nothing is stretched; `pos` only matters where a photo is cropped (circles).
const d = 'assets/photos/';
export const PHOTOS = [
  { src: d + 'p01.jpg', ratio: 1,     pos: '60% 40%', cap: 'waterfall days' },
  { src: d + 'p02.jpg', ratio: 1.329, pos: '55% 40%', cap: 'shades on' },
  { src: d + 'p03.jpg', ratio: 1,     pos: '50% 30%', cap: 'pure joy' },
  { src: d + 'p04.jpg', ratio: 1.431, pos: '40% 40%', cap: 'the iron bridge' },
  { src: d + 'p05.jpg', ratio: 1,     pos: '40% 40%', cap: 'looking up' },
  { src: d + 'p06.jpg', ratio: 1,     pos: '35% 25%', cap: 'sunny wall' },
  { src: d + 'p07.jpg', ratio: 1,     pos: '50% 38%', cap: 'golden' },
  { src: d + 'p08.jpg', ratio: 1,     pos: '50% 40%', cap: 'sparkle' },
  { src: d + 'p09.jpg', ratio: .8,    pos: '30% 20%', cap: 'tree-lined' },
  { src: d + 'p10.jpg', ratio: 2.153, pos: '60% 50%', cap: 'window seat' },
];
// Auto-distribute photos across pages in order (wraps if you supply fewer/more).
const SLOTS = { cover: 3, memories: 3, vinyl: 2, notes: 2, stats: 1 };
let k = 0;
export const layouts = Object.fromEntries(Object.entries(SLOTS).map(([n, c]) =>
  [n, Array.from({ length: c }, () => PHOTOS[k++ % PHOTOS.length])]));
