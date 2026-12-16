// Biểu tượng nét đơn, dùng chung giữa trang chủ và chuyên đề.
(function () {
  'use strict';
  const paths = {
    book: 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
    sigma: 'M19 7V4H5l8 8-8 8h14v-3',
    plot: 'M3 3v18h18M6 16C11 16 10 7 15 9s5-1 6-5',
    pen: 'm15 5 4 4m-16 12 5-1 13-13a3 3 0 0 0-4-4L4 16z',
    stats: 'M4 20v-6h3v6ZM11 20V8h3v12ZM18 20V3h3v17Z',
    next: 'M4 12h16m-6-6 6 6-6 6', back:'M20 12H4m6-6-6 6 6 6',
    moon:'M21 13a9 9 0 1 1-10-10 7 7 0 0 0 10 10Z',
    sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z',
    check:'m4 12 5 5L20 6', close:'M5 5l14 14M19 5 5 19',
    reset:'M3 11a9 9 0 1 1 2 7M3 4v7h7',
    expand:'M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6',
    bulb:'M9 21h6M9 17q0-2-2-4a7 7 0 1 1 10 0q-2 2-2 4Z',
    clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
    bookmark:'M6 3h12v18l-6-4-6 4Z',
    down:'m6 9 6 6 6-6', arrow:'m9 6 6 6-6 6',
    folder:'M3 5h6l2 2h10v13H3z',
    list:'M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1',
    filter:'M3 7h4m4 0h10M3 17h10m4 0h4M7 4h4v6H7ZM13 14h4v6h-4Z',
    search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6'
  };
  function icon(name) {
    return '<svg class="ico" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="' + paths[name] + '"/></svg>';
  }
  window.studyIcon = icon;
  document.querySelectorAll('[data-icon]').forEach(el => el.insertAdjacentHTML('afterbegin', icon(el.dataset.icon)));
  window.addEventListener('toan:themechange', event => {
    const button = document.querySelector('[data-theme-toggle]');
    button.title = button.textContent;
    button.setAttribute('aria-label', button.title);
    button.innerHTML = icon(event.detail.theme === 'dark' ? 'sun' : 'moon');
  });
})();
