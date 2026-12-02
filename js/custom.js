/* TradeWithMrB - custom.js (vanilla JS, no jQuery needed) */
document.addEventListener('DOMContentLoaded', function () {

  // 1. Footer year
  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  // 2. Mobile menu
  var menu = document.getElementById('menu');
  var burger = document.getElementById('burger');
  if (menu && burger) {
    burger.addEventListener('click', function () { menu.classList.toggle('open'); });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { menu.classList.remove('open'); });
    });
  }

  // 3. Pop-ups (access + brokerage). Buttons use data-open="<dialogId>"
  document.querySelectorAll('[data-open]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var dlg = document.getElementById(btn.dataset.open);
      if (dlg) dlg.showModal();
    });
  });
  document.querySelectorAll('dialog').forEach(function (dlg) {
    var close = dlg.querySelector('[data-close]');
    if (close) close.addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  });

  // 4. Back to top button
  var topBtn = document.getElementById('top');
  if (topBtn) {
    window.addEventListener('scroll', function () {
      topBtn.style.display = window.scrollY > 600 ? 'block' : 'none';
    });
    topBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 5. Reveal-on-scroll animation
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }
});