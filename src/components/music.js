// Original synthesized music-box lullaby (no audio file). Starts only after a user gesture.
const F = { G4: 392, A4: 440, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99 };
const SONG = 'G4 .75,G4 .25,A4 1,G4 1,C5 1,B4 2,G4 .75,G4 .25,A4 1,G4 1,D5 1,C5 2,G4 .75,G4 .25,G5 1,E5 1,C5 1,B4 1,A4 1,F5 .75,F5 .25,E5 1,C5 1,D5 1,C5 2'
  .split(',').map(s => { const [n, b] = s.split(' '); return [F[n], +b]; });
const BEAT = .46, LEN = SONG.reduce((a, n) => a + n[1], 0) * BEAT + 2;

export class Music {
  constructor() { this.ctx = null; this.on = false; this.next = 0; }
  schedule() {
    const c = this.ctx; let t = this.next;
    for (const [f, b] of SONG) {
      const o = c.createOscillator(), o2 = c.createOscillator(), g = c.createGain();
      o.type = 'triangle'; o2.type = 'sine'; o.frequency.value = f; o2.frequency.value = f * 2;
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.16, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + b * BEAT + .9);
      o.connect(g); o2.connect(g); g.connect(c.destination); o.start(t); o2.start(t); o.stop(t + b * BEAT + 1); o2.stop(t + b * BEAT + 1);
      t += b * BEAT;
    }
    this.next += LEN;
  }
  async play() {
    try {
      if (!this.ctx) { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); this.next = this.ctx.currentTime + .1;
        this.timer = setInterval(() => { if (this.ctx.currentTime + 3 > this.next) this.schedule(); }, 400); }
      await this.ctx.resume(); this.on = true; this.schedule && this.ctx.currentTime + 3 > this.next && this.schedule();
    } catch { this.on = false; }
    document.body.classList.toggle('playing', this.on);
  }
  async pause() { try { await this.ctx.suspend(); } catch {} this.on = false; document.body.classList.remove('playing'); }
  toggle() { return this.on ? this.pause() : this.play(); }
}
