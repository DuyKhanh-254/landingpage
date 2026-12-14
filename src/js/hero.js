import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';

/** Opening sequence, under 1.5s: the logo page turns open, the slogan rises word by word. */
export async function initHero({ reduceMotion }) {
  const root = document.querySelector('.hero');
  const sheet = root.querySelector('[data-hero-sheet]');
  const title = root.querySelector('[data-hero-title]');
  const fades = root.querySelectorAll('[data-hero-fade]');

  if (reduceMotion) {
    gsap.set([sheet, title, fades], { autoAlpha: 1 });
    return;
  }

  // split once fonts are in (or give up waiting after 350ms so the intro stays fast)
  await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 350))]);

  const split = SplitText.create(title, {
    type: 'words',
    wordsClass: 'word',
    mask: 'words',
    aria: 'auto',
  });

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.set([sheet, title, fades], { autoAlpha: 1 })
    .from(sheet, { rotationY: -88, transformPerspective: 900, autoAlpha: 0, duration: 0.85, ease: 'power3.out' }, 0)
    .from(split.words, { yPercent: 110, duration: 0.75, stagger: 0.07 }, 0.12)
    .from(fades, { y: 18, autoAlpha: 0, duration: 0.6, stagger: 0.1 }, 0.72);
}
