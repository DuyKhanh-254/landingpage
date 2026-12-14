import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/** Accordion: native buttons + hidden regions, height animated with GSAP. */
export function initFaq({ reduceMotion }) {
  const list = document.querySelector('[data-faq]');
  if (!list) return;
  let refresh;
  const later = () => { clearTimeout(refresh); refresh = setTimeout(() => ScrollTrigger.refresh(), 80); };

  list.querySelectorAll('.qa__q').forEach((btn) => {
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      gsap.killTweensOf(panel);
      if (reduceMotion) { panel.hidden = open; later(); return; }
      if (open) {
        gsap.to(panel, { height: 0, opacity: 0, duration: 0.4, ease: 'power3.inOut', onComplete: () => { panel.hidden = true; gsap.set(panel, { clearProps: 'height,opacity' }); later(); } });
      } else {
        panel.hidden = false;
        gsap.fromTo(panel, { height: 0, opacity: 0 }, { height: 'auto', opacity: 1, duration: 0.5, ease: 'power3.out', onComplete: () => { gsap.set(panel, { clearProps: 'height' }); later(); } });
      }
    });
  });
}
