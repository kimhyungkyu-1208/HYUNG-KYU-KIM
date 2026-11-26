(function () {
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('navigation');
  if (!toggle || !nav) return;

  function closeMenu() { nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); }
  toggle.addEventListener('click', function () {
    toggle.setAttribute('aria-expanded', String(nav.classList.toggle('is-open')));
  });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { closeMenu(); toggle.focus(); }
  });

  // Highlight the nav link of the section currently in view.
  var links = Array.prototype.filter.call(nav.querySelectorAll('a'), function (a) { return a.hash; });
  var targets = links.map(function (a) { return document.getElementById(a.hash.slice(1)); });
  function update() {
    var current = 0;
    targets.forEach(function (t, i) { if (t && t.getBoundingClientRect().top <= 140) current = i; });
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = targets.length - 1;
    links.forEach(function (a, i) {
      if (i === current) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', update, { passive: true });
  update();
})();
