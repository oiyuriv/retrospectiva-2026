(() => {
  'use strict';

  const D = window.RETRO;
  const $ = (s) => document.querySelector(s);
  const body = document.body;
  const stage = $('#stage');
  const spot = $('#spot');
  const ann = $('#announce');
  const flashEl = $('#flash');

  // ---------- helpers ----------
  function h(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function pic(item, cls) {
    const d = h('div', cls);
    if (item.imagem) {
      const img = new Image();
      img.src = item.imagem;
      img.alt = item.nome || item.titulo || '';
      d.append(img);
    } else {
      d.textContent = item.emoji || '⭐';
    }
    return d;
  }
  function trophy() {
    const w = h('div');
    w.innerHTML =
      '<svg class="trophy" viewBox="0 0 100 160" aria-hidden="true"><defs><linearGradient id="tg" x1="0" x2="1">' +
      '<stop offset="0" stop-color="#7a5710"/><stop offset=".45" stop-color="#fff3c4"/><stop offset=".6" stop-color="#d9ae3b"/><stop offset="1" stop-color="#5e430b"/>' +
      '</linearGradient></defs>' +
      '<polygon fill="url(#tg)" points="50,4 61,37 96,37 68,57 78,91 50,71 22,91 32,57 4,37 39,37"/>' +
      '<rect x="45" y="70" width="10" height="58" fill="url(#tg)"/>' +
      '<path d="M30 128h40l6 14H24z" fill="url(#tg)"/>' +
      '<rect x="16" y="142" width="68" height="14" rx="2" fill="url(#tg)"/></svg>';
    return w.firstChild;
  }
  const pick = (a) => a[Math.floor(Math.random() * a.length)];

  // ---------- som (sintetizado, sem arquivos) ----------
  const Sound = (() => {
    let ctx, master, nb, muted = false;
    function ac() {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ctx = new AC();
        master = ctx.createGain();
        master.gain.value = 0.8;
        master.connect(ctx.destination);
      }
      if (ctx.state === 'suspended') ctx.resume();
      return ctx;
    }
    function noise(c) {
      if (!nb) {
        nb = c.createBuffer(1, c.sampleRate, c.sampleRate);
        const d = nb.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      }
      return nb;
    }
    function hit(c, t, vol, dur, freq, type) {
      const s = c.createBufferSource();
      s.buffer = noise(c);
      s.loop = true;
      const f = c.createBiquadFilter();
      f.type = type || 'bandpass';
      f.frequency.value = freq;
      const g = c.createGain();
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      s.connect(f); f.connect(g); g.connect(master);
      s.start(t, Math.random() * 0.5);
      s.stop(t + dur + 0.05);
    }
    function tone(c, t, freq, dur, o = {}) {
      const { type = 'sawtooth', vol = 0.12, bend = 1, vib = 0 } = o;
      const osc = c.createOscillator();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      if (bend !== 1) osc.frequency.linearRampToValueAtTime(freq * bend, t + dur);
      if (vib) {
        const l = c.createOscillator(), lg = c.createGain();
        l.frequency.value = 6; lg.gain.value = vib;
        l.connect(lg); lg.connect(osc.frequency);
        l.start(t); l.stop(t + dur + 0.1);
      }
      const f = c.createBiquadFilter();
      f.type = 'lowpass'; f.frequency.value = 2200;
      const g = c.createGain();
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.03);
      g.gain.setValueAtTime(vol, t + dur * 0.7);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(f); f.connect(g); g.connect(master);
      osc.start(t); osc.stop(t + dur + 0.05);
    }
    function play(fn) {
      if (muted) return;
      const c = ac();
      if (c) fn(c, c.currentTime + 0.02);
    }
    return {
      drumroll: (sec) => play((c, t) => {
        for (let x = 0; x < sec; x += 0.032) {
          const p = x / sec;
          hit(c, t + x, 0.08 + 0.45 * p * p, 0.07, 700 + Math.random() * 500);
        }
      }),
      crash: () => play((c, t) => {
        hit(c, t, 0.45, 2.2, 5000, 'highpass');
        tone(c, t, 80, 0.7, { type: 'sine', vol: 0.5, bend: 0.5 });
      }),
      fanfare: () => play((c, t) => {
        [[392, 0, 0.16], [392, 0.18, 0.1], [392, 0.3, 0.1], [523.25, 0.42, 1.4]].forEach(([f, d, l]) => {
          tone(c, t + d, f, l, { vol: 0.11 });
          tone(c, t + d, f * 1.005, l, { vol: 0.06 });
        });
        [659.25, 783.99].forEach((f) => tone(c, t + 0.42, f, 1.4, { vol: 0.06 }));
      }),
      sad: () => play((c, t) => {
        [[293.66, 0, 0.5], [277.18, 0.55, 0.5], [261.63, 1.1, 0.5], [246.94, 1.65, 1.7]].forEach(([f, d, l], i) =>
          tone(c, t + d, f, l, { vol: 0.16, vib: i === 3 ? 6 : 0, bend: i === 3 ? 0.96 : 1 }));
      }),
      shimmer: () => play((c, t) => {
        [1046.5, 1318.5, 1568, 2093].forEach((f, i) => tone(c, t + i * 0.07, f, 0.9, { type: 'sine', vol: 0.05 }));
      }),
      womp: () => play((c, t) => tone(c, t, 130, 0.9, { vol: 0.14, bend: 0.6 })),
      chime: () => play((c, t) => tone(c, t, 880 + Math.random() * 220, 0.35, { type: 'sine', vol: 0.05 })),
      shutter: () => play((c, t) => { hit(c, t, 0.35, 0.06, 3000, 'highpass'); hit(c, t + 0.09, 0.25, 0.05, 2500, 'highpass'); }),
      toggle() { muted = !muted; return muted; },
    };
  })();

  // ---------- confete ----------
  const cv = $('#confetti');
  const cx = cv.getContext('2d');
  let parts = [], raf = 0;
  function resize() {
    const r = window.devicePixelRatio || 1;
    cv.width = innerWidth * r; cv.height = innerHeight * r;
    cx.setTransform(r, 0, 0, r, 0, 0);
  }
  resize();
  addEventListener('resize', resize);
  const GOLDS = ['#fff3c4', '#d9ae3b', '#f5d76e', '#b8860b', '#ffffff', '#e8c66a'];
  function burst(mode) {
    if (mode === 'pior') {
      for (let i = 0; i < 70; i++) parts.push({
        x: Math.random() * innerWidth, y: -40 - Math.random() * innerHeight * 0.8,
        vx: (Math.random() - 0.5) * 1.5, vy: 2 + Math.random() * 3,
        rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.1,
        s: 24 + Math.random() * 22, e: pick(['🍅', '🍅', '🤡', '💩', '🥀']),
      });
    } else {
      for (let i = 0; i < 240; i++) parts.push({
        x: innerWidth / 2 + (Math.random() - 0.5) * 240, y: innerHeight * 0.6,
        vx: (Math.random() - 0.5) * 18, vy: -9 - Math.random() * 15,
        rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3,
        s: 6 + Math.random() * 8, c: pick(GOLDS),
      });
    }
    if (!raf) raf = requestAnimationFrame(tick);
  }
  function tick() {
    cx.clearRect(0, 0, innerWidth, innerHeight);
    for (const p of parts) {
      p.vy += p.e ? 0.04 : 0.3;
      p.vx *= 0.99;
      if (!p.e) p.vy = Math.min(p.vy, 4.5);
      p.x += p.vx; p.y += p.vy; p.rot += p.vr;
      cx.save();
      cx.translate(p.x, p.y);
      cx.rotate(p.rot);
      if (p.e) {
        cx.font = `${p.s}px serif`;
        cx.textAlign = 'center';
        cx.fillText(p.e, 0, 0);
      } else {
        cx.scale(1, Math.cos(p.rot * 3));
        cx.fillStyle = p.c;
        cx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
      }
      cx.restore();
    }
    parts = parts.filter((p) => p.y < innerHeight + 60);
    raf = parts.length ? requestAnimationFrame(tick) : 0;
    if (!raf) cx.clearRect(0, 0, innerWidth, innerHeight);
  }

  // ---------- efeitos ----------
  function flashFx() {
    flashEl.classList.remove('go');
    void flashEl.offsetWidth;
    flashEl.classList.add('go');
  }
  function announce(small, big, cls) {
    ann.className = 'show ' + (cls || '');
    ann.querySelector('.a-small').textContent = small;
    const b = ann.querySelector('.a-big');
    b.textContent = big;
    b.classList.toggle('gold', cls === 'win');
  }
  function spotOn(el) {
    const r = el.getBoundingClientRect();
    spot.style.setProperty('--x', r.left + r.width / 2 + 'px');
    spot.style.setProperty('--y', r.top + r.height / 2 + 'px');
    spot.style.setProperty('--r', Math.max(r.width, r.height) * 0.6 + 'px');
  }

  // ---------- montagem dos slides ----------
  const slides = [{ type: 'intro' }];
  (D.secoes || []).forEach((sec) => {
    slides.push({ type: 'secao', sec });
    if (sec.tipo === 'momentos') slides.push({ type: 'momentos', sec });
    else (sec.categorias || []).forEach((cat) => slides.push({ type: 'premio', sec, cat }));
  });
  slides.push({ type: 'final' });

  let idx = 0, sub = 0, cur = null, busy = false, timers = [];
  const later = (ms, fn) => timers.push(setTimeout(fn, ms));

  const Render = {
    intro() {
      const el = h('section', 'slide intro');
      const title = h('h1', 'title gold');
      title.append(D.titulo, h('span', 'year', D.ano));
      el.append(h('div', 'kicker', `${D.apresentador} apresenta`), trophy(), title, h('p', 'sub', D.subtitulo),
        h('div', 'divider'), h('p', 'hint', 'Espaço ou → para avançar · ← volta · F tela cheia · M som'));
      return {
        el, steps: 1,
        step() { body.classList.add('curtain-open'); Sound.shimmer(); later(1500, Sound.fanfare); },
      };
    },

    secao({ sec }) {
      const pior = sec.tema === 'pior';
      const el = h('section', 'slide secao');
      el.append(pior ? h('div', 'icon-big flicker', '💡') : trophy(),
        h('h2', 'big gold' + (pior ? ' flicker' : ''), sec.titulo), h('div', 'divider'), h('p', 'sub', sec.subtitulo || ''));
      return { el, steps: 0, enter: pior ? Sound.womp : Sound.shimmer };
    },

    momentos({ sec }) {
      const items = sec.momentos || [];
      const el = h('section', 'slide momentos');
      const reel = h('div', 'reel');
      const clap = h('div', 'clap', '🎬');
      clap.append(h('p', null, 'Aperte espaço para rodar o filme'));
      reel.append(clap);
      const counter = h('div', 'counter');
      const strip = h('div', 'strip');
      el.append(h('div', 'kicker', sec.titulo), reel, counter, strip);
      return {
        el, steps: items.length,
        step(n) {
          const m = items[n - 1];
          const card = h('article', 'moment');
          const frame = h('div', 'frame');
          frame.append(pic(m, 'pic'));
          const meta = h('div', 'meta');
          if (m.quando) meta.append(h('div', 'when', m.quando));
          meta.append(h('h3', 'gold', m.titulo), h('p', null, m.descricao || ''));
          card.append(frame, meta);
          reel.replaceChildren(card);
          counter.textContent = `${n} / ${items.length}`;
          strip.append(pic(m, 'thumb'));
          flashFx();
          Sound.shutter();
        },
      };
    },

    premio({ sec, cat }) {
      const pior = sec.tema === 'pior';
      const el = h('section', 'slide premio');
      el.append(h('div', 'kicker', pior ? 'Anti-prêmio' : 'Categoria'), h('h2', 'cat gold', cat.nome));
      if (cat.descricao) el.append(h('p', 'cat-desc', cat.descricao));
      el.append(h('p', 'lead', 'E os indicados são…'));
      const grid = h('div', 'nominees');
      const cards = (cat.indicados || []).map((n) => {
        const c = h('div', 'nominee');
        c.append(pic(n, 'pic'), h('div', 'nm', n.nome));
        if (n.descricao) c.append(h('div', 'ds', n.descricao));
        grid.append(c);
        return c;
      });
      el.append(grid);
      return {
        el, steps: cards.length ? cards.length + 1 : 0,
        step(k) {
          if (k <= cards.length) { cards[k - 1].classList.add('in'); Sound.chime(); }
          else suspense(cat, cards, pior);
        },
      };
    },

    final() {
      const el = h('section', 'slide final');
      el.append(trophy(), h('h2', 'big gold', D.final?.titulo || 'Obrigado!'), h('div', 'divider'),
        h('p', 'sub', D.final?.mensagem || ''));
      return { el, steps: 0, enter() { Sound.fanfare(); burst('ouro'); } };
    },
  };

  // ---------- o grande momento ----------
  function suspense(cat, cards, pior) {
    busy = true;
    const n = cards.length;
    const w = Math.min(Math.max((cat.vencedor || 1) - 1, 0), n - 1);
    const DUR = 4200;

    announce(pior ? 'E o anti-prêmio vai para…' : 'E o prêmio vai para…', '•  •  •', 'wait');
    spot.style.setProperty('--r', '70vmax');
    body.classList.add('dark');
    Sound.drumroll(DUR / 1000);

    const seq = [];
    let t = 500, delay = 110, last = -1;
    while (t < DUR - 800) {
      let i = Math.floor(Math.random() * n);
      if (n > 1 && i === last) i = (i + 1) % n;
      seq.push([t, i]); last = i;
      t += delay; delay *= 1.18;
    }
    if (n > 1 && last === w) seq[seq.length - 1][1] = (w + 1) % n;
    seq.push([DUR - 450, w]);
    seq.forEach(([at, i]) => later(at, () => spotOn(cards[i])));

    later(DUR, () => {
      body.classList.remove('dark');
      cards.forEach((c, i) => c.classList.add(i === w ? 'won' : 'out'));
      Sound.crash();
      if (pior) Sound.sad(); else Sound.fanfare();
      burst(pior ? 'pior' : 'ouro');
      announce(pior ? 'O anti-prêmio vai para' : 'O prêmio vai para', cat.indicados[w].nome, 'win');
      busy = false;
    });
  }

  // ---------- navegação ----------
  function go(i) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    timers.forEach(clearTimeout);
    timers = [];
    busy = false;
    body.classList.remove('dark');
    ann.className = '';
    idx = i; sub = 0;
    const s = slides[i];
    body.classList.toggle('tema-pior', s.sec?.tema === 'pior');
    body.classList.toggle('beams-on', ['intro', 'secao', 'final'].includes(s.type));
    body.classList.toggle('curtain-open', i > 0);
    cur = Render[s.type](s);
    stage.replaceChildren(cur.el);
    stage.scrollTop = 0;
    $('#bar').style.width = (i / (slides.length - 1)) * 100 + '%';
    if (cur.enter) cur.enter();
  }
  function next() {
    if (busy) return;
    if (sub < cur.steps) { sub++; cur.step(sub); }
    else if (idx < slides.length - 1) go(idx + 1);
  }
  function prev() { go(idx - 1); }

  function toggleFull() {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen?.();
  }
  function toggleSound() { $('#sound').textContent = Sound.toggle() ? '🔇' : '🔊'; }

  stage.addEventListener('click', next);
  $('#next').addEventListener('click', next);
  $('#prev').addEventListener('click', prev);
  $('#full').addEventListener('click', toggleFull);
  $('#sound').addEventListener('click', toggleSound);
  addEventListener('keydown', (e) => {
    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key;
    if ([' ', 'ArrowRight', 'Enter', 'PageDown'].includes(k)) { e.preventDefault(); next(); }
    else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(k)) { e.preventDefault(); prev(); }
    else if (k === 'Home') go(0);
    else if (k === 'End') go(slides.length - 1);
    else if (k === 'f' || k === 'F') toggleFull();
    else if (k === 'm' || k === 'M') toggleSound();
  });

  $('#plaque-title').textContent = `${D.titulo} ${D.ano}`;
  go(0);
})();
