import { snapshot } from '../src/dateEngine.js';
import assert from 'node:assert/strict';
const L = (s) => new Date(s); // local-time ISO (no Z)
let s = snapshot(L('2026-12-18T12:34:56'), '2008-12-25');
assert.equal(s.age, 17); assert.equal(s.nextAge, 18); assert.deepEqual(s.cd, { d: 6, h: 11, m: 25, s: 4 });
assert.deepEqual([s.ey, s.em, s.ed], [17, 11, 23]); assert.equal(s.isBirthday, false);
s = snapshot(L('2026-12-25T09:00:00'), '2008-12-25'); assert.equal(s.isBirthday, true); assert.equal(s.age, 18); assert.equal(s.cd.d, 0);
s = snapshot(L('2026-12-26T00:00:00'), '2008-12-25'); assert.equal(s.age, 18); assert.equal(s.cd.d, 364); assert.equal(s.nextAge, 19);
s = snapshot(L('2027-01-01T10:00:00'), '1990-07-04'); assert.equal(s.age, 36); assert.equal(s.nextAge, 37); assert.equal(s.nextLabel, '4 July 2027');
// leap-year birthday: 29 Feb born
s = snapshot(L('2027-02-27T10:00:00'), '2004-02-29'); assert.equal(s.age, 22); assert.equal(s.nextLabel, '28 February 2027');
s = snapshot(L('2027-02-28T10:00:00'), '2004-02-29'); assert.equal(s.isBirthday, true); assert.equal(s.age, 23);
s = snapshot(L('2028-02-29T10:00:00'), '2004-02-29'); assert.equal(s.isBirthday, true); assert.equal(s.age, 24);
s = snapshot(L('2028-02-28T10:00:00'), '2004-02-29'); assert.equal(s.isBirthday, false); assert.equal(s.cd.d, 0); assert.equal(s.cd.h, 13 + 1);
s = snapshot(L('2000-03-01T00:00:00'), '2000-01-31'); assert.deepEqual([s.ey, s.em, s.ed], [0, 1, 1]);
assert.throws(() => snapshot(L('2026-01-01T00:00:00'), '2030-01-01')); assert.throws(() => snapshot(new Date(), '2001-02-30'));
console.log('All date engine tests passed');
