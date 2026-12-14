import { gsap } from 'gsap';

/** Desktop only: magnetic buttons and a soft cursor. */
export function initPointer() {
  document.documentElement.classList.add('has-cursor');

  /* custom cursor */
  const cursor = document.querySelector('[data-cursor]');
  const dot = cursor.querySelector('.cursor__dot');
  const ring = cursor.querySelector('.cursor__ring');
  const dotX = gsap.quickSetter(dot, 'x', 'px');
  const dotY = gsap.quickSetter(dot, 'y', 'px');
  const ringX = gsap.quickTo(ring, 'x', { duration: 0.35, ease: 'power3.out' });
  const ringY = gsap.quickTo(ring, 'y', { duration: 0.35, ease: 'power3.out' });

  window.addEventListener('pointermove', (e) => {
    dotX(e.clientX); dotY(e.clientY);
    ringX(e.clientX); ringY(e.clientY);
    cursor.classList.remove('is-hidden');
  }, { passive: true });
  document.addEventListener('pointerleave', () => cursor.classList.add('is-hidden'));

  const interactive = 'a, button, [role="tab"], summary, input, textarea, select, label, iframe';
  document.addEventListener('pointerover', (e) => {
    cursor.classList.toggle('is-hover', !!e.target.closest(interactive));
  });

  /* magnetic buttons */
  document.querySelectorAll('[data-magnetic]').forEach((el) => {
    const label = el.firstElementChild;
    const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
    const lxTo = label && gsap.quickTo(label, 'x', { duration: 0.5, ease: 'power3.out' });
    const lyTo = label && gsap.quickTo(label, 'y', { duration: 0.5, ease: 'power3.out' });

    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      xTo(dx * 0.3); yTo(dy * 0.4);
      if (label) { lxTo(dx * 0.12); lyTo(dy * 0.16); }
    });
    el.addEventListener('pointerleave', () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.4)', overwrite: 'auto' });
      if (label) gsap.to(label, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.4)', overwrite: 'auto' });
    });
  });
}
