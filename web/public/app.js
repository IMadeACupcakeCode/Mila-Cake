// web/public/app.js
// ── Mila · front-end ──────────────────────────────────────────────────
// Sem frameworks: navegação por páginas, visual aleatório a cada visita,
// troca secreta de plataforma + popup acessível,
// e dados vindos da API do bot (/api/...).

(() => {
  const TEMAS = {
    win98: { nome: 'Windows 98', emoji: '🪟', cores: ['#008080', '#000080', '#c0c0c0', '#ffffff'], desc: 'Clássico, cinza 3D, barra de tarefas.', marca: 'Windows 98', subtitulo: 'Mila · Iniciar', titulo: 'Mila | Windows 98', corNavegador: '#000080', abas: { comandos: 'Manual', ranking: 'Destaques', loja: 'Loja', carteira: 'Perfil', pokemon: 'Pokémon', divulgar: 'Divulgar', criadora: 'Criador', referencias: 'Sobre' }, rodape: 'Mila · Windows 98', tituloRanking: 'Destaques do Sistema', tituloLoja: 'Painel de Controle', tituloPerfil: 'Meu Computador' },
    win7: { nome: 'Windows 7', emoji: '🪟', cores: ['#0078d7', '#1a9fff', '#e8f2fe', '#ffffff'], desc: 'Aero Glass, transparência, taskbar.', marca: 'Windows 7', subtitulo: 'Mila · Iniciar', titulo: 'Mila | Windows 7', corNavegador: '#0078d7', abas: { comandos: 'Manual', ranking: 'Destaques', loja: 'Loja', carteira: 'Perfil', pokemon: 'Pokémon', divulgar: 'Divulgar', criadora: 'Criador', referencias: 'Sobre' }, rodape: 'Mila · Windows 7', tituloRanking: 'Destaques do Sistema', tituloLoja: 'Painel de Controle', tituloPerfil: 'Meu Computador' },
    ddtank: { nome: 'DDTANK', emoji: '💣', cores: ['#1a0a2e', '#ff3366', '#ffcc00', '#00ffcc'], desc: 'Estilo jogo de artilharia, explosões, ângulos.', marca: 'DDTANK', subtitulo: 'Mila · Batalha', titulo: 'Mila | DDTANK', corNavegador: '#1a0a2e', abas: { comandos: 'Manual', ranking: 'Destaques', loja: 'Loja', carteira: 'Perfil', pokemon: 'Pokémon', divulgar: 'Divulgar', criadora: 'Criador', referencias: 'Sobre' }, rodape: 'Mila · DDTANK', tituloRanking: 'Ranking de Artilheiros', tituloLoja: 'Arsenal', tituloPerfil: 'Quartel General' },
    facebook: { nome: 'Facebook', emoji: '📘', cores: ['#3b5998', '#4e69a2', '#e9ebee', '#ffffff'], desc: 'Feed, páginas e comunidade.', marca: 'facebook', subtitulo: 'Mila · Amigos', titulo: 'Mila | Facebook', corNavegador: '#3b5998', abas: { comandos: 'Manual', ranking: 'Destaques', loja: 'Loja', carteira: 'Perfil', pokemon: 'Pokémon', divulgar: 'Divulgar', criadora: 'Criador', referencias: 'Sobre' }, rodape: 'Mila · Facebook', tituloRanking: 'Pessoas em destaque', tituloLoja: 'Loja da Mila', tituloPerfil: 'Perfil' },
    gplus: { nome: 'Google+', emoji: '➕', cores: ['#db4437', '#f4b400', '#f1f1f1', '#ffffff'], desc: 'Círculos, novidades e comunidades.', marca: 'Google+', subtitulo: 'Mila · Comandos', titulo: 'Mila - Google+', corNavegador: '#db4437', abas: { comandos: 'Comandos', ranking: 'Círculos', loja: 'Loja', carteira: 'Perfil', pokemon: 'Pokémon', divulgar: 'Divulgar', criadora: 'Criador', referencias: 'Sobre' }, rodape: 'Mila · Google+', tituloRanking: 'Pessoas em destaque', tituloLoja: 'Loja', tituloPerfil: 'Perfil' },
    skype: { nome: 'Skype', emoji: '💬', cores: ['#00aff0', '#7fba00', '#dcf4ff', '#ffffff'], desc: 'Conversas, contatos e chamadas.', marca: 'Skype', subtitulo: 'Mila · contatos', titulo: 'Mila | Skype', corNavegador: '#00aff0', abas: { comandos: 'Conversas', ranking: 'Contatos', loja: 'Loja', carteira: 'Perfil', pokemon: 'Pokémon', divulgar: 'Divulgar', criadora: 'Criador', referencias: 'Sobre' }, rodape: 'Mila · Skype', tituloRanking: 'Pessoas em destaque', tituloLoja: 'Loja', tituloPerfil: 'Perfil' },
  };

  const ORDEM_TEMAS = Object.keys(TEMAS);

// Temas para variação aleatória a cada visita (todos os temas disponíveis)
const TEMAS_ALEATORIOS = Object.keys(TEMAS);
  const VALOR_CRIADOR = `+${'9'.repeat(30)}`;
  const URL_AUDIO_HACK = 'https://www.myinstants.com/media/sounds/x-files-theme-song-copy_ppcqym5_qvW8arE.mp3';
  const PAGINAS = {
    comandos: '/',
    ranking: '/ranking',
    loja: '/loja',
    carteira: '/perfil',
    pokemon: '/pokemon',
    divulgar: '/divulgar',
    criadora: '/criadora',
    referencias: '/referencias',
  };
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  const estado = {
    tema: 'facebook',
    ranking: 'money',
    perfilAtual: null,
    popupAberto: false,
    trocando: false,
    focoAnterior: null,
    pokemonPainel: 'manual',
    pokemonRanking: 'global',
    pokemonUsername: '',
    pokemonServidores: null,
  };

  // ── Sons imersivos (Web Audio — sintetizados, sem arquivos externos,
  //    respeitando a CSP que restringe media-src) ──────────────────────
  const SOM_PERFIS = {
    win98: {
      volume: 0.4,
      inicio: [
        { f: 311.13, t: 0, d: 1.6, tipo: 'triangle', v: 0.16, ataque: 0.25 },
        { f: 466.16, t: 0.05, d: 1.5, tipo: 'triangle', v: 0.12, ataque: 0.3 },
        { f: 622.25, t: 0.1, d: 1.4, tipo: 'sine', v: 0.12, ataque: 0.35 },
        { f: 466.16, t: 0.9, d: 0.9, tipo: 'sine', v: 0.14 },
        { f: 622.25, t: 1.0, d: 0.8, tipo: 'sine', v: 0.1 },
        { f: 932.33, t: 1.15, d: 0.9, tipo: 'sine', v: 0.08 },
      ],
      clique: [{ f: 880, d: 0.05, tipo: 'square', v: 0.05, fim: 660 }],
      navegar: [
        { f: 523.25, d: 0.07, tipo: 'square', v: 0.05 },
        { f: 783.99, t: 0.06, d: 0.09, tipo: 'square', v: 0.05 },
      ],
      notificar: [
        { f: 830.61, d: 0.18, tipo: 'sine', v: 0.14 },
        { f: 1244.51, t: 0.14, d: 0.35, tipo: 'sine', v: 0.12 },
      ],
      sucesso: [
        { f: 523.25, d: 0.12, tipo: 'triangle', v: 0.12 },
        { f: 659.25, t: 0.1, d: 0.12, tipo: 'triangle', v: 0.12 },
        { f: 783.99, t: 0.2, d: 0.3, tipo: 'triangle', v: 0.14 },
      ],
      erro: [
        { f: 196, d: 0.3, tipo: 'sawtooth', v: 0.1 },
        { f: 185, t: 0.28, d: 0.4, tipo: 'sawtooth', v: 0.1 },
      ],
    },
    win7: {
      volume: 0.4,
      inicio: [
        { f: 261.63, t: 0, d: 1.8, tipo: 'sine', v: 0.16, ataque: 0.4 },
        { f: 392, t: 0.12, d: 1.6, tipo: 'sine', v: 0.13, ataque: 0.45 },
        { f: 523.25, t: 0.24, d: 1.5, tipo: 'triangle', v: 0.1, ataque: 0.5 },
        { f: 783.99, t: 0.6, d: 1.2, tipo: 'sine', v: 0.08, ataque: 0.4 },
      ],
      clique: [{ f: 660, d: 0.06, tipo: 'sine', v: 0.06, fim: 520 }],
      navegar: [{ f: 587.33, d: 0.12, tipo: 'sine', v: 0.08, fim: 880 }],
      notificar: [
        { f: 987.77, d: 0.2, tipo: 'sine', v: 0.12 },
        { f: 1318.51, t: 0.16, d: 0.4, tipo: 'sine', v: 0.1 },
      ],
      sucesso: [
        { f: 587.33, d: 0.14, tipo: 'sine', v: 0.12 },
        { f: 880, t: 0.12, d: 0.32, tipo: 'sine', v: 0.13 },
      ],
      erro: [
        { f: 220, d: 0.35, tipo: 'triangle', v: 0.1, fim: 180 },
        { f: 110, t: 0.05, d: 0.45, tipo: 'sine', v: 0.08 },
      ],
    },
    ddtank: {
      volume: 0.45,
      inicio: [
        { f: 261.63, t: 0, d: 0.12, tipo: 'square', v: 0.12 },
        { f: 329.63, t: 0.1, d: 0.12, tipo: 'square', v: 0.12 },
        { f: 392, t: 0.2, d: 0.12, tipo: 'square', v: 0.12 },
        { f: 523.25, t: 0.3, d: 0.5, tipo: 'square', v: 0.14 },
        { f: 1046.5, t: 0.34, d: 0.45, tipo: 'sawtooth', v: 0.06 },
      ],
      clique: [{ f: 220, d: 0.07, tipo: 'square', v: 0.08, fim: 110 }],
      navegar: [{ f: 440, d: 0.1, tipo: 'sawtooth', v: 0.08, fim: 880 }],
      notificar: [
        { f: 987.77, d: 0.09, tipo: 'square', v: 0.1 },
        { f: 1318.51, t: 0.09, d: 0.3, tipo: 'square', v: 0.12 },
      ],
      sucesso: [
        { f: 523.25, d: 0.1, tipo: 'square', v: 0.11 },
        { f: 659.25, t: 0.09, d: 0.1, tipo: 'square', v: 0.11 },
        { f: 1046.5, t: 0.18, d: 0.35, tipo: 'square', v: 0.13 },
      ],
      erro: [
        { f: 330, d: 0.15, tipo: 'sawtooth', v: 0.12, fim: 165 },
        { f: 330, t: 0.2, d: 0.25, tipo: 'sawtooth', v: 0.12, fim: 110 },
      ],
    },
    facebook: {
      volume: 0.35,
      inicio: [
        { f: 349.23, t: 0, d: 0.6, tipo: 'sine', v: 0.14 },
        { f: 523.25, t: 0.08, d: 0.6, tipo: 'sine', v: 0.12 },
        { f: 698.46, t: 0.16, d: 0.8, tipo: 'sine', v: 0.1 },
      ],
      clique: [{ f: 740, d: 0.05, tipo: 'sine', v: 0.06, fim: 600 }],
      navegar: [{ f: 698.46, d: 0.1, tipo: 'sine', v: 0.08 }],
      notificar: [{ f: 880, d: 0.12, tipo: 'sine', v: 0.13, fim: 1174.66 }],
      sucesso: [
        { f: 698.46, d: 0.12, tipo: 'sine', v: 0.12 },
        { f: 1046.5, t: 0.1, d: 0.25, tipo: 'sine', v: 0.12 },
      ],
      erro: [{ f: 233.08, d: 0.35, tipo: 'triangle', v: 0.1, fim: 174.61 }],
    },
    gplus: {
      volume: 0.35,
      inicio: [
        { f: 440, t: 0, d: 0.4, tipo: 'triangle', v: 0.12 },
        { f: 554.37, t: 0.1, d: 0.4, tipo: 'triangle', v: 0.12 },
        { f: 659.25, t: 0.2, d: 0.7, tipo: 'triangle', v: 0.12 },
      ],
      clique: [{ f: 587.33, d: 0.05, tipo: 'triangle', v: 0.06, fim: 493.88 }],
      navegar: [{ f: 659.25, d: 0.1, tipo: 'triangle', v: 0.08 }],
      notificar: [
        { f: 739.99, d: 0.1, tipo: 'sine', v: 0.12 },
        { f: 1108.73, t: 0.1, d: 0.28, tipo: 'sine', v: 0.1 },
      ],
      sucesso: [
        { f: 659.25, d: 0.12, tipo: 'triangle', v: 0.12 },
        { f: 987.77, t: 0.1, d: 0.28, tipo: 'triangle', v: 0.12 },
      ],
      erro: [{ f: 207.65, d: 0.35, tipo: 'triangle', v: 0.1, fim: 155.56 }],
    },
    skype: {
      volume: 0.4,
      inicio: [
        { f: 392, t: 0, d: 0.5, tipo: 'sine', v: 0.14 },
        { f: 587.33, t: 0.18, d: 0.7, tipo: 'sine', v: 0.14 },
      ],
      clique: [{ f: 698.46, d: 0.05, tipo: 'sine', v: 0.06 }],
      navegar: [{ f: 587.33, d: 0.09, tipo: 'sine', v: 0.08, fim: 783.99 }],
      notificar: [
        { f: 587.33, d: 0.22, tipo: 'sine', v: 0.15 },
        { f: 880, t: 0.24, d: 0.22, tipo: 'sine', v: 0.15 },
        { f: 587.33, t: 0.5, d: 0.22, tipo: 'sine', v: 0.13 },
        { f: 880, t: 0.74, d: 0.3, tipo: 'sine', v: 0.13 },
      ],
      sucesso: [
        { f: 587.33, d: 0.12, tipo: 'sine', v: 0.12 },
        { f: 783.99, t: 0.1, d: 0.3, tipo: 'sine', v: 0.13 },
      ],
      erro: [{ f: 246.94, d: 0.4, tipo: 'triangle', v: 0.1, fim: 185 }],
    },
  };

  const Som = (() => {
    const CHAVE_SOM = 'mila-som';
    let ctx = null;
    let ligado = true;
    let inicioPendente = false;
    try { ligado = localStorage.getItem(CHAVE_SOM) !== '0'; } catch (_) { /* storage indisponível */ }

    function garantirCtx() {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!ctx) ctx = new AC();
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      return ctx;
    }

    function nota(destino, { f = 440, t = 0, d = 0.2, tipo = 'sine', v = 0.15, fim = null, ataque = 0.005 }) {
      const c = destino.context;
      const agora = c.currentTime;
      const osc = c.createOscillator();
      const ganho = c.createGain();
      osc.type = tipo;
      osc.frequency.setValueAtTime(Math.max(30, f), agora + t);
      if (fim) osc.frequency.exponentialRampToValueAtTime(Math.max(30, fim), agora + t + d);
      ganho.gain.setValueAtTime(0.0001, agora + t);
      ganho.gain.exponentialRampToValueAtTime(Math.max(0.001, v), agora + t + Math.min(ataque, d / 2));
      ganho.gain.exponentialRampToValueAtTime(0.0001, agora + t + d);
      osc.connect(ganho);
      ganho.connect(destino);
      osc.start(agora + t);
      osc.stop(agora + t + d + 0.05);
    }

    function tocar(evento) {
      if (!ligado) return;
      const c = ctx || garantirCtx();
      if (!c || c.state !== 'running') return;
      const perfil = SOM_PERFIS[estado.tema] || SOM_PERFIS.facebook;
      const seq = perfil[evento];
      if (!seq) return;
      const master = c.createGain();
      master.gain.value = perfil.volume ?? 0.4;
      master.connect(c.destination);
      seq.forEach((n) => nota(master, n));
    }

    function sincronizarBotao() {
      const botao = $('#botao-som');
      if (!botao) return;
      botao.textContent = ligado ? '🔊' : '🔇';
      botao.setAttribute('aria-pressed', String(ligado));
      botao.setAttribute('aria-label', ligado ? 'Desativar sons do tema' : 'Ativar sons do tema');
      botao.title = ligado ? 'Sons do tema: ligados' : 'Sons do tema: desligados';
    }

    function alternar() {
      ligado = !ligado;
      try { localStorage.setItem(CHAVE_SOM, ligado ? '1' : '0'); } catch (_) { /* storage indisponível */ }
      sincronizarBotao();
      if (ligado) { garantirCtx(); tocar('clique'); }
    }

    function ligar() {
      const botao = $('#botao-som');
      botao?.addEventListener('click', alternar);
      sincronizarBotao();

      // O navegador só permite áudio após o primeiro gesto: agenda o som
      // de inicialização do tema para o primeiro clique/toque na página.
      const liberarInicio = () => {
        document.removeEventListener('pointerdown', liberarInicio);
        document.removeEventListener('keydown', liberarInicio);
        garantirCtx();
        if (inicioPendente) { inicioPendente = false; tocar('inicio'); }
      };
      document.addEventListener('pointerdown', liberarInicio);
      document.addEventListener('keydown', liberarInicio);

      // Sons de clique em botões e abas (delegação, ignorando o hack de áudio)
      document.addEventListener('click', (evento) => {
        if (!(evento.target instanceof Element)) return;
        if (evento.target.closest('[data-hack-audio]')) return;
        const alvo = evento.target.closest('button, .aba, a[href^="/"], .visual-opcao, .divulgar-tab');
        if (!alvo) return;
        tocar(alvo.matches('.aba, a[href^="/"]') ? 'navegar' : 'clique');
      });
    }

    function avisarInicioTema() {
      // Chamado quando o tema muda depois do carregamento inicial.
      if (ctx && ctx.state === 'running') tocar('inicio');
      else inicioPendente = true;
    }

    return { ligar, tocar, alternar, avisarInicioTema, estaLigado: () => ligado };
  })();

  // ── Utilidades ─────────────────────────────────────────────────────
  const numero = (n) => Number(n || 0).toLocaleString('pt-BR');

  const audioHack = new Audio(URL_AUDIO_HACK);
  audioHack.preload = 'none';

  function tocarAudioHack() {
    if (!audioHack.paused) return;
    audioHack.currentTime = 0;
    audioHack.play()
      .then(() => { $('#hack-audio-status').textContent = ''; })
      .catch((erro) => {
        console.warn('[Mila] Não foi possível reproduzir o áudio do selo:', erro);
      });
  }

  function ligarAudioHack() {
    document.addEventListener('pointerover', (evento) => {
      if (!(evento.target instanceof Element)) return;
      const selo = evento.target.closest('[data-hack-audio]');
      if (!selo || selo.contains(evento.relatedTarget)) return;
      tocarAudioHack();
    });
    document.addEventListener('click', (evento) => {
      if (evento.target instanceof Element && evento.target.closest('[data-hack-audio]')) {
        tocarAudioHack();
      }
    });
    audioHack.addEventListener('error', () => {
      console.warn('[Mila] Não foi possível carregar o áudio externo do Myinstants.');
    });
  }

  function criarSeloHack() {
    const selo = document.createElement('button');
    selo.type = 'button';
    selo.className = 'hack-classificacao';
    selo.dataset.hackAudio = '';
    selo.textContent = '??';
    selo.setAttribute('aria-label', '??');
    return selo;
  }

  async function buscarJson(url) {
    const resposta = await fetch(url, { headers: { Accept: 'application/json' } });
    const dados = await resposta.json();
    if (!resposta.ok) {
      const erro = new Error(dados.erro || `HTTP ${resposta.status}`);
      erro.payload = dados;
      throw erro;
    }
    return dados;
  }

  function escapar(texto) {
    return String(texto ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function temaValido(id) {
    return Object.prototype.hasOwnProperty.call(TEMAS, id);
  }

  function paginaDaRota() {
    const rota = window.location.pathname.replace(/\/+$/, '') || '/';
    if (rota === '/comandos') return 'comandos';
    return Object.entries(PAGINAS).find(([, caminho]) => caminho === rota)?.[0] || 'comandos';
  }

  function atualizarTituloPagina() {
    const pagina = paginaDaRota();
    const tituloPagina = $(`#pagina-${pagina} h1`)?.textContent?.trim();
    document.title = tituloPagina
      ? `${tituloPagina} | ${TEMAS[estado.tema].marca}`
      : TEMAS[estado.tema].titulo;
  }

  // ── Visuais (temas) ────────────────────────────────────────────────
  function aplicarTemaCore(id) {
    const tema = temaValido(id) ? id : 'facebook';
    if (!temaValido(id)) {
      console.warn(`[Mila] Skin "${id}" não existe em TEMAS — usando fallback "facebook"`);
    }
    estado.tema = tema;
    document.documentElement.setAttribute('data-theme', tema);
    const identidade = TEMAS[tema];
    const padrao = TEMAS.facebook; // fallback base para rótulos
    $('#marca-nome')?.replaceChildren(document.createTextNode(identidade.marca));
    $('#marca-sub')?.replaceChildren(document.createTextNode(identidade.subtitulo));
    $('#titulo-ranking')?.replaceChildren(document.createTextNode(identidade.tituloRanking));
    $('#titulo-loja')?.replaceChildren(document.createTextNode(identidade.tituloLoja));
    $('#titulo-perfil')?.replaceChildren(document.createTextNode(identidade.tituloPerfil));
    $('#theme-color')?.setAttribute('content', identidade.corNavegador);
    atualizarTituloPagina();
    $$('.aba').forEach((aba) => {
      const pagina = aba.dataset.pagina;
      const rotulo = identidade.abas?.[pagina] ?? padrao.abas?.[pagina] ?? aba.textContent.trim();
      aba.replaceChildren(document.createTextNode(rotulo));
    });
    const rodape = $('#rodape-contexto');
    if (rodape) rodape.textContent = identidade.rodape;
    if (estado.temaAnterior && estado.temaAnterior !== tema) Som.avisarInicioTema();
    estado.temaAnterior = tema;
  }

  function trocarTema(novoId, comTransicao = true) {
    if (!temaValido(novoId)) return;
    if (novoId === estado.tema) { fecharPopup(true); return; }
    if (estado.trocando) return;
    const de = estado.tema;
    const para = novoId;
    const movimentoReduzido = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!comTransicao || movimentoReduzido) { aplicarTemaCore(para); fecharPopup(true); return; }

    estado.trocando = true;
    document.body.classList.add(`saindo-${de}`);
    setTimeout(() => {
      document.body.classList.remove(`saindo-${de}`);
      aplicarTemaCore(para);
      document.body.classList.add(`entrando-${para}`);
      setTimeout(() => {
        document.body.classList.remove(`entrando-${para}`);
        estado.trocando = false;
      }, 540);
    }, 260);
    fecharPopup(true);
  }

  function temaAleatorio() {
    const candidatos = ORDEM_TEMAS.filter((t) => t !== estado.tema);
    const escolha = candidatos[Math.floor(Math.random() * candidatos.length)];
    trocarTema(escolha, true);
  }

  // ── Popup de troca de visual ───────────────────────────────────────
  function montarPopup() {
    const grade = $('#popup-grade');
    if (!grade) return;
    grade.innerHTML = ORDEM_TEMAS.map((id) => {
      const t = TEMAS[id];
      const amostras = t.cores.map((cor) => `<i style="background:${cor}"></i>`).join('');
      return `
        <button class="visual-opcao" data-visual="${id}" aria-pressed="false">
          <span class="visual-emoji">${t.emoji}</span>
          <strong>${escapar(t.nome)}</strong>
          <small>${escapar(t.desc)}</small>
          <span class="visual-amostra">${amostras}</span>
        </button>`;
    }).join('');

    grade.addEventListener('click', (e) => {
      const btn = e.target.closest('.visual-opcao');
      if (!btn) return;
      trocarTema(btn.dataset.visual, true);
    });
  }

  function abrirPopup() {
    const popup = $('#popup-visual');
    if (!popup) return;
    estado.focoAnterior = document.activeElement;
    estado.popupAberto = true;
    popup.setAttribute('aria-hidden', 'false');
    document.body.classList.add('popup-visuais-aberto');
    popup.classList.remove('oculto');
    requestAnimationFrame(() => popup.classList.add('aberto'));
    const grade = $('#popup-grade');
    grade?.querySelectorAll('.visual-opcao').forEach((el) => {
      const ativo = el.dataset.visual === estado.tema;
      el.classList.toggle('ativo', ativo);
      el.setAttribute('aria-pressed', String(ativo));
    });
    (grade?.querySelector('.visual-opcao.ativo') || grade?.querySelector('.visual-opcao'))?.focus();
    document.addEventListener('keydown', controlarFocoPopup);
  }

  function fecharPopup(restaurarFoco = false) {
    const popup = $('#popup-visual');
    if (!popup || popup.classList.contains('oculto')) return;
    popup.classList.remove('aberto');
    popup.setAttribute('aria-hidden', 'true');
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      popup.classList.add('oculto');
    } else {
      setTimeout(() => {
        if (!popup.classList.contains('aberto')) popup.classList.add('oculto');
      }, 260);
    }
    estado.popupAberto = false;
    document.body.classList.remove('popup-visuais-aberto');
    document.removeEventListener('keydown', controlarFocoPopup);
    if (restaurarFoco && estado.focoAnterior?.isConnected) estado.focoAnterior.focus();
  }

  function controlarFocoPopup(evento) {
    if (evento.key === 'Escape') {
      fecharPopup(true);
      return;
    }
    if (evento.key !== 'Tab') return;
    const popup = $('#popup-visual');
    const alvos = Array.from(popup.querySelectorAll('button:not(:disabled), [href], [tabindex]:not([tabindex="-1"])'))
      .filter((alvo) => !alvo.closest('.popup-fundo'));
    if (!alvos.length) return;
    const primeiro = alvos[0];
    const ultimo = alvos[alvos.length - 1];
    if (!popup.contains(document.activeElement)) {
      evento.preventDefault();
      (evento.shiftKey ? ultimo : primeiro).focus();
    } else if (evento.shiftKey && document.activeElement === primeiro) {
      evento.preventDefault();
      ultimo.focus();
    } else if (!evento.shiftKey && document.activeElement === ultimo) {
      evento.preventDefault();
      primeiro.focus();
    }
  }

  function ligarPopup() {
    montarPopup();
    $('#popup-fundo')?.addEventListener('click', () => fecharPopup(true));
    $('#popup-fechar')?.addEventListener('click', () => fecharPopup(true));
    $('#popup-aleatorio')?.addEventListener('click', temaAleatorio);
    $('#botao-secreto')?.addEventListener('click', abrirPopup);
  }

  // ── Navegação ──────────────────────────────────────────────────────
  function abrirPagina(nome, registrarHistorico = true) {
    if (!Object.hasOwn(PAGINAS, nome)) return;
    $$('.aba').forEach((aba) => {
      const ativa = aba.dataset.pagina === nome;
      aba.classList.toggle('ativa', ativa);
      if (ativa) aba.setAttribute('aria-current', 'page');
      else aba.removeAttribute('aria-current');
    });
    $$('.pagina').forEach((pagina) => pagina.classList.toggle('ativa', pagina.id === `pagina-${nome}`));
    if (registrarHistorico && window.location.pathname !== PAGINAS[nome]) {
      window.history.pushState({ pagina: nome }, '', PAGINAS[nome]);
    }
    atualizarTituloPagina();
    if (nome === 'ranking') carregarRanking();
    if (nome === 'loja') carregarLoja();
    if (nome === 'comandos') carregarComandos();
    if (nome === 'pokemon') abrirPainelPokemon(estado.pokemonPainel);
    if (nome === 'divulgar') ligarDivulgar();
  }

  function ligarNavegacao() {
    $$('.aba').forEach((aba) => {
      aba.addEventListener('click', (evento) => {
        evento.preventDefault();
        abrirPagina(aba.dataset.pagina);
      });
    });
    $$('[data-ir]').forEach((botao) => {
      botao.addEventListener('click', (evento) => {
        evento.preventDefault();
        abrirPagina(botao.dataset.ir);
      });
    });
    window.addEventListener('popstate', () => abrirPagina(paginaDaRota(), false));
    const abas = $$('.aba');
    $('.abas')?.addEventListener('keydown', (evento) => {
      const atual = abas.indexOf(document.activeElement);
      if (atual < 0) return;
      let proximo = atual;
      if (evento.key === 'ArrowRight' || evento.key === 'ArrowDown') proximo = (atual + 1) % abas.length;
      else if (evento.key === 'ArrowLeft' || evento.key === 'ArrowUp') proximo = (atual - 1 + abas.length) % abas.length;
      else if (evento.key === 'Home') proximo = 0;
      else if (evento.key === 'End') proximo = abas.length - 1;
      else return;
      evento.preventDefault();
      abas[proximo].focus();
      abrirPagina(abas[proximo].dataset.pagina);
    });
  }

  // ── Manual pesquisável ─────────────────────────────────────────────
  let catalogoComandos = [];
  let categoriasComandos = {};

  function renderizarComandos() {
    const grade = $('#lista-comandos');
    if (!grade) return;
    const termo = ($('#busca-comandos')?.value || '').trim().toLocaleLowerCase('pt-BR');
    const categoriaEscolhida = $('#filtro-categoria')?.value || '';
    const filtrados = catalogoComandos.filter((comando) => {
      const categoria = categoriasComandos[comando.categoria];
      const texto = [comando.nome, comando.descricao, comando.uso, comando.exemplo, categoria?.nome]
        .join(' ')
        .toLocaleLowerCase('pt-BR');
      return (!categoriaEscolhida || comando.categoria === categoriaEscolhida) && (!termo || texto.includes(termo));
    });

    grade.innerHTML = filtrados.length
      ? filtrados.map((comando) => {
        const categoria = categoriasComandos[comando.categoria];
        return `
          <article class="comando-card">
            <header><span>${escapar(comando.emoji || '✦')}</span><div><h2>$${escapar(comando.nome)}</h2><small>${escapar(categoria?.nome || 'Mila')}</small></div></header>
            <p>${escapar(comando.descricao)}</p>
            <div class="comando-detalhes"><strong>Como usar</strong><code>${escapar(comando.uso)}</code></div>
            <div class="comando-detalhes"><strong>Exemplo</strong><span>${escapar(comando.exemplo)}</span></div>
          </article>`;
      }).join('')
      : '<p class="ajuda vazio-comandos">Nenhum comando corresponde à busca. Tente outro termo ou categoria.</p>';
    $('#contagem-comandos').textContent = `${filtrados.length} de ${catalogoComandos.length} comandos`;
  }

  async function carregarComandos() {
    try {
      if (!catalogoComandos.length) {
        const dados = await buscarJson('/api/comandos');
        catalogoComandos = dados.comandos;
        categoriasComandos = dados.categorias;
        const aviso = $('#aviso-comandos');
        if (aviso && dados.avisos?.length) {
          aviso.textContent = `Alguns comandos não puderam ser listados (${dados.avisos.length}). Consulte /codex no Discord; a lista desta página pode estar incompleta.`;
          aviso.hidden = false;
        }
        const filtro = $('#filtro-categoria');
        filtro.innerHTML = '<option value="">Todas as categorias</option>' +
          Object.entries(categoriasComandos).map(([id, categoria]) =>
            `<option value="${escapar(id)}">${escapar(categoria.nome)}</option>`
          ).join('');
      }
      renderizarComandos();
    } catch {
      $('#lista-comandos').innerHTML = '<p class="erro">Não consegui abrir o manual. Verifique se a Mila está conectada e tente novamente.</p>';
      $('#contagem-comandos').textContent = '';
    }
  }

  function ligarManual() {
    $('#busca-comandos')?.addEventListener('input', renderizarComandos);
    $('#filtro-categoria')?.addEventListener('change', renderizarComandos);
  }

  // ── Status ─────────────────────────────────────────────────────────
  async function carregarStatus() {
    const led = $('#status-led');
    const texto = $('#status-texto');
    try {
      const dados = await buscarJson('/api/status');
      const online = Boolean(dados.online);
      led.classList.toggle('online', online);
      led.classList.toggle('offline', !online);
      texto.textContent = online ? `online · ${dados.guilds} servidor(es)` : 'offline';
      document.body.classList.toggle('bot-indisponivel', !online);
      $('#tela-indisponivel').hidden = online;
    } catch {
      led.classList.add('offline');
      texto.textContent = 'Mila offline';
      document.body.classList.add('bot-indisponivel');
      $('#tela-indisponivel').hidden = false;
    }
  }

  function ligarReconexao() {
    $('#tentar-reconectar')?.addEventListener('click', carregarStatus);
  }

  // ── Ranking ────────────────────────────────────────────────────────
  async function carregarRanking() {
    const lista = $('#lista-ranking');
    lista.innerHTML = '<li class="carregando">Carregando ranking...</li>';
    try {
      const dados = await buscarJson(`/api/ranking?categoria=${estado.ranking}&limite=10`);
      if (!dados.entradas?.length) {
        lista.innerHTML = '<li>Ninguém pontuou ainda. Seja o primeiro!</li>';
        return;
      }
      const maior = Math.max(1, ...dados.entradas.map((e) => e.valor));
      lista.innerHTML = dados.entradas
        .map((e) => {
          const nome = e.usuario?.globalName || e.usuario?.username || `Usuário ${String(e.id).slice(-4)}`;
          const avatar = e.usuario?.avatar || './assets/mila-icone.png';
          const medalha = ['🥇', '🥈', '🥉'][e.posicao - 1] || `#${e.posicao}`;
          const valor = dados.categoria === 'xp'
            ? `Nv ${e.level} · ${numero(e.xp)} XP`
            : `${e.ehCriador ? (e.valorFormatado || VALOR_CRIADOR) : numero(e.acucares)} 🍬`;
          const largura = e.ehCriador ? 100 : Math.max(3, Math.round((e.valor / maior) * 100));
          const classificacao = e.ehCriador
            ? ' <button type="button" class="hack-classificacao" data-hack-audio aria-label="??">??</button>'
            : '';
          return `
            <li>
              <span class="pos">${medalha}</span>
              <img class="avatar" src="${escapar(avatar)}" alt="" loading="lazy">
              <span class="nome">${escapar(nome)}${classificacao}</span>
              <span class="barra"><i style="width:${largura}%"></i></span>
              <span class="valor${e.ehCriador && dados.categoria !== 'xp' ? ' valor-infinito' : ''}">${valor}</span>
            </li>`;
        })
        .join('');
      $('#ranking-info').textContent = `top ${dados.entradas.length} · ${dados.categoria === 'xp' ? 'nível' : 'açúcares'}`;
    } catch {
      lista.innerHTML = '<li class="erro">Não consegui carregar o ranking agora.</li>';
    }
  }

  function ligarRanking() {
    $$('[data-ranking]').forEach((botao) => {
      botao.addEventListener('click', () => {
        estado.ranking = botao.dataset.ranking;
        $$('[data-ranking]').forEach((b) => b.classList.toggle('ativo', b === botao));
        carregarRanking();
      });
    });
  }

  // ── Loja ───────────────────────────────────────────────────────────
  async function carregarLoja() {
    const alvo = $('#lista-loja');
    alvo.innerHTML = '<p class="carregando">Abrindo as prateleiras...</p>';
    try {
      const dados = await buscarJson('/api/loja');
      alvo.innerHTML = dados.categorias
        .map((cat) => {
          const itens = cat.itens
            .map(
              (i) => `
                <div class="item">
                  <span class="item-emoji">${escapar(i.emoji || '🍬')}</span>
                  <span class="item-info">
                    <strong>${escapar(i.nome)}</strong>
                    <small>${escapar(i.descricao)}</small>
                  </span>
                  <span class="item-preco">${numero(i.preco)} 🍬</span>
                </div>`
            )
            .join('');
          return `
            <section class="categoria">
              <h3>${escapar(cat.emoji)} ${escapar(cat.nome)}</h3>
              ${itens}
            </section>`;
        })
        .join('');
    } catch {
      alvo.innerHTML = '<p class="erro">A loja está fechada por enquanto.</p>';
    }
  }

  // ── Carteira ───────────────────────────────────────────────────────
  function mostrarErro(mensagem) {
    const erro = $('#perfil-erro');
    erro.textContent = mensagem;
    erro.classList.remove('oculto');
    $('#perfil-resultado').classList.add('oculto');
  }

  function renderizarPerfil(payload) {
    const { usuario, dados, conquistas, extrato } = payload;
    $('#perfil-erro').classList.add('oculto');
    $('#perfil-resultado').classList.remove('oculto');

    $('#perfil-avatar').src = usuario.avatar || './assets/mila-icone.png';
    $('#perfil-avatar').alt = usuario.globalName || usuario.username || 'Avatar do usuário';
    $('#perfil-nome').textContent = usuario.globalName || usuario.username || 'Usuário';
    const titulo = $('#perfil-titulo');
    titulo.replaceChildren();
    if (dados.ehCriador) titulo.append(criarSeloHack());
    else titulo.textContent = dados.titulo;
    const saldo = $('#perfil-saldo');
    saldo.textContent = dados.ehCriador ? `${VALOR_CRIADOR} 🍬` : `${numero(dados.acucares)} 🍬`;
    saldo.classList.toggle('saldo-infinito', Boolean(dados.ehCriador));

    $('#perfil-nivel').textContent = dados.level;
    $('#perfil-xp').textContent = numero(dados.xp);
    $('#perfil-streak').textContent = `${dados.streak} dia(s)`;
    $('#perfil-posicao').textContent = `#${dados.posicaoDinheiro}`;
    $('#perfil-diarios').textContent = dados.diarios;
    $('#perfil-trabalhos').textContent = dados.trabalhos;

    $('#perfil-conquistas').innerHTML = conquistas
      .map(
        (c) => `
          <span class="conquista ${c.desbloqueada ? '' : 'bloqueada'}" title="${escapar(c.descricao)}">
            ${escapar(c.emoji)} ${escapar(c.nome)}
          </span>`
      )
      .join('');

    $('#perfil-extrato').innerHTML = extrato.length
      ? extrato
          .map((t) => {
            const positivo = Number(t.valor) >= 0;
            const sinal = positivo ? '+' : '';
            return `
              <li>
                <span>${escapar(t.detalhe || t.tipo)}</span>
                <span class="${positivo ? 'entrada' : 'saida'}">${sinal}${numero(t.valor)} 🍬</span>
              </li>`;
          })
          .join('')
      : '<li><span>Nenhuma movimentação ainda.</span></li>';
  }

  async function consultarPerfil(evento) {
    evento.preventDefault();
    const username = ($('#campo-username').value || '').trim().replace(/^@/, '');
    if (!/^[a-z0-9._]{2,32}$/i.test(username)) {
      mostrarErro('Digite um username global válido do Discord, sem espaços.');
      return;
    }
    const botao = $('#form-perfil button[type="submit"]');
    const textoOriginal = botao.textContent;
    botao.disabled = true;
    botao.textContent = 'Consultando…';
    $('#perfil-erro').classList.add('oculto');
    $('#perfil-resultado').classList.add('oculto');
    try {
      const dados = await buscarJson(`/api/perfil?username=${encodeURIComponent(username)}`);
      estado.perfilAtual = username;
      renderizarPerfil(dados);
    } catch (erro) {
      mostrarErro(erro.message || 'Não consegui consultar esse perfil agora.');
    } finally {
      botao.disabled = false;
      botao.textContent = textoOriginal;
    }
  }

  function ligarCarteira() {
    $('#form-perfil').addEventListener('submit', consultarPerfil);
  }

  // ── Mila Pokémon ──────────────────────────────────────────────────
  const numeroPokemon = (valor) => Number(valor || 0).toLocaleString('pt-BR');
  const spritePokemon = (id, shiny = false) => {
    const numeroId = Number(id);
    if (!Number.isInteger(numeroId) || numeroId < 1 || numeroId > 1025) return './assets/mila-icone.png';
    const caminho = shiny
      ? `shiny/${numeroId}.png`
      : `other/official-artwork/${numeroId}.png`;
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${caminho}`;
  };

  async function carregarServidoresPokemon() {
    if (estado.pokemonServidores) return estado.pokemonServidores;
    const dados = await buscarJson('/api/pokemon/servidores');
    estado.pokemonServidores = dados.servidores || [];
    const opcoes = estado.pokemonServidores
      .map((servidor) => `<option value="${escapar(servidor.id)}">${escapar(servidor.nome)}</option>`)
      .join('');
    const ranking = $('#pokemon-servidor-ranking');
    ranking.innerHTML = opcoes || '<option value="">Nenhum servidor disponível</option>';
    ranking.disabled = !estado.pokemonServidores.length;
    const perfil = $('#pokemon-servidor-perfil');
    perfil.innerHTML = '<option value="">Todos os servidores · global</option>' +
      (opcoes || '');
    perfil.disabled = !estado.pokemonServidores.length;
    return estado.pokemonServidores;
  }

  function abrirPainelPokemon(nome) {
    if (!$$('[data-pokemon-panel]').some((painel) => painel.dataset.pokemonPanel === nome)) return;
    estado.pokemonPainel = nome;
    $$('[data-pokemon-view]').forEach((botao) => {
      const ativo = botao.dataset.pokemonView === nome;
      botao.classList.toggle('ativo', ativo);
      botao.setAttribute('aria-selected', String(ativo));
      botao.tabIndex = ativo ? 0 : -1;
    });
    $$('[data-pokemon-panel]').forEach((painel) => {
      const ativo = painel.dataset.pokemonPanel === nome;
      painel.classList.toggle('ativo', ativo);
      painel.hidden = !ativo;
    });
    carregarServidoresPokemon().catch((erro) => {
      if (nome === 'ranking') $('#pokemon-ranking-info').textContent = erro.message;
    });
    if (nome === 'ranking') carregarRankingPokemon();
    if (nome === 'loja') carregarLojaPokemon();
  }

  function ligarAbasPokemon() {
    $$('[data-pokemon-view]').forEach((botao, indice, botoes) => {
      botao.addEventListener('click', () => abrirPainelPokemon(botao.dataset.pokemonView));
      botao.addEventListener('keydown', (evento) => {
        let proximo = indice;
        if (evento.key === 'ArrowRight' || evento.key === 'ArrowDown') proximo = (indice + 1) % botoes.length;
        else if (evento.key === 'ArrowLeft' || evento.key === 'ArrowUp') proximo = (indice - 1 + botoes.length) % botoes.length;
        else if (evento.key === 'Home') proximo = 0;
        else if (evento.key === 'End') proximo = botoes.length - 1;
        else return;
        evento.preventDefault();
        botoes[proximo].focus();
        abrirPainelPokemon(botoes[proximo].dataset.pokemonView);
      });
    });
  }

  async function carregarRankingPokemon() {
    const lista = $('#pokemon-ranking-lista');
    if (!lista) return;
    lista.innerHTML = '<li class="carregando">Carregando ranking Pokémon...</li>';
    const parametros = new URLSearchParams({ escopo: estado.pokemonRanking });
    const servidor = $('#pokemon-servidor-ranking').value;
    if (estado.pokemonRanking === 'servidor') {
      if (!servidor) {
        lista.innerHTML = '<li>Escolha um servidor para ver o ranking local.</li>';
        return;
      }
      parametros.set('servidor', servidor);
    }
    try {
      const dados = await buscarJson(`/api/pokemon/ranking?${parametros}`);
      const entradas = dados.entradas || [];
      $('#pokemon-ranking-info').textContent = dados.escopo === 'global'
        ? 'Coleção completa de treinadores em todos os servidores da Mila.'
        : `Capturas registradas em ${dados.servidor?.nome || 'este servidor'}.`;
      if (!entradas.length) {
        lista.innerHTML = '<li>Ainda não há capturas neste ranking. Seja o primeiro treinador!</li>';
        return;
      }
      const maior = Math.max(1, ...entradas.map((entrada) => entrada.total));
      lista.innerHTML = entradas.map((entrada) => {
        const nome = entrada.usuario?.globalName || entrada.usuario?.username || `Treinador ${String(entrada.user_id).slice(-4)}`;
        const avatar = entrada.usuario?.avatar || './assets/mila-icone.png';
        const medalha = ['🥇', '🥈', '🥉'][entrada.posicao - 1] || `#${entrada.posicao}`;
        const largura = Math.max(3, Math.round((entrada.total / maior) * 100));
        return `
          <li>
            <span class="pos">${medalha}</span>
            <img class="avatar" src="${escapar(avatar)}" alt="" loading="lazy">
            <span class="nome">${escapar(nome)}</span>
            <span class="barra"><i style="width:${largura}%"></i></span>
            <span class="valor">${numeroPokemon(entrada.total)} · ${numeroPokemon(entrada.species)} espécies</span>
          </li>`;
      }).join('');
    } catch (erro) {
      lista.innerHTML = `<li class="erro">${escapar(erro.message || 'Não consegui carregar o ranking Pokémon.')}</li>`;
    }
  }

  async function carregarLojaPokemon() {
    const grade = $('#pokemon-loja-lista');
    grade.innerHTML = '<p class="carregando">Abrindo a loja Pokémon...</p>';
    try {
      const dados = await buscarJson('/api/pokemon/loja');
      grade.innerHTML = dados.categorias.map((categoria) => `
        <section class="categoria">
          <h3>${escapar(categoria.emoji)} ${escapar(categoria.nome)}</h3>
          <p class="pokemon-categoria-descricao">${escapar(categoria.descricao)}</p>
          ${categoria.itens.map((item) => `
            <article class="item">
              <span class="item-emoji">${escapar(item.emoji || '🎒')}</span>
              <span class="item-info">
                <strong>${escapar(item.nome)}</strong>
                <small>${escapar(item.descricao)}</small>
              </span>
              <span class="item-preco">${numeroPokemon(item.preco)} 🍬</span>
            </article>`).join('')}
        </section>`).join('');
    } catch (erro) {
      grade.innerHTML = `<p class="erro">${escapar(erro.message || 'A loja Pokémon está indisponível.')}</p>`;
    }
  }

  async function consultarPokedex(evento) {
    evento.preventDefault();
    const campo = $('#campo-pokedex');
    const consulta = campo.value.trim();
    const resultado = $('#pokedex-resultado');
    const erro = $('#pokedex-erro');
    erro.classList.add('oculto');
    resultado.innerHTML = '<p class="carregando">Consultando a Pokédex...</p>';
    try {
      const dados = await buscarJson(`/api/pokemon/info?pokemon=${encodeURIComponent(consulta)}`);
      const especie = dados.pokemon;
      const imagem = especie.animatedUrl || especie.imageUrl || spritePokemon(especie.id);
      resultado.innerHTML = `
        <article class="pokemon-dex-card">
          <div class="pokemon-dex-imagem"><img src="${escapar(imagem)}" alt="${escapar(especie.namePt)}" loading="lazy"></div>
          <div class="pokemon-dex-dados">
            <p class="selo">POKÉDEX #${String(especie.id).padStart(4, '0')}</p>
            <h2>${escapar(especie.namePt)} <small>${escapar(especie.name)}</small></h2>
            <p>Taxa base de captura: <strong>${numeroPokemon(especie.captureRate)}</strong></p>
            <div class="pokemon-tipos">${(especie.types || []).map((tipo) => `<span>${escapar(tipo)}</span>`).join('') || '<span>Tipo indisponível</span>'}</div>
          </div>
        </article>`;
    } catch (falha) {
      resultado.replaceChildren();
      erro.textContent = falha.message || 'Não consegui consultar a Pokédex.';
      erro.classList.remove('oculto');
    }
  }

  function formatarDataPokemon(valor) {
    const data = Number(valor);
    return Number.isFinite(data) && data > 0
      ? new Date(data).toLocaleDateString('pt-BR')
      : '—';
  }

  function renderizarPerfilPokemon(dados) {
    const { usuario, perfil, colecao, colecaoTotal, inventario, preferencias, missoes, insignias = [] } = dados;
    const resultado = $('#pokemon-perfil-resultado');
    const ultima = perfil.latestGlobal;
    const favoritos = perfil.favorites.length
      ? perfil.favorites.map((item) => `<li>#${String(item.pokemon_id).padStart(4, '0')} · ${escapar(item.name_pt)}</li>`).join('')
      : '<li>Nenhum favorito neste servidor.</li>';
    const itens = inventario.length
      ? inventario.map((item) => `<li><span>${escapar(item.emoji)} ${escapar(item.nome)}</span><strong>×${numeroPokemon(item.quantidade)}</strong></li>`).join('')
      : '<li>A mochila está vazia.</li>';
    const capturas = colecao.length
      ? colecao.map((item) => `
        <article class="pokemon-colecao-item">
          <img src="${spritePokemon(item.pokemon_id, Boolean(item.shiny))}" alt="" loading="lazy">
          <div><strong>${item.shiny ? '✨ ' : ''}${escapar(item.name_pt)}</strong><small>#${String(item.pokemon_id).padStart(4, '0')} · Nv. ${numeroPokemon(item.level)} · ${formatarDataPokemon(item.caught_at)}</small></div>
        </article>`).join('')
      : '<p class="ajuda">Ainda não há capturas na coleção.</p>';
    const missoesHtml = missoes.map((missao) => {
      const percentual = Math.min(100, Math.round((missao.progresso / missao.meta) * 100));
      const estadoMissao = missao.resgatada ? 'Recompensa resgatada' : missao.concluida ? 'Concluída · resgate no Discord' : `${numeroPokemon(missao.progresso)} / ${numeroPokemon(missao.meta)}`;
      return `
        <article class="pokemon-missao">
          <div class="pokemon-missao-topo"><strong>${escapar(missao.nome)}</strong><span>${escapar(estadoMissao)}</span></div>
          <p>${escapar(missao.descricao)}</p>
          <div class="pokemon-progresso"><i style="width:${percentual}%"></i></div>
          <small>Recompensa: ${escapar(missao.recompensaItem?.emoji || '🎁')} ${escapar(missao.recompensaItem?.nome || missao.recompensa)}</small>
        </article>`;
    }).join('');
    const insigniasHtml = insignias.length
      ? insignias.map((insignia) => `
        <article class="pokemon-insignia ${insignia.obtida ? 'obtida' : 'bloqueada'}">
          <strong>${insignia.obtida ? '🏅' : '🔒'} ${escapar(insignia.nome)}</strong>
          <span>${insignia.obtida ? `Conquistada${insignia.obtidaEm ? ` · ${formatarDataPokemon(insignia.obtidaEm)}` : ''}` : `Ginásio de ${escapar(insignia.lider)}`}</span>
          <small>Desafio: ${escapar(insignia.pokemonPermitidosNomes || 'Consulte /pokemon ginasio')}</small>
        </article>`).join('')
      : '<p class="ajuda">Nenhuma insígnia cadastrada.</p>';
    const preferenciasAviso = preferencias.pingEnabled && preferencias.favoriteAlerts
      ? 'Menções de favoritos permitidas'
      : preferencias.favoriteAlerts
        ? 'Alertas de favoritos ativos; menções desativadas'
        : 'Alertas de favoritos desativados';
    resultado.innerHTML = `
      <article class="pokemon-perfil-card">
        <header class="pokemon-perfil-cabecalho">
          <img src="${escapar(usuario.avatar || './assets/mila-icone.png')}" alt="" width="68" height="68">
          <div><h2>${escapar(usuario.globalName || usuario.username)}</h2><p>@${escapar(usuario.username)}</p></div>
          ${perfil.arceusExclusivo ? '<span class="pokemon-arceus">🌟 Arceus</span>' : ''}
        </header>
        <nav class="pokemon-perfil-atalhos" aria-label="Seções do perfil">
          <a href="#pokemon-perfil-status">📊 Status</a>
          <a href="#pokemon-perfil-mochila">🎒 Mochila</a>
          <a href="#pokemon-perfil-favoritos">⭐ Favoritos</a>
          <a href="#pokemon-perfil-missoes">🧭 Missões</a>
          <a href="#pokemon-perfil-insignias">🏅 Insígnias</a>
          <a href="#pokemon-perfil-colecao">📚 Coleção</a>
        </nav>
        <div class="pokemon-estatisticas" id="pokemon-perfil-status">
          <div><small>Capturas globais</small><strong>${numeroPokemon(perfil.global.total)}</strong></div>
          <div><small>Espécies</small><strong>${numeroPokemon(perfil.global.species)}</strong></div>
          <div><small>Brilhantes</small><strong>${numeroPokemon(perfil.global.shinies)}</strong></div>
          <div><small>Ranking global</small><strong>${perfil.globalPosition ? `#${numeroPokemon(perfil.globalPosition)}` : '—'}</strong></div>
          <div><small>Ranking ${dados.servidor ? 'do servidor' : 'local'}</small><strong>${perfil.guildPosition ? `#${numeroPokemon(perfil.guildPosition)}` : '—'}</strong></div>
        </div>
        <p class="ajuda">${dados.servidor ? `Dados locais de ${escapar(dados.servidor.nome)}.` : 'Selecione um servidor acima para consultar estatísticas e favoritos locais.'}</p>
        ${perfil.arceusExclusivo ? '<p class="pokemon-nota">Arceus é um presente exclusivo global do perfil do Criador, capturado com uma Master Ball.</p>' : ''}
        <div class="pokemon-perfil-colunas">
          <section><h3>🕰️ Captura mais recente</h3><p>${ultima ? `${ultima.shiny ? '✨ ' : ''}${escapar(ultima.name_pt)} · #${String(ultima.pokemon_id).padStart(4, '0')} · ${formatarDataPokemon(ultima.caught_at)}` : 'Nenhuma captura registrada.'}</p><p class="ajuda">${perfil.incenseUntil > Date.now() ? `Incenso ativo até ${formatarDataPokemon(perfil.incenseUntil)}` : 'Incenso inativo'}</p></section>
          <section id="pokemon-perfil-mochila"><h3>🎒 Mochila</h3><ul class="pokemon-lista">${itens}</ul><p class="ajuda">Pokébola: ${escapar(perfil.equippedBall?.nome || 'Pokébola comum')} · Cosmético: ${escapar(perfil.equippedCosmetic?.nome || 'nenhum')}</p></section>
          <section id="pokemon-perfil-favoritos"><h3>⭐ Favoritos ${dados.servidor ? 'deste servidor' : ''}</h3><ul class="pokemon-lista">${favoritos}</ul><p class="ajuda">${escapar(preferenciasAviso)}</p></section>
          <section id="pokemon-perfil-missoes"><h3>🧭 Missões</h3><div class="pokemon-missoes">${missoesHtml || '<p class="ajuda">Nenhuma missão disponível.</p>'}</div></section>
        </div>
        <section class="pokemon-colecao" id="pokemon-perfil-insignias">
          <div class="pokemon-colecao-titulo"><h3>🏅 Insígnias</h3><span>${numeroPokemon(insignias.filter((item) => item.obtida).length)} / ${numeroPokemon(insignias.length)} conquistadas</span></div>
          <div class="pokemon-insignias-grade">${insigniasHtml}</div>
        </section>
        <section class="pokemon-colecao" id="pokemon-perfil-colecao">
          <div class="pokemon-colecao-titulo"><h3>📚 Coleção recente</h3><span>${numeroPokemon(colecaoTotal)} capturas · ${numeroPokemon(dados.especies)} espécies</span></div>
          <div class="pokemon-colecao-grade">${capturas}</div>
        </section>
      </article>`;
  }

  async function consultarPerfilPokemon({ username = null } = {}) {
    const erro = $('#pokemon-perfil-erro');
    const resultado = $('#pokemon-perfil-resultado');
    erro.classList.add('oculto');
    resultado.innerHTML = '<p class="carregando">Consultando o treinador...</p>';
    if (username !== null) {
      estado.pokemonUsername = username;
    }
    const parametros = new URLSearchParams();
    parametros.set('username', estado.pokemonUsername);
    const servidor = $('#pokemon-servidor-perfil').value;
    if (servidor) parametros.set('servidor', servidor);
    try {
      const dados = await buscarJson(`/api/pokemon/perfil?${parametros}`);
      renderizarPerfilPokemon(dados);
    } catch (falha) {
      resultado.replaceChildren();
      erro.textContent = falha.message || 'Não consegui consultar esse treinador.';
      erro.classList.remove('oculto');
    }
  }

  function ligarPokemon() {
    ligarAbasPokemon();
    $('#form-pokedex').addEventListener('submit', consultarPokedex);
    $('#form-pokemon-perfil').addEventListener('submit', (evento) => {
      evento.preventDefault();
      const username = $('#campo-pokemon-username').value.trim().replace(/^@/, '');
      if (!/^[a-z0-9._]{2,32}$/i.test(username)) {
        $('#pokemon-perfil-erro').textContent = 'Digite um username global válido do Discord, sem espaços.';
        $('#pokemon-perfil-erro').classList.remove('oculto');
        return;
      }
      consultarPerfilPokemon({ username });
    });
    $('#pokemon-servidor-perfil').addEventListener('change', () => {
      if (estado.pokemonUsername) consultarPerfilPokemon();
    });
    $('#pokemon-servidor-ranking').addEventListener('change', carregarRankingPokemon);
    $$('[data-pokemon-ranking]').forEach((botao) => {
      botao.addEventListener('click', () => {
        estado.pokemonRanking = botao.dataset.pokemonRanking;
        $$('[data-pokemon-ranking]').forEach((item) => item.classList.toggle('ativo', item === botao));
        $('#pokemon-servidor-ranking').disabled = estado.pokemonRanking !== 'servidor' || !estado.pokemonServidores?.length;
        carregarRankingPokemon();
      });
    });
  }

  // ── Divulgar Canais ──────────────────────────────────────────────────
  function ligarDivulgar() {
    // Tabs
    $$('.divulgar-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.divulgar;
        $$('.divulgar-tab').forEach((t) => {
          t.classList.toggle('ativo', t === tab);
          t.setAttribute('aria-selected', t === tab);
        });
        $$('.divulgar-painel').forEach((painel) => {
          const ativo = painel.dataset.divulgarPanel === target;
          painel.classList.toggle('ativo', ativo);
          painel.hidden = !ativo;
        });
      });
    });

    // Load Discord channels for selects
    carregarCanaisDiscordParaDivulgar();

    // Form handlers
    $('#form-youtube')?.addEventListener('submit', (e) => handleDivulgarForm(e, 'youtube'));
    $('#form-twitch')?.addEventListener('submit', (e) => handleDivulgarForm(e, 'twitch'));
    $('#form-twitter')?.addEventListener('submit', (e) => handleDivulgarForm(e, 'twitter'));
    $('#form-discord')?.addEventListener('submit', (e) => handleDivulgarForm(e, 'discord'));

    // Test buttons
    $('#testar-youtube')?.addEventListener('click', () => testarDivulgar('youtube'));
    $('#testar-twitch')?.addEventListener('click', () => testarDivulgar('twitch'));
    $('#testar-twitter')?.addEventListener('click', () => testarDivulgar('twitter'));
    $('#testar-discord')?.addEventListener('click', () => testarDivulgar('discord'));

    // Load existing configs
    carregarConfiguracoesDivulgar();
  }

  async function carregarCanaisDiscordParaDivulgar() {
    try {
      const dados = await buscarJson('/api/divulgar/canais-discord');
      const canais = dados.canais || [];
      const selects = ['youtube-canal-discord', 'twitch-canal-discord', 'twitter-canal-discord'];
      selects.forEach((id) => {
        const select = document.getElementById(id);
        if (select) {
          select.innerHTML = '<option value="">Selecione um canal...</option>' +
            canais.map((c) => `<option value="${c.id}">#${c.nome}</option>`).join('');
          select.disabled = false;
        }
      });
    } catch (erro) {
      console.warn('[Divulgar] Falha ao carregar canais do Discord:', erro);
      const selects = ['youtube-canal-discord', 'twitch-canal-discord', 'twitter-canal-discord'];
      selects.forEach((id) => {
        const select = document.getElementById(id);
        if (select) {
          select.innerHTML = '<option value="">Erro ao carregar canais</option>';
          select.disabled = true;
        }
      });
    }
  }

  async function handleDivulgarForm(evento, tipo) {
    evento.preventDefault();
    const form = evento.target;
    const formData = new FormData(form);
    const dados = Object.fromEntries(formData.entries());
    
    // Convert checkboxes to boolean (checked = '1' -> true)
    Object.keys(dados).forEach((key) => {
      if (dados[key] === '1') dados[key] = true;
    });
    
    // Ensure unchecked checkboxes become false (FormData omits them)
    const allCheckboxes = form.querySelectorAll('input[type="checkbox"]');
    allCheckboxes.forEach((cb) => {
      if (!(cb.name in dados)) dados[cb.name] = false;
    });

    try {
      const endpoint = `/api/divulgar/${tipo}`;
      const resposta = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dados)
      });
      const resultado = await resposta.json();
      if (!resposta.ok) throw new Error(resultado.erro || 'Erro ao salvar');
      
      mostrarToast(`${tipo.charAt(0).toUpperCase() + tipo.slice(1)} salvo com sucesso!`, 'sucesso');
      form.reset();
      carregarConfiguracoesDivulgar();
    } catch (erro) {
      mostrarToast(`Erro: ${erro.message}`, 'erro');
    }
  }

  async function testarDivulgar(tipo) {
    try {
      const form = document.getElementById(`form-${tipo}`);
      const formData = new FormData(form);
      const dados = Object.fromEntries(formData.entries());
      Object.keys(dados).forEach((key) => { if (dados[key] === '1') dados[key] = true; });
      form.querySelectorAll('input[type="checkbox"]').forEach((cb) => { if (!(cb.name in dados)) dados[cb.name] = false; });
      
      const resposta = await fetch(`/api/divulgar/${tipo}/testar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dados)
      });
      const resultado = await resposta.json();
      if (!resposta.ok) throw new Error(resultado.erro || 'Erro no teste');
      
      if (tipo === 'youtube' && resultado.preview) {
        mostrarPreviewYoutube(resultado.preview);
      } else if (tipo === 'twitch' && resultado.preview) {
        mostrarPreviewTwitch(resultado.preview);
      } else {
        mostrarToast('Notificação de teste enviada!', 'sucesso');
      }
    } catch (erro) {
      mostrarToast(`Erro no teste: ${erro.message}`, 'erro');
    }
  }

  async function testarDivulgarItem(tipo, id) {
    try {
      const resposta = await fetch(`/api/divulgar/${tipo}/${id}/testar`, { method: 'POST' });
      const resultado = await resposta.json();
      if (!resposta.ok) throw new Error(resultado.erro || 'Erro no teste');
      
      if (tipo === 'youtube' && resultado.preview) {
        mostrarPreviewYoutube(resultado.preview);
      } else if (tipo === 'twitch' && resultado.preview) {
        mostrarPreviewTwitch(resultado.preview);
      } else {
        mostrarToast('Notificação de teste enviada!', 'sucesso');
      }
    } catch (erro) {
      mostrarToast(`Erro no teste: ${erro.message}`, 'erro');
    }
  }

  function mostrarPreviewYoutube(preview) {
    const previewDiv = document.getElementById('preview-youtube');
    const embedPreview = previewDiv.querySelector('.embed-preview');
    const previewDivTwitch = document.getElementById('preview-twitch');
    const embedPreviewTwitch = previewDivTwitch?.querySelector('.embed-preview');

    const tiposYoutube = ['video', 'live', 'shorts'];
    const tiposTwitch = ['live', 'vod', 'clip'];

    const htmlYt = tiposYoutube.map((tipo) => {
      const p = preview[tipo];
      if (!p.ativo) return '';
      const label = { video: '🎬 Vídeo', live: '🔴 Live', shorts: '📱 Shorts' }[tipo];
      return `
        <div class="preview-tipo" style="border-left: 4px solid ${p.cor};">
          <h4 style="margin: 0 0 8px; color: ${p.cor};">${label}</h4>
          ${p.mencionar ? '<div class="preview-mencao">@everyone @here</div>' : ''}
          <div class="preview-mensagem" style="white-space: pre-wrap;">${escapar(p.mensagem)}</div>
          ${p.embed ? `<div class="preview-embed" style="margin-top: 8px; padding: 10px; border-radius: 6px; background: ${p.cor}22; border: 1px solid ${p.cor}88;">
            <strong>Embed rico ativo</strong> — Cor: ${p.cor}
            <br><small>Título: ${p.placeholders.titulo}</small><br>
            <small>Thumbnail: ${p.placeholders.thumbnail}</small>
          </div>` : '<div style="margin-top: 8px; color: var(--muted);">Texto simples (sem embed)</div>'}
        </div>
      `;
    }).join('');

    const htmlTt = tiposTwitch.map((tipo) => {
      const p = preview[tipo];
      if (!p.ativo) return '';
      const label = { live: '🔴 Live/Stream', vod: '🎥 VOD/Destaque', clip: '✂️ Clipe' }[tipo];
      return `
        <div class="preview-tipo" style="border-left: 4px solid ${p.cor};">
          <h4 style="margin: 0 0 8px; color: ${p.cor};">${label}</h4>
          ${p.mencionar ? '<div class="preview-mencao">@everyone @here</div>' : ''}
          <div class="preview-mensagem" style="white-space: pre-wrap;">${escapar(p.mensagem)}</div>
          ${p.embed ? `<div class="preview-embed" style="margin-top: 8px; padding: 10px; border-radius: 6px; background: ${p.cor}22; border: 1px solid ${p.cor}88;">
            <strong>Embed rico ativo</strong> — Cor: ${p.cor}
            <br><small>Título: ${p.placeholders.titulo}</small><br>
            <small>Thumbnail: ${p.placeholders.thumbnail}</small>
          </div>` : '<div style="margin-top: 8px; color: var(--muted);">Texto simples (sem embed)</div>'}
        </div>
      `;
    }).join('');

    embedPreview.innerHTML = htmlYt || '<p style="color: var(--muted);">Nenhum tipo do YouTube ativado.</p>';
    if (embedPreviewTwitch) embedPreviewTwitch.innerHTML = htmlTt || '<p style="color: var(--muted);">Nenhum tipo do Twitch ativado.</p>';
    previewDiv.hidden = false;
    previewDivTwitch.hidden = false;
    mostrarToast('Preview gerado — veja abaixo', 'info');
  }

  async function carregarConfiguracoesDivulgar() {
    try {
      const dados = await buscarJson('/api/divulgar/configuracoes');
      
      // YouTube
      renderizarListaDivulgar('lista-youtube', dados.youtube || [], 'youtube');
      
      // Twitch
      renderizarListaDivulgar('lista-twitch', dados.twitch || [], 'twitch');
      
      // Twitter
      renderizarListaDivulgar('lista-twitter', dados.twitter || [], 'twitter');
      
      // Discord servers
      renderizarServidoresDivulgados(dados.discord || []);
    } catch (erro) {
      console.warn('[Divulgar] Falha ao carregar configurações:', erro);
    }
  }

  function renderizarListaDivulgar(containerId, itens, tipo) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    if (!itens.length) {
      container.innerHTML = '<p class="ajuda ajuda-lista">Nenhum canal configurado ainda.</p>';
      return;
    }
    
    if (tipo === 'youtube') {
      container.innerHTML = itens.map((item) => {
        const tiposAtivos = [];
        if (item.video_ativado) tiposAtivos.push('<span class="tipo-badge video">🎬 Vídeo</span>');
        if (item.live_ativado) tiposAtivos.push('<span class="tipo-badge live">🔴 Live</span>');
        if (item.shorts_ativado) tiposAtivos.push('<span class="tipo-badge shorts">📱 Shorts</span>');
        return `
        <div class="canal-item">
          <div class="canal-info">
            <strong>${escapar(item.canal)}</strong>
            <div class="canal-tipos">${tiposAtivos.join('') || '<span class="tipo-badge">Nenhum tipo ativo</span>'}</div>
            <small>Canal do Discord: <#${item.canalDiscordId || item.canalDiscord}> • ${(item.video_embed || item.live_embed || item.shorts_embed) ? 'Embed rico' : 'Texto simples'}${(item.video_mencionar || item.live_mencionar || item.shorts_mencionar) ? ' • Com menção' : ''}</small>
          </div>
          <div class="canal-acoes">
            <button class="botao" data-acao="testar" data-tipo="${tipo}" data-id="${item.id}">🧪 Testar</button>
            <button class="botao" data-acao="remover" data-tipo="${tipo}" data-id="${item.id}">🗑️ Remover</button>
          </div>
        </div>
      `;
      }).join('');
    } else {
      container.innerHTML = itens.map((item) => `
        <div class="canal-item">
          <div class="canal-info">
            <strong>${escapar(item.canal || item.usuario || item.nome)}</strong>
            <small>Canal do Discord: <#${item.canalDiscordId || item.canalDiscord}> • ${item.embed ? 'Embed rico' : 'Texto simples'}${item.mencionar ? ' • Com menção' : ''}</small>
          </div>
          <div class="canal-acoes">
            <button class="botao" data-acao="testar" data-tipo="${tipo}" data-id="${item.id}">🧪 Testar</button>
            <button class="botao" data-acao="remover" data-tipo="${tipo}" data-id="${item.id}">🗑️ Remover</button>
          </div>
        </div>
      `).join('');
    }

    // Add event listeners
    container.querySelectorAll('[data-acao="testar"]').forEach((btn) => {
      btn.addEventListener('click', () => testarDivulgarItem(btn.dataset.tipo, btn.dataset.id));
    });
    container.querySelectorAll('[data-acao="remover"]').forEach((btn) => {
      btn.addEventListener('click', () => removerDivulgarItem(btn.dataset.tipo, btn.dataset.id));
    });
  }

  async function testarDivulgarItem(tipo, id) {
    try {
      const resposta = await fetch(`/api/divulgar/${tipo}/${id}/testar`, { method: 'POST' });
      const resultado = await resposta.json();
      if (!resposta.ok) throw new Error(resultado.erro || 'Erro no teste');
      mostrarToast('Notificação de teste enviada!', 'sucesso');
    } catch (erro) {
      mostrarToast(`Erro no teste: ${erro.message}`, 'erro');
    }
  }

  async function removerDivulgarItem(tipo, id) {
    if (!confirm('Tem certeza que deseja remover esta configuração?')) return;
    try {
      const resposta = await fetch(`/api/divulgar/${tipo}/${id}`, { method: 'DELETE' });
      if (!resposta.ok) {
        const resultado = await resposta.json();
        throw new Error(resultado.erro || 'Erro ao remover');
      }
      mostrarToast('Configuração removida!', 'sucesso');
      carregarConfiguracoesDivulgar();
    } catch (erro) {
      mostrarToast(`Erro ao remover: ${erro.message}`, 'erro');
    }
  }

  function renderizarServidoresDivulgados(servidores) {
    const grid = document.getElementById('grid-servidores');
    const vazio = document.getElementById('vazio-servidores');
    if (!grid) return;
    
    if (!servidores.length) {
      grid.innerHTML = '';
      if (vazio) vazio.hidden = false;
      return;
    }
    if (vazio) vazio.hidden = true;
    
    grid.innerHTML = servidores.map((s) => `
      <article class="servidor-card ${s.maior18 ? 'maior18' : ''} ${s.verificado ? 'verificado' : ''}">
        <div class="servidor-topo">
          <h3>${escapar(s.nome)}</h3>
          <div class="servidor-badges">
            ${s.verificado ? '<span class="servidor-badge verificado">✓ Verificado</span>' : ''}
            ${s.maior18 ? '<span class="servidor-badge maior18">+18</span>' : ''}
          </div>
        </div>
        <p class="servidor-desc">${escapar(s.descricao)}</p>
        <div class="servidor-tags">
          ${(s.tags || []).map((t) => `<span class="servidor-tag">${escapar(t)}</span>`).join('')}
        </div>
        <div class="servidor-rodape">
          <span>Por ${escapar(s.autorNome)}</span>
          <a class="botao servidor-btn" href="https://discord.gg/${s.codigo}" target="_blank" rel="noopener">Entrar ↗</a>
        </div>
      </article>
    `).join('');
  }

  function mostrarToast(mensagem, tipo = 'info') {
    // Remove existing toasts
    document.querySelectorAll('.toast').forEach((t) => t.remove());

    const toast = document.createElement('div');
    toast.className = `toast toast-${tipo}`;
    toast.textContent = mensagem;
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
    Som.tocar(tipo === 'erro' ? 'erro' : tipo === 'sucesso' ? 'sucesso' : 'notificar');
    
    // Trigger animation
    requestAnimationFrame(() => toast.classList.add('visivel'));
    
    setTimeout(() => {
      toast.classList.remove('visivel');
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  // ── Revelação ao rolar ─────────────────────────────────────────────
  function ligarRevelacao() {
    if (!('IntersectionObserver' in window)) return;
    const alvos = document.querySelectorAll('.cartao, .janela, .categoria, .visual-opcao, .ranking li');
    const obs = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => {
        if (e.isIntersecting) {
          e.target.style.animation = 'itemEntrada .5s var(--ease-out) both';
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    alvos.forEach((el) => obs.observe(el));
  }

  // ── Inicialização ──────────────────────────────────────────────────
  function iniciar() {
    const inicial = TEMAS_ALEATORIOS[Math.floor(Math.random() * TEMAS_ALEATORIOS.length)];
    aplicarTemaCore(inicial);

    ligarNavegacao();
    ligarManual();
    ligarRanking();
    ligarCarteira();
    ligarAudioHack();
    Som.ligar();
    ligarPokemon();
    ligarDivulgar();
    ligarPopup();
    ligarReconexao();
    ligarRevelacao();
    const paginaInicial = paginaDaRota();
    if (window.location.pathname !== PAGINAS[paginaInicial]) {
      window.history.replaceState({ pagina: paginaInicial }, '', PAGINAS[paginaInicial]);
    }
    abrirPagina(paginaInicial, false);
    carregarStatus();
    carregarRanking();
    setInterval(carregarStatus, 30000);
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
