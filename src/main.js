import '@fontsource-variable/lora/index.css';
import '@fontsource/be-vietnam-pro/400.css';
import '@fontsource/be-vietnam-pro/500.css';
import '@fontsource/be-vietnam-pro/600.css';
import './css/main.css';
import './css/sections.css';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { Flip } from 'gsap/Flip';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';

import { initNav } from './js/nav.js';
import { initHero } from './js/hero.js';
import { initPages } from './js/pages-canvas.js';
import { initPointer } from './js/pointer.js';
import { initScrollScenes } from './js/scroll-scenes.js';
import { initKho } from './js/kho.js';
import { initFaq } from './js/faq.js';
import { initLinks } from './js/links.js';
import { initFlight, initFarewell } from './js/flight.js';

gsap.registerPlugin(ScrollTrigger, SplitText, Flip, DrawSVGPlugin);

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const opts = { reduceMotion, finePointer };

// first screen right away: the intro must start within the first frames
initHero(opts);
initNav(opts);
initLinks();

// everything below the fold waits until the first frame is painted and the main thread is free
const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 60));
requestAnimationFrame(() => idle(() => {
  initPages(document.querySelector('[data-pages]'), opts);
  initKho(opts);
  initFaq(opts);
  initScrollScenes(opts);
  initFlight(opts);
  initFarewell(opts);
  if (finePointer && !reduceMotion) initPointer();
  // fonts change line lengths: re-measure every trigger once they are in
  document.fonts.ready.then(() => ScrollTrigger.refresh());
}, { timeout: 900 }));
