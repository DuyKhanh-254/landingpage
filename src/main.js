import '@fontsource-variable/lora/index.css';
import '@fontsource/be-vietnam-pro/400.css';
import '@fontsource/be-vietnam-pro/500.css';
import '@fontsource/be-vietnam-pro/600.css';
import './css/main.css';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

import { initNav } from './js/nav.js';
import { initHero } from './js/hero.js';
import { initPages } from './js/pages-canvas.js';
import { initPointer } from './js/pointer.js';

gsap.registerPlugin(ScrollTrigger, SplitText);

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

initNav({ reduceMotion });
initPages(document.querySelector('[data-pages]'), { reduceMotion, finePointer });
initHero({ reduceMotion });
if (finePointer && !reduceMotion) initPointer();
