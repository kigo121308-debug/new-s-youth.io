'use strict';

(() => {

  // サイト全体の右クリックを禁止
  document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
  });

  // 画像のドラッグを禁止
  document.addEventListener('dragstart', (e) => {
    if (e.target.closest('img')) {
      e.preventDefault();
    }
  });

})();

//ヘッダースクロール監視
const header = document.querySelector('.l-header');
// const footer = document.querySelector('.l-footer');

// if (header && footer) {
//   const footerObserver = new IntersectionObserver(
//     (entries) => {
//       entries.forEach((entry) => {
//         header.classList.toggle(
//           'is-hidden', entry.isIntersecting
//         );
//       });
//     },
//     {
//       threshold: 0
//     }
//   );
//   footerObserver.observe(footer);
// }
//ヘッダースクロール監視ここまで

//ハンバーガーメニュー
const ham = document.querySelector('.l-header__toggle');
const backdrop = document.querySelector('.l-header__backdrop');
const nav = document.querySelector('.l-header__menu');
const hamLabel = document.querySelector('.l-header__toggle-label');
const body = document.body;

let scrollPosition = 0

const isIOS = 
  /iPhone|iPad|iPod/i.test(navigator.userAgent) || 
  (navigator.platform === 'MacIntel' && 
    navigator.maxTouchPoints > 1);

function openMenu() {
  scrollPosition = window.scrollY;

  header.classList.add('is-open');
  nav.classList.add('is-open');
  ham.classList.add('is-open');
  backdrop.classList.add('is-open');
  body.classList.add('is-menu-open');

  ham.setAttribute('aria-expanded', 'true');
  ham.setAttribute('aria-label', 'メニューを閉じる');

  if (isIOS) {
    body.style.position = 'fixed';
    body.style.top = `-${scrollPosition}px`;
    body.style.width = '100%';
  }
}

function closeMenu() {
  header.classList.remove('is-open');
  nav.classList.remove('is-open');
  ham.classList.remove('is-open');
  backdrop.classList.remove('is-open');
  body.classList.remove('is-menu-open');

  ham.setAttribute('aria-expanded', 'false');
  ham.setAttribute('aria-label', 'メニューを開く');

  if (isIOS) {
    body.style.removeProperty('position');
    body.style.removeProperty('top');
    body.style.removeProperty('width');

    window.scrollTo(0, scrollPosition);
  }
}

backdrop.addEventListener('click', closeMenu);

if (ham && nav) {
  ham.addEventListener('click', () => {
    if (nav.classList.contains('is-open')) {
      closeMenu();
    } else {
      openMenu();
    }

    if (hamLabel) {
      if (hamLabel.dataset.animating === 'true') return;

      hamLabel.dataset.animating = 'true';
      hamLabel.classList.add('is-open');

      setTimeout(() => {
        hamLabel.textContent = 
          nav.classList.contains('is-open') ? 'close' : 'Menu';
        hamLabel.classList.remove('is-open');
        delete hamLabel.dataset.animating;
      }, 100);
    }
  });

  nav.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      closeMenu();
    }
  });
}
//ハンバーガーメニューここまで


//フッターアコーディオンメニュー
document.querySelectorAll(
  '.l-footer__menu-main-item-accordion'
).forEach((accordion) => {

  const trigger = accordion.querySelector(
    '.l-footer__menu-main-item-accordion-trigger'
  );

  if (!trigger) return;

  trigger.addEventListener('click', () => {

    const isOpen = accordion.classList.toggle('is-open');

    trigger.setAttribute('aria-expanded', isOpen);
  });
});
//フッターアコーディオンメニューここまで
