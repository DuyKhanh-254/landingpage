import { config } from '../config.js';

const isLink = (u) => /^https?:\/\//.test(u || '');
let timer;

export function toast(msg) {
  const el = document.querySelector('[data-toast]');
  el.textContent = msg;
  requestAnimationFrame(() => el.classList.add('is-visible'));
  clearTimeout(timer);
  timer = setTimeout(() => {
    el.classList.remove('is-visible');
    setTimeout(() => (el.textContent = ''), 350);
  }, 2600);
}

/** Google Forms: open if configured, otherwise say the form is coming. */
export function openForm(key) {
  const url = config.forms?.[key];
  if (isLink(url)) window.open(url, '_blank', 'noopener');
  else toast('Biểu mẫu sắp mở');
}

export function initLinks() {
  document.querySelectorAll('[data-form]').forEach((b) => b.addEventListener('click', () => openForm(b.dataset.form)));

  /* social: real links when configured, "Sắp cập nhật" otherwise */
  document.querySelectorAll('[data-social]').forEach((btn) => {
    const url = config.social?.[btn.dataset.social];
    if (isLink(url)) {
      const a = document.createElement('a');
      a.className = btn.className;
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener';
      a.innerHTML = btn.innerHTML;
      btn.replaceWith(a);
    } else {
      btn.addEventListener('click', () => toast(`${btn.textContent.trim()}: Sắp cập nhật`));
    }
  });

  /* experience vote button: link comes from config */
  const vote = document.querySelector('[data-experience-vote]');
  if (vote && isLink(config.experienceVote)) vote.href = config.experienceVote;

  /* promo video: YouTube facade or mp4; placeholder stays when empty */
  const box = document.querySelector('[data-video]');
  const src = config.promoVideo;
  if (box && src) {
    const yt = src.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
    if (yt) {
      box.innerHTML = `<button class="video__play" type="button" aria-label="Phát video quảng bá">
        <svg class="video__icon" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22.5"/><path d="M20 16.5v15l12-7.5z"/></svg>
        <span class="video__label">Video quảng bá</span></button>`;
      box.querySelector('button').addEventListener('click', () => {
        box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0" title="Video quảng bá ULIS LEGACY" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
      }, { once: true });
    } else {
      box.innerHTML = `<video controls preload="metadata" playsinline src="${src}" aria-label="Video quảng bá ULIS LEGACY"></video>`;
    }
  }

  /* Mentimeter: injected verbatim, only when the reader gets close */
  const embed = document.querySelector('[data-embed]');
  if (embed) {
    const html = `<div style='position: relative; padding-bottom: 56.25%; padding-top: 35px; height: 0; overflow: hidden;'><iframe sandbox='allow-popups allow-scripts allow-same-origin allow-presentation' allow='autoplay; fullscreen; encrypted-media; picture-in-picture' allowfullscreen='true' allowtransparency='true' frameborder='0' height='315' src='https://www.mentimeter.com/app/presentation/alao3thtjx4v2k3mv26wecuecfzsv6a7/embed' style='position: absolute; top: 0; left: 0; width: 100%; height: 100%;' width='420'></iframe></div>`;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      embed.innerHTML = html;
      embed.querySelector('iframe').title = 'Ý kiến trải nghiệm sử dụng ULIS LEGACY (Mentimeter)';
    }, { rootMargin: '600px 0px' });
    io.observe(embed);
  }
}
