import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

/** One main beat per screen, all driven by scroll; nothing pins or hijacks scrolling. */
export function initScrollScenes({ reduceMotion, finePointer }) {
  const mm = gsap.matchMedia();

  mm.add({ motion: '(prefers-reduced-motion: no-preference)', desktop: '(min-width: 1024px)' }, (ctx) => {
    const { motion, desktop } = ctx.conditions;
    if (!motion) {
      document.querySelectorAll('.benefit').forEach((b) => b.classList.add('is-lit'));
      document.querySelectorAll('[data-step]').forEach((s) => s.classList.add('is-on'));
      return;
    }

    /* About: the statement lights up word by word as you read down */
    const statement = document.querySelector('[data-scroll-light]');
    if (statement) {
      const split = SplitText.create(statement, { type: 'words', wordsClass: 'word', aria: 'none' });
      gsap.fromTo(split.words, { color: '#7389b3' }, {
        color: '#052c6c',
        ease: 'none',
        stagger: 0.1,
        scrollTrigger: { trigger: statement, start: 'top 82%', end: 'bottom 48%', scrub: 0.4 },
      });
    }

    /* Survey: numbers count up, bars draw themselves */
    const survey = document.querySelector('[data-survey]');
    if (survey) {
      const bars = survey.querySelectorAll('[data-bar]');
      const nums = survey.querySelectorAll('[data-count]');
      gsap.set(bars, { scaleX: 0, transformOrigin: '0 50%' });
      nums.forEach((n) => (n.textContent = '0'));
      const tl = gsap.timeline({ scrollTrigger: { trigger: survey, start: 'top 72%', once: true } });
      tl.to(bars, { scaleX: 1, duration: 1.3, ease: 'power3.out', stagger: 0.15 }, 0);
      nums.forEach((n, i) => {
        const o = { v: 0 };
        tl.to(o, {
          v: +n.dataset.count,
          duration: 1.3,
          ease: 'power3.out',
          onUpdate: () => (n.textContent = Math.round(o.v)),
        }, i * 0.15);
      });
    }

    /* Benefits: each one rises in turn, its rule fills while it is in focus */
    document.querySelectorAll('[data-benefit]').forEach((b) => {
      gsap.from(b, {
        y: 40,
        autoAlpha: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: b, start: 'top 85%', once: true },
      });
      ScrollTrigger.create({
        trigger: b,
        start: desktop ? 'top 62%' : 'top 75%',
        end: desktop ? 'bottom 38%' : 'bottom 25%',
        toggleClass: { targets: b, className: 'is-lit' },
      });
    });

    /* Review timeline: the line draws, steps switch on as it passes */
    const timeline = document.querySelector('[data-timeline]');
    if (timeline) {
      const fill = timeline.querySelector('[data-timeline-fill]');
      const steps = [...timeline.querySelectorAll('[data-step]')];
      gsap.set(fill, { drawSVG: '0%' });
      gsap.to(fill, {
        drawSVG: '100%',
        ease: 'none',
        scrollTrigger: { trigger: timeline, start: 'top 72%', end: 'bottom 60%', scrub: 0.5 },
      });
      steps.forEach((s, i) => {
        ScrollTrigger.create({
          trigger: timeline,
          start: () => `top+=${(i / steps.length) * timeline.offsetHeight} 72%`,
          onEnter: () => s.classList.add('is-on'),
          onLeaveBack: () => s.classList.remove('is-on'),
        });
      });
    }

    /* Contribute cards: rise together once */
    gsap.from('.give-card', {
      y: 36,
      autoAlpha: 0,
      duration: 0.8,
      ease: 'power3.out',
      stagger: 0.08,
      scrollTrigger: { trigger: '.give__grid', start: 'top 85%', once: true },
    });
  });

  /* 3D tilt on the four contribution cards (desktop pointer only) */
  if (finePointer && !reduceMotion) {
    document.querySelectorAll('[data-tilt]').forEach((card) => {
      const rx = gsap.quickTo(card, 'rotationX', { duration: 0.5, ease: 'power3.out' });
      const ry = gsap.quickTo(card, 'rotationY', { duration: 0.5, ease: 'power3.out' });
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        rx(-py * 14);
        ry(px * 16);
      });
      card.addEventListener('pointerleave', () => { rx(0); ry(0); });
    });
  }
}
