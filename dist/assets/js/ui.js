/**
 * ReComplex – 3D kártyahatás.
 * A .rcx-3d elemek egérrel finoman megdőlnek (perspektíva), az árnyék a dőléssel ellentétes
 * irányba mozdul, és egy halvány fényfolt követi a mutatót (Apple-szerű üveghatás).
 * Érintőképernyőn és csökkentett mozgás beállításnál csak a nyugodt alapállapot marad.
 */
(function () {
  'use strict';
  // Nagyítás tiltása (iOS Safari a viewport beállítást nem tartja be)
  ['gesturestart', 'gesturechange', 'gestureend'].forEach(function (t) { document.addEventListener(t, function (e) { e.preventDefault(); }, { passive: false }); });
  document.addEventListener('touchmove', function (e) { if (e.touches && e.touches.length > 1) e.preventDefault(); }, { passive: false });
  var utolso = 0;
  document.addEventListener('touchend', function (e) { var most = Date.now(); if (most - utolso < 320) e.preventDefault(); utolso = most; }, { passive: false });
  document.addEventListener('wheel', function (e) { if (e.ctrlKey) e.preventDefault(); }, { passive: false });
  document.addEventListener('keydown', function (e) { if ((e.ctrlKey || e.metaKey) && ['+', '-', '=', '0'].indexOf(e.key) > -1) e.preventDefault(); });

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var finom = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  // Nagy (hero) dobozok erősebben, a többi kártya finomabban dől
  // 3D dőlés csak a hero dobozokon (.rcx-3d); a többi doboz csak fényt kap:
  // az egérrel mozgó, évszak- és napszakszínű ragyogást és éjjel a végigsöprő fénycsíkot
  function felkeszit(el) {
    var dol = el.classList.contains('rcx-3d');
    var MAX_X = 6, MAX_Y = 8;
    el.classList.add('rcx-fenyes');
    if (el.__rcx3d) return; el.__rcx3d = true;
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    var feny = document.createElement('span');
    feny.className = 'rcx-feny'; feny.setAttribute('aria-hidden', 'true');
    el.appendChild(feny);
    if (!finom) return;
    var keret = null;
    el.addEventListener('pointerenter', function () { el.classList.add('rcx-3d-aktiv'); });
    el.addEventListener('pointermove', function (e) {
      if (keret) return;
      keret = requestAnimationFrame(function () {
        keret = null;
        var r = el.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        el.style.setProperty('--fx', (px * 100).toFixed(1) + '%');
        el.style.setProperty('--fy', (py * 100).toFixed(1) + '%');
        if (!dol) return;
        var rx = (0.5 - py) * MAX_X * 2, ry = (px - 0.5) * MAX_Y * 2;
        el.style.transform = 'perspective(1000px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) translateY(-6px) scale(1.012)';
        el.style.boxShadow = 'inset 0 1px 0 rgba(255,255,255,.85),' + (-ry * 1.6).toFixed(1) + 'px ' + (rx * 1.6 + 28).toFixed(1) + 'px 60px -16px rgba(15,23,42,.32)';
      });
    });
    el.addEventListener('pointerleave', function () {
      el.classList.remove('rcx-3d-aktiv');
      if (dol) { el.style.transform = ''; el.style.boxShadow = ''; }
    });
  }
  var CEL = '.rcx-3d, .soft-shadow.rounded-2xl, .soft-shadow.rounded-3xl, .card-hover';
  function indit() {
    document.querySelectorAll(CEL).forEach(function (el) { if (!el.closest('header, .rcx-panel')) felkeszit(el); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', indit); else indit();
})();
