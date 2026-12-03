// web/public/snd.js — SfxController v2
// Um único controlador de áudio. Evento sem arquivo verificado fica em silêncio.
// Chaves de persistência: mila.muted e mila.volume.
(function () {
  'use strict';

  var BASE = './sounds/';
  var STORE_MUTE = 'mila.muted';
  var STORE_VOL = 'mila.volume';
  var TEMA_PADRAO = 'win98';

  var MATRIZ = {
    win98: {
      startup: 'win98/startup.mp3',
      logon: 'win98/logon.mp3',
      error: 'win98/error.mp3',
      notify: 'win98/ding.mp3',
      click: 'win98/ding.mp3'
    },
    xp: {
      startup: 'winxp/startup.mp3',
      uac: 'winxp/error.mp3',
      error: 'winxp/error.mp3',
      notify: 'winxp/notify.mp3',
      click: 'winxp/notify.mp3'
    },
    'google-1999': {
      notify: 'google/search.mp3',
      click: 'google/search.mp3'
    },
    'youtube-2008': {},
    'twitter-2012': {
      notify: 'twitter/tweet.mp3',
      click: 'twitter/tweet.mp3'
    },
    'cn-2000s': {
      startup: 'cartoon-network/jingle.mp3',
      notify: 'cartoon-network/jingle.mp3'
    },
    'cn-2018': {
      startup: 'cartoon-network/jingle.mp3',
      notify: 'cartoon-network/jingle.mp3'
    },
    clickjogos: {
      // Sem som de marca verificado para o ClickJogos: a skin fica em silêncio,
      // como Tumblr/MediaFire/4shared no acervo.
    },
    animaljam: {
      notify: 'animaljam/notify.mp3',
      click: 'animaljam/notify.mp3'
    },
    facebook: {
      notify: 'facebook/notify.mp3',
      click: 'facebook/notify.mp3'
    },
    myspace: {
      notify: 'myspace/notify.mp3',
      click: 'myspace/notify.mp3'
    },
    gartic: {
      notify: 'gartic/notify.mp3',
      click: 'gartic/notify.mp3'
    },
    clubpenguin: {
      notify: 'clubpenguin/notify.mp3',
      click: 'clubpenguin/notify.mp3'
    },
    amino: {
      notify: 'amino/notify.mp3',
      click: 'amino/notify.mp3'
    },
  };

  var ALIASES = {
    'easter.hack': null,
    online: 'notify',
    offline: 'notify',
    moeda: 'notify',
    notificar: 'notify',
    sucesso: 'notify',
    download: 'notify',
    erro: 'error',
    click: 'click',
    startup: 'startup',
    logon: 'logon',
    uac: 'uac'
  };

  var pool = {};
  var fila = [];
  var tentativas = {};
  var desbloqueado = false;
  var iniciado = false;
  var temaAtivo = TEMA_PADRAO;
  var startupOk = false;
  var startupTocando = false;
  // Sem botão visível, o som parte ligado. A preferência salva em mila.muted
  // continua valendo; definirMute segue disponível na API para testes.
  var muteado = lerBool(STORE_MUTE, false);
  var volume = lerNumero(STORE_VOL, 0.6);

  function lerNumero(chave, padrao) {
    try {
      var valor = parseFloat(localStorage.getItem(chave));
      return isFinite(valor) ? Math.min(1, Math.max(0, valor)) : padrao;
    } catch (_) {
      return padrao;
    }
  }

  function lerBool(chave, padrao) {
    try {
      var valor = localStorage.getItem(chave);
      return valor === null ? padrao : valor === '1';
    } catch (_) {
      return padrao;
    }
  }

  function gravar(chave, valor) {
    try { localStorage.setItem(chave, String(valor)); } catch (_) { /* modo privado */ }
  }

  function tema() {
    var atual = document.documentElement.getAttribute('data-theme') || TEMA_PADRAO;
    return Object.prototype.hasOwnProperty.call(MATRIZ, atual) ? atual : TEMA_PADRAO;
  }

  function arquivoPara(evento, nomeTema) {
    var mapa = MATRIZ[nomeTema || temaAtivo];
    var tipo = Object.prototype.hasOwnProperty.call(ALIASES, evento) ? ALIASES[evento] : evento;
    return tipo && mapa && mapa[tipo] ? BASE + mapa[tipo] : null;
  }

  function carregar(evento, nomeTema) {
    var url = arquivoPara(evento, nomeTema);
    if (!url || pool[url]) return Boolean(pool[url]);
    var audio = new Audio();
    audio.preload = 'auto';
    audio.src = url;
    audio.volume = muteado ? 0 : volume;
    if (evento === 'startup') {
      audio.addEventListener('canplay', function () {
        if (!startupOk && !startupTocando) tocar('startup', true);
      }, { once: true });
    }
    pool[url] = [audio];
    return true;
  }

  function preload(nomeTema) {
    var eventos = Object.keys(MATRIZ[nomeTema] || {});
    eventos.forEach(function (evento) { carregar(evento, nomeTema); });
  }

  function escoarFila() {
    var pendentes = fila.slice();
    fila.length = 0;
    pendentes.forEach(tocar);
  }

  function desbloquear() {
    if (desbloqueado) return;
    desbloqueado = true;
    document.removeEventListener('pointerdown', desbloquear, true);
    document.removeEventListener('mousedown', desbloquear, true);
    document.removeEventListener('click', desbloquear, true);
    document.removeEventListener('keydown', desbloquear, true);
    document.removeEventListener('touchstart', desbloquear, true);
    // O navegador pode ter barrado o áudio do carregamento. O primeiro gesto
    // vira a segunda chance, sem exigir que a pessoa clique num botão de som.
    if (!startupOk && !startupTocando) tocar('startup', true);
    escoarFila();
  }

  function retentarStartup() {
    if (startupOk || startupTocando || muteado) return;
    if (document.visibilityState === 'hidden') return;
    tocar('startup', true);
  }

  function falhar(evento, erro) {
    if (evento === 'startup') {
      startupTocando = false;
      if ((tentativas.startup || 0) === 0) {
        console.info('[Mila] som de início aguardando gesto:', (erro && erro.name) || erro);
      }
    }
    var jaTentou = tentativas[evento] || 0;
    if (jaTentou >= 1) return;
    tentativas[evento] = jaTentou + 1;
    if (fila.indexOf(evento) === -1) fila.push(evento);
    if (desbloqueado) window.setTimeout(escoarFila, 0);
  }

  // O Chrome barra som antes do primeiro gesto, mas libera mídia muda. Toca
  // mudo e desmuta logo em seguida; se o navegador pausar, cai na fila.
  function tocarMudo(audio, evento) {
    if (audio.readyState < 2) {
      audio.addEventListener('canplay', function () { tocarMudo(audio, evento); }, { once: true });
      return;
    }
    audio.muted = true;
    try { audio.currentTime = 0; } catch (_) { /* ainda carregando */ }
    var promessa = audio.play();
    if (!promessa || !promessa.then) { falhar(evento); return; }
    promessa.then(function () {
      window.setTimeout(function () {
        audio.muted = false;
        window.setTimeout(function () {
          if (audio.paused) {
            audio.muted = true;
            falhar(evento);
            return;
          }
          if (evento === 'startup') { startupOk = true; startupTocando = false; }
        }, 160);
      }, 80);
    }).catch(function (erro) {
      audio.muted = true;
      falhar(evento, erro);
    });
  }

  function tocar(evento, forcar) {
    if (!evento || muteado) return;
    if (evento === 'startup' && !forcar && (startupOk || startupTocando)) return;
    var naFila = fila.indexOf(evento);
    if (naFila !== -1) fila.splice(naFila, 1);
    var url = arquivoPara(evento);
    if (!url) return;
    carregar(evento);
    var lista = pool[url];
    var audio = null;
    for (var i = 0; i < lista.length; i++) {
      if (lista[i].paused || lista[i].ended) { audio = lista[i]; break; }
    }
    if (!audio) {
      audio = lista[0].cloneNode();
      audio.preload = 'auto';
      lista.push(audio);
    }
    audio.volume = volume;
    audio.muted = false;
    try { audio.currentTime = 0; } catch (_) { /* áudio ainda não carregou */ }
    // Tenta tocar de imediato para que o startup acompanhe o carregamento.
    // Só entra na fila se o navegador recusar o autoplay.
    if (evento === 'startup') startupTocando = true;
    var promessa = audio.play();
    if (promessa && promessa.then) {
      promessa.then(function () {
        if (evento === 'startup') { startupOk = true; startupTocando = false; }
      }).catch(function (erro) {
        if (evento === 'startup' && erro && erro.name === 'NotAllowedError') {
          tocarMudo(audio, evento);
          return;
        }
        falhar(evento, erro);
      });
    } else if (evento === 'startup') {
      startupTocando = false;
    }
  }

  function definirTema(nomeTema) {
    var novo = Object.prototype.hasOwnProperty.call(MATRIZ, nomeTema) ? nomeTema : TEMA_PADRAO;
    if (novo !== temaAtivo) {
      startupOk = false;
      startupTocando = false;
    }
    temaAtivo = novo;
    preload(temaAtivo);
  }

  function definirMute(valor) {
    muteado = Boolean(valor);
    gravar(STORE_MUTE, muteado ? '1' : '0');
    Object.keys(pool).forEach(function (url) {
      pool[url].forEach(function (audio) { audio.volume = muteado ? 0 : volume; });
    });
    if (muteado) fila.length = 0;
  }

  function definirVolume(valor) {
    volume = Math.min(1, Math.max(0, Number(valor) || 0));
    gravar(STORE_VOL, volume.toFixed(2));
    Object.keys(pool).forEach(function (url) {
      pool[url].forEach(function (audio) { audio.volume = muteado ? 0 : volume; });
    });
  }

  function alternarMute() {
    definirMute(!muteado);
    return muteado;
  }

  function avisarInicioTema() {
    var atual = tema();
    var evento = Object.prototype.hasOwnProperty.call(MATRIZ[atual], 'startup') ? 'startup' : 'notify';
    tocar(evento);
  }

  function init() {
    if (iniciado) return;
    iniciado = true;
    temaAtivo = tema();
    document.addEventListener('pointerdown', desbloquear, true);
    document.addEventListener('mousedown', desbloquear, true);
    document.addEventListener('click', desbloquear, true);
    document.addEventListener('keydown', desbloquear, true);
    document.addEventListener('touchstart', desbloquear, true);
    document.addEventListener('visibilitychange', retentarStartup);
    window.addEventListener('pageshow', retentarStartup);
    window.addEventListener('focus', retentarStartup);
    preload(temaAtivo);
    // Alguns navegadores liberam o áudio só depois que a página assenta.
    // Tentativas espaçadas cobrem isso sem exigir clique.
    [500, 1100, 1900, 3000].forEach(function (ms) {
      window.setTimeout(retentarStartup, ms);
    });
    // O disparo de startup é feito por boot-sound.js e app.js enquanto a tela
    // de carregamento está visível. Se o navegador bloquear autoplay, fica na
    // fila e toca no primeiro gesto em qualquer lugar da página.
  }

  var SfxController = {
    init: init,
    ligar: init,
    tocar: tocar,
    definirTema: definirTema,
    definirMute: definirMute,
    definirVolume: definirVolume,
    alternar: alternarMute,
    desativar: function () { definirMute(true); },
    ativar: function () { definirMute(false); },
    estaLigado: function () { return !muteado; },
    estaMuteado: function () { return muteado; },
    obterVolume: function () { return volume; },
    estado: function () {
      var url = arquivoPara('startup');
      var audio = url && pool[url] && pool[url][0];
      return {
        startupOk: startupOk,
        startupTocando: startupTocando,
        pausado: audio ? audio.paused : null,
        mudo: audio ? audio.muted : null,
        tempo: audio ? Number(audio.currentTime.toFixed(2)) : null
      };
    },
    pendencias: function () { return fila.slice(); },
    matriz: MATRIZ,
    avisarInicioTema: avisarInicioTema
  };

  window.SfxController = SfxController;
  window.Sfx = SfxController;
})();
