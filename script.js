document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');
  var header = document.querySelector('.site-header');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('mobile-open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
  }

  // Touch/keyboard support for dropdowns
  document.querySelectorAll('.nav-item > button').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      var item = btn.closest('.nav-item');
      var wasOpen = item.classList.contains('open');
      document.querySelectorAll('.nav-item.open').forEach(function (i) { i.classList.remove('open'); });
      if (!wasOpen) item.classList.add('open');
    });
  });

  document.addEventListener('click', function (e) {
    if (!e.target.closest('.nav-item')) {
      document.querySelectorAll('.nav-item.open').forEach(function (i) { i.classList.remove('open'); });
    }
  });

  // FAQ accordion (used on a few pages)
  document.querySelectorAll('.faq-item h4').forEach(function (h) {
    h.style.cursor = 'pointer';
    h.addEventListener('click', function () {
      var item = h.closest('.faq-item');
      item.classList.toggle('faq-open');
      var p = item.querySelector('p');
      if (p) p.style.display = item.classList.contains('faq-open') ? 'block' : 'none';
    });
  });
  document.querySelectorAll('.faq-item p').forEach(function (p, i) {
    if (i > 0) p.style.display = 'none';
  });

  // Sponsor / donation amount selector (donate + sponsor pages)
  document.querySelectorAll('.amount-pill').forEach(function (pill) {
    pill.addEventListener('click', function () {
      var group = pill.closest('.amount-group');
      group.querySelectorAll('.amount-pill').forEach(function (p) { p.classList.remove('selected'); });
      pill.classList.add('selected');
      var customInput = group.parentElement.querySelector('.custom-amount');
      if (customInput) customInput.value = '';
    });
  });
});
