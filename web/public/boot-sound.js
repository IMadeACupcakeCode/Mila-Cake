// web/public/boot-sound.js — dispara o som de início durante o carregamento.
// Roda antes do app.js para tentar o autoplay o mais cedo possível. Se o
// navegador bloquear, o snd.js guarda o evento e toca no primeiro gesto.
(function () {
  'use strict';
  if (!window.Sfx) return;

  var tema = 'win98';
  try {
    var daUrl = new URLSearchParams(window.location.search).get('theme');
    var salvo = localStorage.getItem('mila-tema');
    tema = daUrl || salvo || tema;
  } catch (_) { /* modo privado */ }

  if (!Object.prototype.hasOwnProperty.call(window.Sfx.matriz, tema)) tema = 'win98';
  window.Sfx.definirTema(tema);
  window.Sfx.init();

  function tocarInicio() {
    window.Sfx.tocar('startup');
  }

  if (document.readyState === 'complete') tocarInicio();
  else window.addEventListener('load', tocarInicio, { once: true });
})();
