import { snapshot } from './dateEngine.js';
import { createFx, countUp, balloons } from './animations.js';
import { countdownScreen } from './pages/intro.js';
import { celebrationScreen } from './pages/celebration.js';
import { buildBook } from './pages/scrapbook.js';
import { Music } from './components/music.js';

const $ = s => document.querySelector(s), app = $('#app'), mus = $('#mus');
const fx = createFx($('#fx')), music = new Music();
let S, entered = false, screen = null;

const bind = () => document.querySelectorAll('[data-b]').forEach(e => { if (!e.dataset.hold) e.textContent = S[e.dataset.b]; });
const fail = e => { console.error(e); clearInterval(timer); app.innerHTML = `<div class="scr"><div><p class="kick">SOMETHING WENT WRONG</p><p class="sub">${e.message || e}</p></div></div>`; $('#ld').classList.add('gone'); };

function enter() {
  entered = true; music.play(); mus.hidden = false; fx.burst(S.isBirthday ? 160 : 70);
  buildBook(app, bind);
}
function render() {
  if (S.isBirthday) { balloons($('#bl'), 16); fx.rain(true); } else { fx.rain(false); $('#bl').innerHTML = ''; }
  if (entered) return;
  const m = S.isBirthday ? 'cel' : 'cd'; if (m === screen) return;
  const first = screen === null; screen = m;
  app.innerHTML = S.isBirthday ? celebrationScreen() : countdownScreen();
  if (S.isBirthday && !first) fx.burst(200);          // midnight arrived while the page was open
  const big = $('#big'); if (big) { big.dataset.hold = 1; countUp(big, S.cd.d, 1800, () => delete big.dataset.hold); }
  $('#open').onclick = enter;
}
const tick = () => { try { S = snapshot(); render(); bind(); } catch (e) { fail(e); } };
mus.onclick = () => music.toggle();
tick(); const timer = setInterval(tick, 1000);
Promise.race([document.fonts?.ready, new Promise(r => setTimeout(r, 1200))]).then(() => $('#ld').classList.add('gone'));
