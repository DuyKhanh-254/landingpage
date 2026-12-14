import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function initNav({ reduceMotion }) {
  const nav = document.querySelector('[data-nav]');
  const bar = document.querySelector('[data-progress]');
  const links = [...document.querySelectorAll('[data-nav-link]')];

  /* 1. transparent at top, frosted once the page moves */
  const setSolid = () => nav.classList.toggle('is-solid', window.scrollY > 24);
  setSolid();
  window.addEventListener('scroll', setSolid, { passive: true });

  /* 2. reading progress */
  gsap.to(bar, {
    scaleX: 1,
    ease: 'none',
    scrollTrigger: { trigger: document.documentElement, start: 0, end: 'max', scrub: reduceMotion ? true : 0.3 },
  });

  /* 3. highlight the section in view */
  const setActive = (id) => {
    links.forEach((a) => {
      if (a.dataset.navLink === id) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  };
  document.querySelectorAll('[data-section]').forEach((section) => {
    ScrollTrigger.create({
      trigger: section,
      start: 'top 45%',
      end: 'bottom 45%',
      onToggle: (self) => self.isActive && setActive(section.dataset.section),
    });
  });

  /* 4. full-screen menu on small screens */
  const toggle = document.querySelector('[data-menu-toggle]');
  const menu = document.querySelector('[data-menu]');
  const menuLinks = [...menu.querySelectorAll('a')];
  let open = false;

  const focusables = () => [toggle, ...menuLinks];

  const onKey = (e) => {
    if (e.key === 'Escape') return closeMenu(true);
    if (e.key !== 'Tab') return;
    const f = focusables();
    const first = f[0];
    const last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };

  function openMenu() {
    open = true;
    menu.hidden = false;
    nav.classList.add('menu-open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.querySelector('.nav__toggle-label').textContent = 'Đóng';
    document.documentElement.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    if (!reduceMotion) {
      gsap.fromTo(menu, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.6, ease: 'power3.inOut' });
      gsap.fromTo(menuLinks, { yPercent: 110 }, { yPercent: 0, duration: 0.7, ease: 'power3.out', stagger: 0.05, delay: 0.2 });
    }
    menuLinks[0].focus({ preventScroll: true });
  }

  function closeMenu(returnFocus) {
    if (!open) return;
    open = false;
    nav.classList.remove('menu-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.querySelector('.nav__toggle-label').textContent = 'Menu';
    document.documentElement.style.overflow = '';
    document.removeEventListener('keydown', onKey);
    const done = () => { menu.hidden = true; };
    if (reduceMotion) done();
    else gsap.to(menu, { clipPath: 'inset(0 0 100% 0)', duration: 0.45, ease: 'power3.inOut', onComplete: done });
    if (returnFocus) toggle.focus();
  }

  toggle.addEventListener('click', () => (open ? closeMenu(false) : openMenu()));
  menuLinks.forEach((a) => a.addEventListener('click', () => closeMenu(false)));
  window.matchMedia('(min-width: 1024px)').addEventListener('change', (e) => e.matches && closeMenu(false));

  /* 5. anchor scrolling: smooth, but never fights the user */
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href').slice(1);
      const target = id && document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      history.replaceState(null, '', `#${id}`);
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  });
}
