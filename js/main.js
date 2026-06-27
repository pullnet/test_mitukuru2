/* ミツクル — shared interactions */
(function () {
  'use strict';

  /* ---------- Mobile hamburger menu ---------- */
  function initMenu() {
    var header = document.querySelector('[data-header]');
    var burger = document.querySelector('[data-burger]');
    if (!header || !burger) return;

    function toggle() {
      var open = header.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    function close() {
      header.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
    }

    burger.addEventListener('click', toggle);
    header.querySelectorAll('.gnav-mobile a').forEach(function (a) {
      a.addEventListener('click', close);
    });
    // Close when resizing up to desktop
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1024) close();
    });
  }

  /* ---------- Category tabs (hearing sheet etc.) ---------- *
   * Markup contract:
   *   <button class="tab" data-tab="web"> ... </button>
   *   <div data-panel="web"> ... </div>
   *   optional: elements with data-cat-pill that update to the active label
   * Container element carries [data-tabs].
   */
  function initTabs() {
    document.querySelectorAll('[data-tabs]').forEach(function (group) {
      var tabs = group.querySelectorAll('.tab[data-tab]');
      // Panels may live outside the tab bar; scope to the closest [data-tabs-scope] or document.
      var scope = group.closest('[data-tabs-scope]') || document;

      function activate(key, label) {
        tabs.forEach(function (t) {
          t.classList.toggle('is-active', t.getAttribute('data-tab') === key);
        });
        scope.querySelectorAll('[data-panel]').forEach(function (p) {
          p.style.display = (p.getAttribute('data-panel') === key) ? '' : 'none';
        });
        if (label) {
          scope.querySelectorAll('[data-cat-pill]').forEach(function (el) {
            el.textContent = label;
          });
        }
      }

      tabs.forEach(function (t) {
        t.addEventListener('click', function () {
          activate(t.getAttribute('data-tab'), t.textContent.trim());
        });
      });

      // Initialise from the tab already marked active (or first).
      var initial = group.querySelector('.tab.is-active') || tabs[0];
      if (initial) activate(initial.getAttribute('data-tab'), initial.textContent.trim());
    });
  }

  /* ---------- Demo form guard (prototype only) ---------- */
  function initForms() {
    document.querySelectorAll('form[data-demo]').forEach(function (f) {
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        alert('送信ありがとうございます（このフォームはデザインサンプルです）。');
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initMenu();
    initTabs();
    initForms();
  });
})();
