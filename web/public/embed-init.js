// Marca o documento como embutido antes do CSS pintar a página.
// O shell do Windows 98 abre cada skin em um iframe com ?embed=win98.
(function () {
  'use strict';
  try {
    const embed = new URLSearchParams(window.location.search).get('embed');
    if (embed) {
      document.documentElement.setAttribute('data-embed', embed);
      document.documentElement.classList.add('modo-embed');
    }
  } catch (_) { /* modo privado ou URL estranha */ }
})();
