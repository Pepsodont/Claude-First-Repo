// Zvuky úvodu jsou syntetické. Prohlížeč je pustí až po prvním ťuknutí návštěvníka.
const Zvuk = (() => {
  let ac, out, zap = false, pozadi;
  const env = (g, t, a, v, d) => { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); };
  const ton = (f, v, d, type = 'square', f2) => { if (!zap) return; const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); env(g, t, .004, v, d); o.connect(g); g.connect(out); o.start(t); o.stop(t + d + .05); };
  const sum = (d, v, f1, f2, q = 1, a = .02) => { if (!zap) return; const t = ac.currentTime, n = ac.sampleRate * (d + .1) | 0, b = ac.createBuffer(1, n, ac.sampleRate), x = b.getChannelData(0); for (let i = 0; i < n; i++) x[i] = Math.random() * 2 - 1; const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; f.type = 'bandpass'; f.Q.value = q; f.frequency.setValueAtTime(f1, t); f.frequency.exponentialRampToValueAtTime(f2, t + d); env(g, t, a, v, d); s.connect(f); f.connect(g); g.connect(out); s.start(t); };
  // stálý tichý bílý šum v pozadí: bez hlubokých tónů, ať nehučí; jde mimo kompresor, ať se při ostatních zvucích nevlní
  const PODKRES = .0025, bilySum = () => { const n = ac.sampleRate * 7, b = ac.createBuffer(2, n, ac.sampleRate); for (let c = 0; c < 2; c++) { const x = b.getChannelData(c); for (let i = 0; i < n; i++) x[i] = Math.random() * 2 - 1; }
    const s = ac.createBufferSource(), f = ['highpass', 'highpass', 'lowpass'].map((t, i) => { const q = ac.createBiquadFilter(); q.type = t; q.frequency.value = i < 2 ? 420 : 11000; q.Q.value = 0; return q; }); s.buffer = b; s.loop = true; pozadi = ac.createGain(); pozadi.gain.value = 0; [s, ...f, pozadi, ac.destination].reduce((a, q) => (a.connect(q), q)); s.start(); };
  const podkres = (v, d) => { const g = pozadi.gain, t = ac.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(v, t + d); };
  document.addEventListener('visibilitychange', () => { if (zap) document.hidden ? ac.suspend() : ac.resume(); }); // na jiné kartě ticho
  return {
    get zap() { return zap; },
    start() { try { if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); out = ac.createDynamicsCompressor(); const m = ac.createGain(); m.gain.value = .7; out.connect(m); m.connect(ac.destination); bilySum(); } ac.resume(); zap = true; podkres(PODKRES, 1.6); } catch {} },
    vypni() { zap = false; if (ac) { podkres(0, .12); setTimeout(() => { if (!zap) ac.suspend(); }, 160); } },
    pip() { ton(620 + Math.random() * 520, .022, .028); },
    signal() { sum(1.9, .10, 900, 5200, .7, .3); ton(1400, .02, .5, 'sawtooth', 300); },
    trh() { sum(.28, .22, 3800, 400, .8, .005); ton(90, .25, .5, 'sine', 38); },
    volba() { ton(880, .05, .09, 'square', 1320); },
    prilet() { sum(3.0, .30, 180, 2400, .6, 1.2); for (let i = 0; i < 16; i++) setTimeout(() => sum(.12, .10, 700 - i * 25, 240, 1.2, .01), 380 + i * i * 9); },
    dopad() { ton(120, .5, .45, 'sine', 34); sum(.16, .25, 900, 160, .9, .004); },
    uzel(i, w) { const f = { lux: 196, adl: 220, dom: 146.8, hz: 220, xpa: 261.6, dos: 174.6, man: 164.8, roz: 155.6, kdo: 233.1, red: 130.8, sys: 196, spol: 185, kam: 207.7, tym: 138.6, bou: 123.5 }[w] || 220, r = [1, 1.125, 1.25, 1.5, 1.6667, 2][i]; ton(f * r, .16, 1.5, w === 'hz' ? 'triangle' : 'sine'); ton(f * r * 2, .05, .9, 'sine'); },
    cas(del) { (del ? [1, 1.25, 1.5, 2, 2.5, 3] : [1.5, 1]).forEach((r, i) => setTimeout(() => ton(220 * r, .09, 1.6, 'triangle'), i * 110)); },
    cely() { [1, 1.25, 1.5, 2].forEach((r, i) => setTimeout(() => ton(220 * r, .13, 2.2, 'sine'), 180 + i * 110)); },
    neon() { ton(118, .05, .9, 'sawtooth'); ton(236, .02, .9, 'square'); }
  };
})();
