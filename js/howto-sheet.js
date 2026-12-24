/* How to Use sheet (isaymotion shared module, v1.0, Dec 2026): for apps that have no page addresses of their own.
   Load right after js/tour.js. Never fork it. The app only needs links to #/how-to-use and, in data/howto.js:
     screens: { '#/': 'button selector' or function, '#/reports': ... }   how to open each screen a tour step names in "at"
   Shows the guide in a full-page sheet, and opens the right screen when a tour asks for it. */
(function () {
  'use strict';
  if (!window.HowTo) return;
  var S = (window.HOWTO && window.HOWTO.screens) || {}, sheet = null, back = null;
  function open(id) {
    if (!sheet) {
      var st = document.createElement('style');
      st.textContent = '.hws{position:fixed;inset:0;z-index:8000;overflow:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;background:var(--paper,var(--bg,#fff));color:var(--ink,#1b1b1b);font:400 1rem/1.5 Figtree,system-ui,sans-serif;text-align:left}' +
        '.hws__in{max-width:720px;margin:0 auto;padding:calc(12px + env(safe-area-inset-top,0px)) 16px calc(40px + env(safe-area-inset-bottom,0px))}' +
        '.hws__bar{display:flex;justify-content:flex-end}.hws h1{font-size:1.6rem;line-height:1.2;margin:0 0 6px}.hws h2{font-size:1.15rem}';
      document.head.appendChild(st);
      sheet = document.createElement('div'); sheet.className = 'hws'; sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-modal', 'true'); sheet.setAttribute('aria-label', 'How to Use'); sheet.tabIndex = -1; sheet.lang = 'en';
      sheet.addEventListener('click', function (e) { if (e.target.closest('[data-hws-close]')) close(); });
    }
    if (!sheet.isConnected) { back = document.activeElement; document.body.appendChild(sheet); }
    sheet.innerHTML = '<div class="hws__in"><div class="hws__bar"><button type="button" class="hw-btn" data-hws-close>Close</button></div>' + window.HowTo.page(id) + '</div>';
    sheet.scrollTop = 0; sheet.focus({ preventScroll: true });
    if (id) setTimeout(function () { var d = document.getElementById('hw-' + id); if (d && sheet.isConnected) sheet.scrollTop += d.getBoundingClientRect().top - 70; }, 30);
  }
  function hide() { if (sheet && sheet.isConnected) { sheet.remove(); if (back && back.isConnected && back.focus) back.focus({ preventScroll: true }); } }
  function close() { hide(); try { history.replaceState(history.state, '', location.pathname + location.search); } catch (e) { location.hash = '#/'; } }
  function route() {
    var h = location.hash, m = /^#\/how-to-use(?:\/([\w-]+))?$/.exec(h);
    if (m) return open(m[1] || '');
    hide();
    var go = S[h]; if (!go) return;
    if (typeof go === 'function') go(); else { var el = document.querySelector(go); if (el) el.click(); }
  }
  /* Same address twice fires no hashchange, so a link tapped while the address is already there opens the sheet here. */
  document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[href="#/how-to-use"]'); if (a && location.hash === '#/how-to-use') { e.preventDefault(); route(); } });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && sheet && sheet.isConnected && !window.HowTo.running()) { e.stopPropagation(); close(); } });
  window.addEventListener('hashchange', route);
  window.addEventListener('load', function () { if (/^#\/how-to-use/.test(location.hash)) route(); });
})();
