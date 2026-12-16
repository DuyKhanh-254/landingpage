import { gsap } from 'gsap';
import { Flip } from 'gsap/Flip';
import data from '../data/kho.json';
import { config } from '../config.js';
import { openForm } from './links.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
/* accent-insensitive search: "dong nam a" finds "Đông Nam Á" */
const fold = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().trim();
const isLink = (u) => /^https?:\/\//.test(u || '');

const folderIcon = `<svg class="folder__icon" viewBox="0 0 40 40" aria-hidden="true">
  <path class="folder__back" d="M3 9a3 3 0 0 1 3-3h9l4 4h15a3 3 0 0 1 3 3v19a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z"/>
  <rect class="folder__page" x="8" y="11" width="24" height="18" rx="1.5"/>
  <path class="folder__front" d="M3 16a3 3 0 0 1 3-3h28a3 3 0 0 1 3 3v16a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z"/>
</svg>`;

export function initKho({ reduceMotion }) {
  gsap.registerPlugin(Flip);
  const grid = document.querySelector('[data-kho-grid]');
  const search = document.querySelector('[data-kho-search]');
  const filters = document.querySelector('[data-kho-filters]');
  const empty = document.querySelector('[data-kho-empty]');
  const count = document.querySelector('[data-kho-count]');
  const rootLink = document.querySelector('[data-drive-root]');
  if (!grid) return;
  if (isLink(config.driveRoot)) rootLink.href = config.driveRoot;

  const faculties = data.faculties.map((f) => ({
    ...f,
    courses: f.courses || [],
    haystack: fold([f.name, ...(f.courses || []).map((c) => c.name)].join(' ')),
  }));

  /* cards */
  grid.innerHTML = faculties.map((f) => {
    const n = f.courses.length;
    const meta = n ? `${n} học phần` : 'Học phần: sắp cập nhật';
    return `<li data-id="${esc(f.id)}" data-group="${esc(f.group)}">
      <button class="folder" type="button" aria-haspopup="dialog">
        ${folderIcon}
        <span class="folder__text"><span class="folder__name">${esc(f.name)}</span><span class="folder__meta">${meta}</span></span>
      </button>
    </li>`;
  }).join('');
  const items = [...grid.children];

  /* filter chips */
  const groups = [{ id: 'all', name: 'Tất cả' }, ...data.groups];
  filters.innerHTML = groups.map((g, i) =>
    `<button class="chip" type="button" data-group="${esc(g.id)}" aria-pressed="${i === 0}">${esc(g.name)}</button>`).join('');
  let group = 'all';

  function apply() {
    const q = fold(search.value);
    const state = Flip.getState(items);
    let shown = 0;
    items.forEach((li, i) => {
      const f = faculties[i];
      const ok = (group === 'all' || f.group === group) && (!q || f.haystack.includes(q));
      li.hidden = !ok;
      if (ok) shown++;
    });
    empty.hidden = shown > 0;
    count.textContent = shown ? `Đang hiện ${shown} mục` : 'Không có mục nào khớp';
    if (reduceMotion) return;
    Flip.from(state, {
      duration: 0.55,
      ease: 'power3.inOut',
      absolute: true,
      nested: true,
      onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, scale: 0.92 }, { autoAlpha: 1, scale: 1, duration: 0.45, delay: 0.1 }),
      onLeave: (els) => gsap.to(els, { autoAlpha: 0, scale: 0.92, duration: 0.3 }),
    });
  }

  filters.addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    group = chip.dataset.group;
    filters.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    apply();
  });
  let t;
  search.addEventListener('input', () => { clearTimeout(t); t = setTimeout(apply, 140); });

  /* ---------- faculty dialog ---------- */
  const dialog = document.querySelector('[data-faculty]');
  const title = dialog.querySelector('[data-faculty-title]');
  const docs = dialog.querySelector('[data-panel-docs]');
  const reviews = dialog.querySelector('[data-panel-reviews]');
  const tabs = [...dialog.querySelectorAll('[role="tab"]')];
  const ink = dialog.querySelector('[data-tabs-ink]');
  let opener = null;

  function moveInk(tab, instant) {
    const vars = { x: tab.offsetLeft, scaleX: tab.offsetWidth, duration: instant || reduceMotion ? 0 : 0.45, ease: 'power3.out' };
    gsap.to(ink, vars);
  }

  function selectTab(tab, focus) {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    moveInk(tab);
    if (focus) tab.focus();
    const panel = document.getElementById(tab.getAttribute('aria-controls'));
    if (!reduceMotion) gsap.fromTo(panel, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: 'power2.out' });
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', (e) => {
      let j = null;
      if (e.key === 'ArrowRight') j = (i + 1) % tabs.length;
      if (e.key === 'ArrowLeft') j = (i - 1 + tabs.length) % tabs.length;
      if (e.key === 'Home') j = 0;
      if (e.key === 'End') j = tabs.length - 1;
      if (j !== null) { e.preventDefault(); selectTab(tabs[j], true); }
    });
  });

  const soon = (what, extra = '') => `<div class="soon">${what ? `<strong>${what}</strong>` : ''}Sắp cập nhật${extra}</div>`;

  function render(f) {
    title.textContent = f.name;
    const own = isLink(f.drive);
    const drive = own ? f.drive : config.driveRoot;
    docs.innerHTML = `
      <div class="panel__drive">
        <a class="btn btn--navy" href="${esc(drive)}" target="_blank" rel="noopener"><span>${own ? 'Mở thư mục của khoa trên Drive' : 'Mở kho tài liệu trên Drive'}</span></a>
      </div>
      <p class="panel__sub">Học phần</p>
      ${f.courses.length
        ? `<ul class="courses">${f.courses.map((c) => `<li class="course"><span class="course__name">${esc(c.name)}</span>${isLink(c.drive) ? `<a href="${esc(c.drive)}" target="_blank" rel="noopener">Xem tài liệu<span class="visually-hidden"> ${esc(c.name)}</span></a>` : '<span class="folder__meta">Sắp cập nhật</span>'}</li>`).join('')}</ul>`
        : soon('Danh sách học phần')}`;

    const real = f.courses.flatMap((c) => (c.reviews || []).map((r) => ({ ...r, course: c.name })));
    const sample = !real.length && (data.reviewMau || []).length > 0;
    const list = real.length ? real : data.reviewMau || [];
    const stars = (n) => {
      const v = Math.max(0, Math.min(5, Math.round(n || 0)));
      return v ? `<span class="review__stars" role="img" aria-label="${v} trên 5 sao">${'★'.repeat(v)}<span class="review__stars-off">${'★'.repeat(5 - v)}</span></span>` : '';
    };
    const writeBtn = `<button class="form-btn" type="button" data-form="review"><span aria-hidden="true">⭐</span> Viết review học phần</button>`;
    reviews.innerHTML = list.length
      ? `${sample ? '<p class="review__note">Ví dụ minh hoạ. Review thật của khoa này sắp cập nhật.</p>' : ''}
        ${list.map((r) => `<article class="review"><div class="review__top"><p class="review__course">${esc(r.course)}</p>${stars(r.rating)}</div><p class="review__meta">${esc(r.author || 'Ẩn danh')}${r.term ? `, ${esc(r.term)}` : ''}</p><p class="review__text">${esc(r.text)}</p></article>`).join('')}
        <div class="review__cta">${writeBtn}</div>`
      : soon('', `<br>${writeBtn}`);
    reviews.querySelectorAll('[data-form]').forEach((b) => b.addEventListener('click', () => openForm(b.dataset.form)));
  }

  function open(f, btn) {
    opener = btn;
    render(f);
    dialog.showModal();
    selectTab(tabs[0]);
    requestAnimationFrame(() => moveInk(tabs[0], true));
    if (!reduceMotion) gsap.fromTo(dialog, { y: 28, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.45, ease: 'power3.out' });
  }
  function close() {
    const done = () => { dialog.close(); opener?.focus(); };
    if (reduceMotion) return done();
    gsap.to(dialog, { y: 18, autoAlpha: 0, duration: 0.25, ease: 'power2.in', onComplete: done });
  }

  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('.folder');
    if (!btn) return;
    const f = faculties.find((x) => x.id === btn.parentElement.dataset.id);
    open(f, btn);
  });
  dialog.querySelector('[data-faculty-close]').addEventListener('click', close);
  dialog.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
  dialog.addEventListener('click', (e) => { if (e.target === dialog) close(); });
}
