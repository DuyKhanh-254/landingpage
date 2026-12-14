import { gsap } from 'gsap';

/**
 * Floating paper pages on the hero. Pages drift up and to the right like
 * sheets lifted from an open book; each turns slowly on its spine (scaleX = cos).
 * Depth drives size, speed, opacity and cursor parallax. Paused off-screen.
 */
export function initPages(canvas, { reduceMotion, finePointer }) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const hero = canvas.parentElement;

  let w = 0, h = 0, dpr = 1;
  let pages = [];
  const mouse = { x: -9999, y: -9999, px: 0, py: 0, tx: 0, ty: 0 };
  let running = false;
  let fade = { a: reduceMotion ? 1 : 0 };

  const rand = (a, b) => a + Math.random() * (b - a);

  function makePage(initial) {
    const z = Math.random();                       // 0 far .. 1 near
    const size = 26 + z * 70;
    // pages favour the right side so the slogan stays clean
    const xBias = w < 700 ? rand(0, w) : (Math.random() < 0.78 ? rand(w * 0.42, w * 1.02) : rand(-0.05 * w, w * 0.42));
    return {
      z,
      w: size,
      h: size * 1.32,
      x: xBias,
      y: initial ? rand(-0.1 * h, h * 1.05) : h + size * 1.5,
      vx: rand(0.05, 0.22) * (0.5 + z),
      vy: -rand(0.12, 0.32) * (0.5 + z),
      rot: rand(-0.6, 0.6),
      vr: rand(-0.0018, 0.0018),
      flip: rand(0, Math.PI * 2),
      vflip: rand(0.004, 0.011) * (Math.random() < 0.5 ? -1 : 1),
      alpha: 0.035 + z * 0.085,
      lines: Math.random() < 0.6,
      ox: 0, oy: 0,                                  // cursor push offset
    };
  }

  function resize() {
    const r = hero.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = r.width; h = r.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(22, Math.max(9, (w * h) / 62000)));
    pages = Array.from({ length: count }, () => makePage(true));
  }

  function drawPage(p) {
    const parX = mouse.px * (p.z * 26);
    const parY = mouse.py * (p.z * 18);
    const sx = Math.cos(p.flip);                     // page turning on its spine
    const shade = 0.55 + 0.45 * Math.abs(sx);        // edge-on pages look darker
    ctx.save();
    ctx.translate(p.x + parX + p.ox, p.y + parY + p.oy);
    ctx.rotate(p.rot);
    ctx.scale(Math.max(Math.abs(sx), 0.04) * Math.sign(sx || 1), 1);
    ctx.globalAlpha = p.alpha * shade * fade.a;
    ctx.fillStyle = '#ffffff';
    const hw = p.w / 2, hh = p.h / 2, fold = p.w * 0.18;
    ctx.beginPath();
    ctx.moveTo(-hw, -hh);
    ctx.lineTo(hw - fold, -hh);
    ctx.lineTo(hw, -hh + fold);
    ctx.lineTo(hw, hh);
    ctx.lineTo(-hw, hh);
    ctx.closePath();
    ctx.fill();
    if (p.lines && p.w > 40) {
      ctx.globalAlpha = Math.min(1, p.alpha * 5) * shade * fade.a;
      ctx.strokeStyle = 'rgba(169, 203, 243, 0.55)';
      ctx.lineWidth = 1;
      const gap = p.h / 9;
      for (let i = 2; i < 8; i++) {
        const y = -hh + gap * i;
        ctx.beginPath();
        ctx.moveTo(-hw + p.w * 0.14, y);
        ctx.lineTo(hw - p.w * (i === 7 ? 0.45 : 0.14), y);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function step() {
    ctx.clearRect(0, 0, w, h);
    // ease the parallax target
    mouse.px += (mouse.tx - mouse.px) * 0.05;
    mouse.py += (mouse.ty - mouse.py) * 0.05;

    for (let i = 0; i < pages.length; i++) {
      const p = pages[i];
      p.x += p.vx; p.y += p.vy;
      p.rot += p.vr; p.flip += p.vflip;

      // cursor: pages lean away and speed their turn
      if (finePointer) {
        const dx = p.x + p.ox - mouse.x, dy = p.y + p.oy - mouse.y;
        const d2 = dx * dx + dy * dy, R = 160;
        if (d2 < R * R) {
          const d = Math.sqrt(d2) || 1, f = (1 - d / R) * 1.6 * (0.4 + p.z);
          p.ox += (dx / d) * f; p.oy += (dy / d) * f;
          p.flip += 0.02 * (1 - d / R);
        }
      }
      p.ox *= 0.96; p.oy *= 0.96;

      if (p.y < -p.h * 1.2 || p.x > w + p.w * 1.5) pages[i] = makePage(false);
      drawPage(p);
    }
  }

  const loop = () => { if (running) { step(); } };

  function start() {
    if (running || reduceMotion) return;
    running = true;
    gsap.ticker.add(loop);
  }
  function stop() {
    running = false;
    gsap.ticker.remove(loop);
  }

  resize();

  if (reduceMotion) {
    step();                                           // one calm still frame
  } else {
    gsap.to(fade, { a: 1, duration: 1.2, ease: 'power1.out', delay: 0.3 });
    new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop())).observe(hero);
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  }

  let rt;
  let lastW = window.innerWidth;
  window.addEventListener('resize', () => {
    clearTimeout(rt);
    rt = setTimeout(() => {
      // mobile URL bars change only the height: keep the pages, just resize the canvas
      const widthChanged = window.innerWidth !== lastW;
      lastW = window.innerWidth;
      if (widthChanged) resize();
      else { const keep = pages; resize(); pages = keep; }
      if (reduceMotion) step();
    }, 150);
  });

  if (finePointer && !reduceMotion) {
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
      mouse.tx = (mouse.x / w - 0.5) * 2; mouse.ty = (mouse.y / h - 0.5) * 2;
    }, { passive: true });
    hero.addEventListener('pointerleave', () => { mouse.x = mouse.y = -9999; mouse.tx = mouse.ty = 0; });
  }
}
