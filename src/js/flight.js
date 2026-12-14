import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * The flight line: one hairline that leaves the hero logo and travels down the
 * page margins, switching sides only inside the padding between sections, and
 * lands on the book at the very end while the bird takes off.
 */
export function initFlight({ reduceMotion }) {
  const svg = document.querySelector('[data-flight]');
  const path = svg?.querySelector('[data-flight-path]');
  const head = svg?.querySelector('[data-flight-head]');
  const main = document.querySelector('main');
  const sheet = document.querySelector('[data-hero-sheet]');
  const book = document.querySelector('[data-farewell-logo]');
  if (!svg) return;

  const route = [
    ['#about', 'L'], ['#loi-ich', 'R'], ['#dong-gop', 'L'], ['#luu-y', 'R'],
    ['#kho-tai-lieu', 'L'], ['#faq', 'R'], ['#y-kien', 'L'], ['#lien-he', 'R'],
  ];
  const desktop = window.matchMedia('(min-width: 1024px)');
  let samples = [];
  let total = 0;

  const top = (el) => el.getBoundingClientRect().top + window.scrollY - (main.getBoundingClientRect().top + window.scrollY);

  function build() {
    const on = desktop.matches;
    document.documentElement.classList.toggle('has-flight', on);
    if (!on) return;

    const W = document.documentElement.clientWidth;
    const wrap = parseFloat(getComputedStyle(document.documentElement).fontSize) * 78;
    const gutter = Math.min(40, Math.max(20, W * 0.04));
    const contentLeft = (W - Math.min(W, wrap)) / 2 + gutter;
    const xL = Math.max(14, contentLeft * 0.5);
    const xR = W - xL;
    const X = { L: xL, R: xR };

    // layout box, not the animated one: the sheet may still be turning in the intro
    const mainTop = main.getBoundingClientRect().top + window.scrollY;
    const sx = sheet.offsetLeft + sheet.offsetWidth;
    const sy = sheet.offsetTop + sheet.offsetHeight * 0.3;

    const b = book.getBoundingClientRect();
    const ex = b.left + b.width * 0.3, ey = b.top + window.scrollY - mainTop + b.height * 0.35;

    // start at the logo sheet, swing out to the right margin
    let d = `M${sx},${sy} C${sx + 180},${sy - 40} ${xR},${sy + 60} ${xR},${sy + 260}`;
    let x = xR;
    route.forEach(([sel, side]) => {
      const el = document.querySelector(sel);
      if (!el) return;
      const y = top(el);
      const nx = X[side];
      d += ` L${x},${y - 70} C${x},${y + 10} ${nx},${y - 10} ${nx},${y + 70}`;
      x = nx;
    });
    const last = document.querySelector('#lien-he');
    const lastBottom = top(last) + last.offsetHeight;
    d += ` L${x},${lastBottom - 60} C${x},${lastBottom + 120} ${ex + 160},${ey - 40} ${ex},${ey}`;

    const H = Math.ceil(ey + 40);
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.setAttribute('width', W);
    svg.setAttribute('height', H);
    path.setAttribute('d', d);

    total = path.getTotalLength();
    samples = [];
    const N = 240;
    for (let i = 0; i <= N; i++) {
      const l = (total * i) / N;
      samples.push([l, path.getPointAtLength(l).y]);
    }
    update();
  }

  function lengthAtY(y) {
    let lo = 0, hi = samples.length - 1;
    if (y <= samples[0][1]) return 0;
    if (y >= samples[hi][1]) return total;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (samples[mid][1] < y) lo = mid; else hi = mid;
    }
    const [l0, y0] = samples[lo], [l1, y1] = samples[hi];
    return l0 + ((y - y0) / Math.max(1, y1 - y0)) * (l1 - l0);
  }

  function update() {
    if (!desktop.matches || !total) return;
    if (reduceMotion) {
      gsap.set(path, { drawSVG: '100%' });
      gsap.set(head, { autoAlpha: 0 });
      return;
    }
    const max = ScrollTrigger.maxScroll(window) || 1;
    const p = window.scrollY / max;
    const ease = gsap.utils.clamp(0, 1, (p - 0.88) / 0.12);
    const mainTop = main.getBoundingClientRect().top + window.scrollY;
    const targetY = window.scrollY - mainTop + window.innerHeight * (0.6 + 0.4 * ease * ease);
    const len = lengthAtY(targetY);
    gsap.set(path, { drawSVG: `0 ${len}` });
    const pt = path.getPointAtLength(len);
    gsap.set(head, { attr: { cx: pt.x, cy: pt.y }, autoAlpha: len > 2 && len < total - 2 ? 1 : 0 });
  }

  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: update });
  ScrollTrigger.addEventListener('refresh', build);
  desktop.addEventListener('change', () => ScrollTrigger.refresh());
  // page height changes (FAQ, filters, embeds): re-measure once things settle, never per frame
  let settle;
  let lastH = main.offsetHeight;
  new ResizeObserver(() => {
    const h = main.offsetHeight;
    if (h === lastH) return;
    lastH = h;
    clearTimeout(settle);
    settle = setTimeout(() => ScrollTrigger.refresh(), 250);
  }).observe(main);
  build();
}

/** Last frame of the page: the bird lifts off the book, scrubbed by scroll. */
export function initFarewell({ reduceMotion }) {
  const bird = document.querySelector('[data-farewell-bird]');
  if (!bird || reduceMotion) return;
  gsap.timeline({
    scrollTrigger: { trigger: '[data-farewell]', start: 'top 75%', end: 'bottom bottom', scrub: 0.8 },
  })
    .to(bird, { yPercent: -12, rotation: -4, duration: 0.25, ease: 'power1.in' })
    .to(bird, { xPercent: 130, yPercent: -125, rotation: 9, scale: 0.78, duration: 0.75, ease: 'power2.out' });
}
