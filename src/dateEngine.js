// All birthday maths lives here. Local-time calendar arithmetic only (no UTC parsing bugs).
import { BIRTH_DATE } from './config.js';
const DAY = 864e5, p2 = n => String(n).padStart(2, '0');
const dim = (y, m) => new Date(y, m + 1, 0).getDate();
const on = (y, m, d) => new Date(y, m, Math.min(d, dim(y, m))); // Feb 29 -> Feb 28 in common years
const dn = (y, m, d) => Date.UTC(y, m, d) / DAY;                // DST-proof day number
const parse = s => {
  const r = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (!r) throw new Error('BIRTH_DATE must look like 2008-12-25');
  const b = { y: +r[1], m: r[2] - 1, d: +r[3] };
  if (new Date(b.y, b.m, b.d).getMonth() !== b.m) throw new Error('BIRTH_DATE is not a real date');
  return b;
};
const addM = (b, n) => { const t = b.m + n; return on(b.y + Math.floor(t / 12), ((t % 12) + 12) % 12, b.d); };
const fmt = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

export const getNow = () => { // ?now=2026-12-25T09:00:00 lets you preview any moment
  try { const q = new URLSearchParams(location.search).get('now'); if (q) { const d = new Date(q); if (!isNaN(d)) return d; } } catch {}
  return new Date();
};

export function snapshot(now = getNow(), birth = BIRTH_DATE) {
  const b = parse(birth), Y = now.getFullYear(), M = now.getMonth(), D = now.getDate();
  const born = new Date(b.y, b.m, b.d);
  if (born > now) throw new Error('BIRTH_DATE is in the future');
  const today = new Date(Y, M, D), thisYr = on(Y, b.m, b.d);
  const isBirthday = +today === +thisYr;
  const upcoming = today <= thisYr ? thisYr : on(Y + 1, b.m, b.d);
  const age = Y - b.y - (today < thisYr ? 1 : 0), nextAge = upcoming.getFullYear() - b.y;

  let mt = (Y - b.y) * 12 + M - b.m; while (addM(b, mt) > now) mt--;
  const a = addM(b, mt);
  const e = { y: Math.floor(mt / 12), m: mt % 12, d: dn(Y, M, D) - dn(a.getFullYear(), a.getMonth(), a.getDate()),
              h: now.getHours(), n: now.getMinutes(), s: now.getSeconds() };

  const since = e.h * 3600 + e.n * 60 + e.s, left = since ? 86400 - since : 0;
  const dd = dn(upcoming.getFullYear(), upcoming.getMonth(), upcoming.getDate()) - dn(Y, M, D);
  const cd = isBirthday ? { d: 0, h: 0, m: 0, s: 0 }
    : { d: dd - (since ? 1 : 0), h: left / 3600 | 0, m: left % 3600 / 60 | 0, s: left % 60 };

  return {
    isBirthday, age, nextAge, elapsed: e, cd, upcoming,
    headline: isBirthday ? `is ${age} today` : `turns ${nextAge} soon`,
    displayAge: isBirthday ? age : nextAge,
    birthLabel: fmt.format(born), nextLabel: fmt.format(upcoming),
    totalDays: (dn(Y, M, D) - dn(b.y, b.m, b.d)).toLocaleString('en-US'),
    totalYears: ((now - born) / (365.2425 * DAY)).toFixed(2),
    cdDays: String(cd.d), cdClock: `${p2(cd.h)} : ${p2(cd.m)} : ${p2(cd.s)}`,
    ey: e.y, em: e.m, ed: e.d, eh: p2(e.h), en: p2(e.n), es: p2(e.s),
  };
}
