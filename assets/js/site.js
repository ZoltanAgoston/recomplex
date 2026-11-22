/* ReComplex Kft — landing behaviour.
   Progressive enhancement only: the page reads and works without JavaScript. */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------- mobile navigation -- */
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');

  if (header && toggle) {
    toggle.addEventListener('click', function () {
      var open = header.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });

    header.querySelectorAll('.nav a, .lang a').forEach(function (link) {
      link.addEventListener('click', function () {
        header.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ------------------------------------------------- approval queue demo -- */
  var queue = document.querySelector('[data-queue]');
  if (queue) {
    var items = Array.prototype.slice.call(queue.querySelectorAll('.queue__item'));
    var count = queue.querySelector('[data-queue-count]');
    var waitingLabel = queue.getAttribute('data-waiting-label') || '';
    var approvedLabel = queue.getAttribute('data-approved-label') || 'Approved';
    var done = 0;

    function render() {
      items.forEach(function (item, i) {
        var btn = item.querySelector('.queue__ok');
        var label = item.querySelector('.queue__label');
        var tag = item.querySelector('.queue__tag');
        if (i < done) {
          item.classList.add('is-done');
          btn.textContent = approvedLabel;
          btn.disabled = true;
        } else {
          item.classList.remove('is-done');
          btn.disabled = false;
          btn.textContent = btn.getAttribute('data-label') || 'OK';
        }
        if (tag) { tag.hidden = i < done; }
        if (label) { label.hidden = false; }
      });
      if (count) {
        count.textContent = (items.length - done) + ' ' + waitingLabel;
      }
    }

    items.forEach(function (item) {
      var btn = item.querySelector('.queue__ok');
      if (!btn) return;
      btn.setAttribute('data-label', btn.textContent.trim());
      btn.addEventListener('click', function () {
        if (item.classList.contains('is-done')) return;
        done += 1;
        render();
      });
    });

    render();
  }

  /* ------------------------------------------------------ scroll reveals -- */
  /* Mecanismo propio (getBoundingClientRect + scroll con rAF): no depende del
     IntersectionObserver y garantiza que nada se queda invisible. */
  var pending = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  function revealBatch() {
    var limit = window.innerHeight * 0.92;
    var revealed = 0;
    pending = pending.filter(function (el) {
      var rect = el.getBoundingClientRect();
      /* Todo lo que ya está por encima de la línea se revela: si el usuario
         salta a un ancla, nada puede quedarse invisible por el camino. */
      if (rect.top < limit) {
        el.style.transitionDelay = Math.min(revealed * 45, 240) + 'ms';
        el.classList.add('is-in');
        revealed += 1;
        return false;
      }
      return true;
    });
    return revealed;
  }

  function onScroll() {
    if (pending.length) revealBatch();
  }

  if (pending.length) {
    if (reduced) {
      pending.forEach(function (el) { el.classList.add('is-in'); });
      pending = [];
    } else {
      var lastRun = 0;
      var request = function () {
        var now = Date.now();
        if (now - lastRun < 60) return;
        lastRun = now;
        revealBatch();
      };
      window.addEventListener('scroll', request, { passive: true });
      window.addEventListener('resize', request, { passive: true });
      revealBatch();
      window.setTimeout(revealBatch, 400);
      window.setTimeout(revealBatch, 1500);
      window.setTimeout(revealBatch, 3500);
    }
  }

  /* ------------------------------------------------------------- details -- */
  var year = document.querySelector('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());
})();
