'use strict';

(() => {

  // サイト全体の右クリックを禁止
  document.addEventListener("contextmenu", (e) => {
    e.preventDefault();
  });

  // 画像のドラッグを禁止
  document.addEventListener("dragstart", (e) => {
    if (e.target.closest("img")) {
      e.preventDefault();
    }
  });

})();

//ハンバーガーメニュー
const ham = document.querySelector(".l-header__toggle");
const hamLabelText = document.querySelectorAll(".l-header__toggle-label");
const nav = document.querySelector(".l-header__menu");

ham.addEventListener('click', () => {
  ham.classList.toggle('is-open');
  nav.classList.toggle('is-open');
  document.body.classList.toggle('is-open');
});

hamLabelText.forEach((label) => {
  ham.addEventListener('click', () => {
    if (label.style.pointerEvents === 'none') return;
    label.style.pointerEvents = 'none';

    label.classList.add('is-open');

    setTimeout(() => {
      if (label.dataset.original) {
        label.textContent = label.dataset.original;
        delete label.dataset.original;
      } else {
        label.dataset.original = label.textContent;
        label.textContent = 'Close';
      }
      label.classList.remove('is-open');
      label.style.pointerEvents = 'auto';
    }, 100);
  });
});
//ハンバーガーメニューここまで

