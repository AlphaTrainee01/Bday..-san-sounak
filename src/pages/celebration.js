import { letters } from '../animations.js';
export const celebrationScreen = () => `<section class="scr cel"><div>
<p class="kick">TODAY IS THE DAY</p>
<h1 class="hb">${letters('HAPPY')}<br>${letters('BIRTHDAY')}</h1>
<div class="big" data-b="age"></div>
<p class="sub">beautiful years and counting</p>
<button class="btn" id="open">Tap to celebrate</button></div></section>`;
