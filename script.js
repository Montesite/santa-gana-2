(function () {
  'use strict';

  // Navegação: fundo ao rolar
  var nav = document.getElementById('nav');
  function onScroll() {
    nav.classList.toggle('is-scrolled', window.scrollY > 50);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Menu mobile
  var toggle = document.getElementById('navToggle');
  var mobile = document.getElementById('navMobile');
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    mobile.hidden = !open;
  }
  toggle.addEventListener('click', function () {
    setMenu(mobile.hidden);
  });
  mobile.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () { setMenu(false); });
  });

  // Ano no rodapé
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Toast
  var viewport = document.getElementById('toastViewport');
  function showToast(title, description) {
    var toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.innerHTML =
      '<div class="toast-title"></div><div class="toast-desc"></div>' +
      '<button type="button" class="toast-close" aria-label="Fechar">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>' +
      '</button>';
    toast.querySelector('.toast-title').textContent = title;
    toast.querySelector('.toast-desc').textContent = description;

    function close() {
      toast.classList.add('is-leaving');
      setTimeout(function () { toast.remove(); }, 300);
    }
    toast.querySelector('.toast-close').addEventListener('click', close);
    viewport.innerHTML = '';
    viewport.appendChild(toast);
    setTimeout(close, 5000);
  }

  // Formulário de orçamento
  var form = document.getElementById('contactForm');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    showToast('Mensagem enviada!', 'Entraremos em contato em breve. Obrigado!');
    form.reset();
  });
})();
