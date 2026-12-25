// CSS controls the layout. Leave the links visible if this script is unavailable.
(function () {
  'use strict';
  var header = document.querySelector('.archive-header');
  var button = document.getElementById('menu-toggle');

  function isOpen() {
    return button.getAttribute('aria-expanded') === 'true';
  }

  function closeMenu() {
    button.setAttribute('aria-expanded', 'false');
  }

  button.addEventListener('click', function () {
    button.setAttribute('aria-expanded', isOpen() ? 'false' : 'true');
    header.scrollTop = 0;
  });
  document.addEventListener('click', function (event) {
    if (isOpen() && !button.contains(event.target)) closeMenu();
  });
  document.addEventListener('focusin', function (event) {
    if (isOpen() && !header.contains(event.target)) closeMenu();
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && isOpen()) {
      closeMenu();
      button.focus();
    }
  });
  window.addEventListener('resize', function () {
    if (isOpen() && !button.getClientRects().length) closeMenu();
  });
  window.addEventListener('pageshow', closeMenu);
  button.hidden = false;
  header.classList.add('menu-ready');
}());
