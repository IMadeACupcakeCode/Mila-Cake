/* shell98.js — o Windows 98 como shell do site.
   Cada skin de site abre numa janela do Internet Explorer, com iframe
   apontando para a mesma página em ?theme=<id>&embed=win98. O desktop
   continua vivo atrás: janelas arrastáveis, taskbar, menu Iniciar,
   pasta Sites e atalhos por categoria. */
(function () {
  'use strict';

  const SITES = [
    {
      id: 'google-1999', curto: 'Google', titulo: 'Google 1999', epoca: '1999',
      icone: 'computer_explorer-3.png', url: 'http://www.google.com/',
      desc: 'Busca branca, logo colorido e resultados em texto.',
    },
    {
      id: 'youtube-2008', curto: 'YouTube', titulo: 'YouTube 2008', epoca: '2008',
      icone: 'executable_sound-0.png', url: 'http://www.youtube.com/',
      desc: 'Player cinza, estrelas e a playlist da Mila.',
    },
    {
      id: 'facebook', curto: 'Facebook', titulo: 'Facebook', epoca: '2008',
      icone: 'notepad-3.png', url: 'http://www.facebook.com/',
      desc: 'Perfil, capa e mural da Mila.',
    },
    {
      id: 'twitter-2012', curto: 'Twitter', titulo: 'Twitter 2012', epoca: '2012',
      icone: 'document-0.png', url: 'http://twitter.com/',
      desc: 'Timeline azul e 140 caracteres.',
    },
    {
      id: 'tumblr', curto: 'Tumblr', titulo: 'Tumblr 2012', epoca: '2012',
      icone: 'notepad-3.png', url: 'http://www.tumblr.com/dashboard',
      desc: 'Dashboard escuro com posts e notas.',
    },
    {
      id: 'pinterest-2012', curto: 'Pinterest', titulo: 'Pinterest 2012', epoca: '2012',
      icone: 'palette-0.png', url: 'http://pinterest.com/',
      desc: 'Pins em colunas com botão Salvar.',
    },
    {
      id: 'cn-2000s', curto: 'Cartoon Network', titulo: 'Cartoon Network', epoca: '2006',
      icone: 'palette-0.png', url: 'http://www.cartoonnetwork.com/',
      desc: 'Portal xadrez com personagens e jogos.',
    },
    {
      id: 'friv', curto: 'Friv', titulo: 'Friv', epoca: '2009',
      icone: 'executable_sound-0.png', url: 'http://www.friv.com/',
      desc: 'Arcade de jogos em Flash.',
    },
    {
      id: 'mediafire', curto: 'MediaFire', titulo: 'MediaFire', epoca: '2010',
      icone: 'directory_closed-3.png', url: 'http://www.mediafire.com/',
      desc: 'Arquivos na nuvem com lista e download.',
    },
    {
      id: 'fourshared', curto: '4shared', titulo: '4shared', epoca: '2010',
      icone: 'directory_closed-3.png', url: 'http://www.4shared.com/',
      desc: 'Conta e arquivos compartilhados.',
    },
  ];

  const MAPA = new Map(SITES.map((site) => [site.id, site]));
  const ICONE = (nome) => './assets/img/icons/' + nome;
  const MENUS_SITE = ['Arquivo', 'Editar', 'Exibir', 'Favoritos', 'Ajuda'];
  const MENUS_PASTA = ['Arquivo', 'Exibir', 'Ajuda'];
  const ORIGEM_SEGURA = window.location.origin;
  const timers = new WeakMap();

  const $ = (seletor, contexto = document) => contexto.querySelector(seletor);
  const $$ = (seletor, contexto = document) => Array.from(contexto.querySelectorAll(seletor));

  let root = null;
  let ativo = null;
  let zTop = 20;
  let seq = 0;
  let menuAberto = null;
  let dropdown = null;
  let dialogoAberto = null;
  let popupOriginal = null;
  let eventosLigados = false;

  const temaAtual = () => document.documentElement.getAttribute('data-theme');

  function escapar(texto) {
    return String(texto).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[c]));
  }

  function som(nome = 'click') {
    try { window.Sfx?.tocar?.(nome); } catch (_) { /* som opcional */ }
  }

  function criarRoot() {
    if (root) return root;
    root = document.createElement('div');
    root.id = 'shell98-root';
    root.hidden = false;
    document.body.appendChild(root);
    return root;
  }

  // ── Atalhos e entrada ─────────────────────────────────────────────
  function injetarIconeSites() {
    const desktop = $('.desktop-icones');
    if (!desktop || $('.icone-atalho[data-icone="sites"]', desktop)) return;
    const icone = document.createElement('span');
    icone.className = 'icone-atalho';
    icone.dataset.icone = 'sites';
    icone.dataset.ligado = '1';
    icone.setAttribute('role', 'button');
    icone.setAttribute('tabindex', '0');
    icone.setAttribute('aria-label', 'Abrir a pasta de sites da Mila');
    icone.innerHTML = '<i class="glyph-icone"></i><small>Sites</small>';
    desktop.appendChild(icone);

    icone.addEventListener('click', () => {
      $$('.icone-atalho').forEach((outro) => outro.classList.remove('selecionado'));
      icone.classList.add('selecionado');
    });
    icone.addEventListener('dblclick', () => { som(); abrirPasta(); });
    icone.addEventListener('keydown', (evento) => {
      if (evento.key !== 'Enter' && evento.key !== ' ') return;
      evento.preventDefault();
      evento.stopPropagation();
      som();
      abrirPasta();
    });
  }

  function injetarLauncher() {
    if ($('.w98-launcher')) return;
    const botao = document.createElement('button');
    botao.type = 'button';
    botao.className = 'w98-launcher';
    botao.setAttribute('aria-label', 'Abrir a pasta de sites da Mila');
    botao.innerHTML = '<img src="' + ICONE('directory_closed-3.png') + '" alt="" width="20" height="20"><span>Sites</span>';
    botao.addEventListener('click', () => { som(); abrirPasta(); });
    document.body.appendChild(botao);
  }

  function enfeitarMenu() {
    const menu = $('#menu-iniciar');
    if (!menu || menu.dataset.shell98 === '1') return;
    menu.dataset.shell98 = '1';

    const grupo = document.createElement('div');
    grupo.className = 'w98-menu-grupo';
    grupo.textContent = 'Programas';

    const destaques = document.createElement('button');
    destaques.type = 'button';
    destaques.className = 'w98-menu-atalho';
    destaques.dataset.shellSite = 'youtube-2008';
    destaques.dataset.shellRota = 'ranking';
    destaques.innerHTML = '<img src="' + ICONE('executable_sound-0.png') + '" alt="" width="16" height="16"><span>Destaques no YouTube</span>';

    const google = document.createElement('button');
    google.type = 'button';
    google.className = 'w98-menu-atalho';
    google.dataset.shellSite = 'google-1999';
    google.dataset.shellRota = 'referencias';
    google.innerHTML = '<img src="' + ICONE('computer_explorer-3.png') + '" alt="" width="16" height="16"><span>Pesquisar no Google</span>';

    const programas = document.createElement('button');
    programas.type = 'button';
    programas.className = 'w98-menu-programas';
    programas.setAttribute('aria-haspopup', 'true');
    programas.setAttribute('aria-expanded', 'false');
    programas.innerHTML = '<span>Programas</span><span aria-hidden="true">▶</span>';
    programas.addEventListener('click', (evento) => {
      evento.stopPropagation();
      alternarSubmenu(programas);
    });

    menu.append(destaques, google, grupo, programas);
  }

  function criarSubmenu() {
    let sub = $('#w98-submenu');
    if (sub) return sub;
    sub = document.createElement('div');
    sub.id = 'w98-submenu';
    sub.hidden = true;
    sub.setAttribute('role', 'menu');
    sub.innerHTML = SITES.map((site) =>
      '<button type="button" role="menuitem" data-shell-site="' + escapar(site.id) + '">'
      + '<img src="' + ICONE(site.icone) + '" alt="" width="16" height="16">'
      + '<span>' + escapar(site.titulo) + '</span></button>'
    ).join('');
    document.body.appendChild(sub);
    return sub;
  }

  function alternarSubmenu(botao) {
    const sub = criarSubmenu();
    if (!sub.hidden) { fecharSubmenu(); return; }
    const menu = $('#menu-iniciar');
    if (!menu || menu.hidden) return;
    const r = menu.getBoundingClientRect();
    sub.style.left = Math.max(2, Math.min(r.right - 2, window.innerWidth - 222)) + 'px';
    sub.style.bottom = Math.max(30, window.innerHeight - r.bottom) + 'px';
    sub.hidden = false;
    botao.setAttribute('aria-expanded', 'true');
  }

  function fecharSubmenu() {
    const sub = $('#w98-submenu');
    if (sub) sub.hidden = true;
    $('.w98-menu-programas')?.setAttribute('aria-expanded', 'false');
  }

  function fecharMenuIniciar() {
    const menu = $('#menu-iniciar');
    if (menu && !menu.hidden) {
      menu.hidden = true;
      $('.iniciar')?.setAttribute('aria-expanded', 'false');
    }
    fecharSubmenu();
  }

  function prepararPopup() {
    const titulo = $('#popup-titulo');
    const sub = $('#popup-sub');
    if (!popupOriginal && titulo) {
      popupOriginal = {
        titulo: titulo.textContent,
        sub: sub ? sub.textContent : '',
      };
    }
    if (titulo) titulo.textContent = 'Abra outro visual em uma janela.';
    if (sub) sub.textContent = 'O Windows 98 continua no fundo. Cada site abre no Internet Explorer.';
  }

  function restaurarPopup() {
    if (!popupOriginal) return;
    const titulo = $('#popup-titulo');
    const sub = $('#popup-sub');
    if (titulo) titulo.textContent = popupOriginal.titulo;
    if (sub) sub.textContent = popupOriginal.sub;
  }

  function injetarAtalhos() {
    const filtros = $('#pagina-comandos .filtros-comandos');
    if (filtros && !$('#w98-atalhos-categoria')) {
      const painel = document.createElement('div');
      painel.id = 'w98-atalhos-categoria';
      painel.className = 'w98-atalhos-categoria';
      painel.setAttribute('aria-label', 'Sites por categoria');
      painel.innerHTML = '<span>Categorias:</span>'
        + '<button type="button" data-shell-site="youtube-2008">Música</button>'
        + '<button type="button" data-shell-site="facebook">Social</button>'
        + '<button type="button" data-shell-site="mediafire">Arquivos</button>'
        + '<button type="button" data-shell-site="friv">Jogos</button>'
        + '<button type="button" data-shell-site="pinterest-2012">Fotos</button>';
      filtros.after(painel);
    }

    const ranking = $('#pagina-ranking .janela-corpo');
    if (ranking && !$('#w98-atalho-ranking')) {
      const caixa = document.createElement('div');
      caixa.id = 'w98-atalho-ranking';
      caixa.className = 'w98-atalho-pagina';
      caixa.innerHTML = '<strong>Destaques no YouTube</strong>'
        + '<span>Veja o ranking como um site de 2008.</span>'
        + '<button type="button" data-shell-site="youtube-2008" data-shell-rota="ranking">Abrir YouTube 2008</button>';
      ranking.prepend(caixa);
    }

    const referencias = $('#pagina-referencias .janela-corpo');
    if (referencias && !$('#w98-atalho-referencias')) {
      const caixa = document.createElement('div');
      caixa.id = 'w98-atalho-referencias';
      caixa.className = 'w98-atalho-pagina';
      caixa.innerHTML = '<strong>Pesquisar no Google 1999</strong>'
        + '<span>Abra a busca da época com a Mila na web.</span>'
        + '<button type="button" data-shell-site="google-1999" data-shell-rota="referencias">Abrir Google 1999</button>';
      referencias.prepend(caixa);
    }
  }

  // ── Janelas ───────────────────────────────────────────────────────
  function posicionar(janela, largura, altura) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const celular = vw <= 760;
    // No celular o CSS ocupa a tela; guarda o tamanho de desktop para quando voltar.
    const w = celular ? largura : Math.max(320, Math.min(largura, vw - 20));
    const h = celular ? altura : Math.max(220, Math.min(altura, vh - 56));
    const deslocamento = (seq % 5) * 18;
    seq += 1;
    janela.style.width = w + 'px';
    janela.style.height = h + 'px';
    janela.style.left = Math.max(2, Math.round((vw - w) / 2) - 36 + deslocamento) + 'px';
    janela.style.top = Math.max(2, Math.round((vh - 28 - h) / 2) - 28 + deslocamento) + 'px';
  }

  function montarBase(opcoes) {
    const janela = document.createElement('section');
    janela.className = 'w98-janela';
    janela.id = opcoes.id;
    janela.dataset.shellJanela = opcoes.id;
    janela.dataset.tipo = opcoes.tipo;
    janela.dataset.rotulo = opcoes.rotulo;
    janela.tabIndex = -1;
    janela.setAttribute('role', 'dialog');
    janela.setAttribute('aria-label', opcoes.titulo);

    const menus = opcoes.tipo === 'site' ? MENUS_SITE : MENUS_PASTA;
    janela.innerHTML = ''
      + '<div class="w98-barra">'
      + '  <img class="w98-janela-icone" src="' + escapar(opcoes.icone) + '" alt="" width="16" height="16">'
      + '  <span class="w98-titulo" title="' + escapar(opcoes.titulo) + '">' + escapar(opcoes.titulo) + '</span>'
      + '  <span class="w98-controles">'
      + '    <button type="button" data-w98="minimizar" aria-label="Minimizar" title="Minimizar">▁</button>'
      + '    <button type="button" data-w98="maximizar" aria-label="Maximizar" title="Maximizar">□</button>'
      + '    <button type="button" data-w98="fechar" aria-label="Fechar" title="Fechar">✕</button>'
      + '  </span>'
      + '</div>'
      + '<div class="w98-menu" role="menubar">'
      + menus.map((nome) => '<button type="button" role="menuitem" data-w98-menu="' + nome + '" aria-expanded="false">' + nome + '</button>').join('')
      + '</div>'
      + (opcoes.tipo === 'site'
        ? '<div class="w98-barra-ferramentas">'
          + '<button type="button" data-w98-tool="voltar"><b>◀</b> Voltar</button>'
          + '<button type="button" data-w98-tool="avancar">Avançar <b>▶</b></button>'
          + '<button type="button" data-w98-tool="parar"><b>✕</b> Parar</button>'
          + '<button type="button" data-w98-tool="atualizar"><b>↻</b> Atualizar</button>'
          + '<button type="button" data-w98-tool="inicio"><b>⌂</b> Início</button>'
          + '<button type="button" data-w98-tool="favoritos"><b>★</b> Favoritos</button>'
          + '</div>'
          + '<div class="w98-endereco"><label>Endereço</label>'
          + '<input type="text" readonly value="' + escapar(opcoes.endereco) + '" aria-label="Endereço da página">'
          + '<button type="button" data-w98-tool="ir">Ir</button></div>'
        : '<div class="w98-endereco"><label>Endereço</label>'
          + '<input type="text" readonly value="C:\\Sites" aria-label="Pasta de sites">'
          + '<button type="button" data-w98-tool="ir">Ir</button></div>')
      + '<div class="w98-conteudo"></div>'
      + '<div class="w98-status"><span data-w98-status>Pronto</span><span>' + (opcoes.tipo === 'site' ? 'Internet' : 'Meu computador') + '</span></div>'
      + '<div class="w98-redimensionar" aria-hidden="true"></div>';

    posicionar(janela, opcoes.largura || 860, opcoes.altura || 580);
    criarRoot().appendChild(janela);
    focar(janela);
    return janela;
  }

  function status(janela, texto) {
    const alvo = janela?.querySelector('[data-w98-status]');
    if (alvo) alvo.textContent = texto;
  }

  function urlDoSite(site, rota) {
    const raiz = new URL('./', window.location.href);
    const url = new URL(rota ? String(rota).replace(/^\/+/, '') : './', raiz);
    url.searchParams.set('theme', site.id);
    url.searchParams.set('embed', 'win98');
    return url.pathname + url.search + url.hash;
  }

  function enderecoDoSite(site, rota) {
    const base = site.url.replace(/\/+$/, '');
    const caminho = String(rota || '').replace(/^\/+|\/+$/g, '');
    return caminho ? base + '/' + caminho : base + '/';
  }

  function mostrarCarregando(janela) {
    const caixa = janela.querySelector('.w98-carregando');
    if (!caixa) return;
    caixa.hidden = false;
    caixa.innerHTML = '<p>Abrindo a página…</p>'
      + '<span class="w98-carregando-barra" aria-hidden="true"><i></i></span>'
      + '<p class="ajuda">Internet Explorer · Windows 98</p>';
    status(janela, 'Abrindo página…');
  }

  function mostrarErro(janela) {
    const caixa = janela.querySelector('.w98-carregando');
    if (!caixa) return;
    caixa.hidden = false;
    caixa.innerHTML = '<div class="w98-carregando-erro">'
      + '<p><strong>A página não respondeu.</strong></p>'
      + '<p class="ajuda">A conexão com o site da Mila pode ter caído.</p>'
      + '<button type="button" class="w98-botao" data-w98-retry="1">Tentar novamente</button>'
      + '</div>';
    status(janela, 'Erro de conexão');
  }

  function tituloSemRepeticao(texto) {
    const partes = String(texto || '').split(' | ').map((parte) => parte.trim()).filter(Boolean);
    return [...new Set(partes)].join(' | ');
  }

  function atualizarEnderecoJanela(janela) {
    const site = MAPA.get(janela.dataset.siteId);
    const frame = janela.querySelector('iframe');
    const campo = janela.querySelector('.w98-endereco input');
    if (!site || !frame || !campo) return;
    let caminho = '';
    try {
      caminho = frame.contentWindow.location.pathname.replace(/^\/+|\/+$/g, '');
    } catch (_) { /* navegação ainda não concluída */ }
    const partes = caminho.split('/');
    const rota = partes[0] === 'ranking' || partes[0] === 'loja' || partes[0] === 'perfil'
      || partes[0] === 'pokemon' || partes[0] === 'divulgar' || partes[0] === 'criadora'
      || partes[0] === 'referencias' ? caminho : '';
    campo.value = enderecoDoSite(site, rota);
    try {
      const titulo = frame.contentDocument?.title;
      if (titulo) {
        const limpo = tituloSemRepeticao(titulo);
        const alvo = janela.querySelector('.w98-titulo');
        alvo.textContent = limpo + ' - Microsoft Internet Explorer';
        alvo.title = alvo.textContent;
      }
    } catch (_) { /* sem título acessível */ }
  }

  function criarJanelaSite(site, rota) {
    const janela = montarBase({
      id: 'w98-site-' + site.id,
      tipo: 'site',
      rotulo: site.curto,
      titulo: site.titulo + ' - Microsoft Internet Explorer',
      icone: ICONE(site.icone),
      endereco: enderecoDoSite(site, rota),
      largura: site.id === 'youtube-2008' ? 920 : 860,
      altura: site.id === 'youtube-2008' ? 640 : 590,
    });
    janela.dataset.siteId = site.id;
    janela.dataset.rota = rota || '';

    const conteudo = janela.querySelector('.w98-conteudo');
    const frame = document.createElement('iframe');
    frame.className = 'w98-frame';
    frame.name = 'w98-site-' + site.id;
    frame.title = site.titulo + ' dentro do Windows 98';
    frame.setAttribute('allow', 'autoplay; fullscreen; encrypted-media; picture-in-picture');
    frame.setAttribute('referrerpolicy', 'same-origin');
    conteudo.appendChild(frame);

    const carregando = document.createElement('div');
    carregando.className = 'w98-carregando';
    carregando.innerHTML = '<p>Abrindo a página…</p>'
      + '<span class="w98-carregando-barra" aria-hidden="true"><i></i></span>';
    conteudo.appendChild(carregando);

    frame.addEventListener('load', () => {
      if (!janela.isConnected) return;
      const timer = timers.get(janela);
      if (timer) window.clearTimeout(timer);
      carregando.hidden = true;
      status(janela, 'Concluído');
      atualizarEnderecoJanela(janela);
      try {
        frame.contentWindow.addEventListener('pointerdown', () => focar(janela), { passive: true });
        frame.contentWindow.addEventListener('keydown', (evento) => {
          if (evento.altKey && evento.key === 'F4') {
            evento.preventDefault();
            fecharJanela(janela);
          }
        });
      } catch (_) { /* iframe já navegou */ }
    });
    frame.src = urlDoSite(site, rota);

    const vigia = window.setTimeout(() => {
      if (!janela.isConnected || carregando.hidden) return;
      mostrarErro(janela);
    }, 20000);
    timers.set(janela, vigia);

    return janela;
  }

  function criarJanelaPasta() {
    const janela = montarBase({
      id: 'w98-pasta-sites',
      tipo: 'pasta',
      rotulo: 'Sites',
      titulo: 'Sites da Mila',
      icone: ICONE('directory_closed-3.png'),
      endereco: 'C:\\Sites',
      largura: 660,
      altura: 480,
    });
    const conteudo = janela.querySelector('.w98-conteudo');
    conteudo.innerHTML = '<div class="w98-pasta" role="list" aria-label="Sites da Mila">'
      + SITES.map((site) =>
        '<button type="button" role="listitem" class="w98-pasta-item" data-shell-site="' + escapar(site.id) + '">'
        + '<img src="' + ICONE(site.icone) + '" alt="" width="32" height="32">'
        + '<span><strong>' + escapar(site.titulo) + '</strong>'
        + '<small>' + escapar(site.epoca + ' · ' + site.desc) + '</small></span>'
        + '</button>'
      ).join('')
      + '</div>';
    status(janela, SITES.length + ' objetos');
    return janela;
  }

  function abrirPasta() {
    if (!$('#shell98-root')) criarRoot();
    const existente = $('#w98-pasta-sites');
    if (existente) { restaurar(existente); focar(existente); return; }
    criarJanelaPasta();
    som();
  }

  function abrirSite(id, rota) {
    if (id === 'win98') {
      if (ativo) fecharJanela(ativo);
      return;
    }
    const site = MAPA.get(id);
    if (!site) return;
    const existente = $('#w98-site-' + id);
    if (existente) {
      if (rota) navegarJanela(existente, site, rota);
      restaurar(existente);
      focar(existente);
      return;
    }
    criarJanelaSite(site, rota || '');
    som();
  }

  function navegarJanela(janela, site, rota) {
    const frame = janela.querySelector('iframe');
    if (!frame) return;
    janela.dataset.rota = rota || '';
    const campo = janela.querySelector('.w98-endereco input');
    if (campo) campo.value = enderecoDoSite(site, rota);
    const tituloJanela = janela.querySelector('.w98-titulo');
    tituloJanela.textContent = site.titulo + ' - Microsoft Internet Explorer';
    tituloJanela.title = tituloJanela.textContent;
    mostrarCarregando(janela);
    frame.src = urlDoSite(site, rota);
    const vigia = window.setTimeout(() => {
      const caixa = janela.querySelector('.w98-carregando');
      if (janela.isConnected && caixa && !caixa.hidden) mostrarErro(janela);
    }, 20000);
    timers.set(janela, vigia);
  }

  function recarregar(janela) {
    const frame = janela.querySelector('iframe');
    if (!frame) return;
    mostrarCarregando(janela);
    try { frame.contentWindow.location.reload(); } catch (_) { frame.src = frame.src; }
  }

  function minimizar(janela) {
    if (!janela || janela.classList.contains('minimizada') || janela.dataset.animando === '1') return;
    janela.dataset.animando = '1';
    if (ativo === janela) ativo = null;
    animarParaTaskbar(janela, () => {
      janela.classList.add('minimizada');
      janela.dataset.animando = '0';
      const proxima = $$('#shell98-root .w98-janela').filter((j) => !j.classList.contains('minimizada')).pop();
      if (proxima) focar(proxima);
      sincronizarTarefas();
    });
    som();
  }

  function animarParaTaskbar(janela, aoTerminar) {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) { aoTerminar(); return; }
    const botao = $('.tarefa-site[data-shell-tarefa="' + janela.id + '"]');
    const jr = janela.getBoundingClientRect();
    const alvo = botao?.getBoundingClientRect();
    const x = (alvo ? alvo.left : 6) - jr.left;
    const y = (alvo ? alvo.top : window.innerHeight - 26) - jr.top;
    janela.style.setProperty('--wm-x', Math.round(x) + 'px');
    janela.style.setProperty('--wm-y', Math.round(y) + 'px');
    janela.style.setProperty('--wm-sx', String(Math.max(0.1, (alvo?.width || 120) / jr.width)));
    janela.style.setProperty('--wm-sy', String(Math.max(0.1, (alvo?.height || 22) / jr.height)));
    janela.classList.add('minimizando');
    window.setTimeout(() => {
      janela.classList.remove('minimizando');
      aoTerminar();
    }, 170);
  }

  function restaurar(janela) {
    if (!janela) return;
    const estavaMinimizada = janela.classList.contains('minimizada');
    janela.classList.remove('minimizada');
    sincronizarTarefas();
    if (estavaMinimizada && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      janela.classList.add('restaurando');
      window.setTimeout(() => janela.classList.remove('restaurando'), 170);
    }
  }

  function alternarMax(janela) {
    if (!janela) return;
    if (window.innerWidth <= 760) return;
    janela.classList.toggle('maximizada');
    const botao = janela.querySelector('[data-w98="maximizar"]');
    if (botao) botao.setAttribute('aria-label', janela.classList.contains('maximizada') ? 'Restaurar' : 'Maximizar');
    som();
  }

  function fecharJanela(janela) {
    if (!janela || janela.dataset.fechando === '1') return;
    janela.dataset.fechando = '1';
    const timer = timers.get(janela);
    if (timer) window.clearTimeout(timer);
    const frame = janela.querySelector('iframe');
    if (frame) {
      try { frame.src = 'about:blank'; } catch (_) { /* já removido */ }
    }
    janela.classList.add('fechando');
    window.setTimeout(() => {
      const eraAtiva = ativo === janela;
      janela.remove();
      if (eraAtiva) ativo = null;
      const proxima = $$('#shell98-root .w98-janela').filter((j) => !j.classList.contains('minimizada')).pop();
      if (proxima) focar(proxima);
      sincronizarTarefas();
    }, 140);
    som();
  }

  function focar(janela) {
    if (!janela || !janela.isConnected) return;
    if (janela.classList.contains('minimizada')) restaurar(janela);
    ativo = janela;
    zTop += 1;
    if (zTop > 44) {
      const todas = $$('#shell98-root .w98-janela');
      todas.forEach((j, indice) => { j.style.zIndex = String(20 + indice); });
      zTop = Math.min(44, 20 + todas.length - 1);
    }
    janela.style.zIndex = String(zTop);
    $$('#shell98-root .w98-janela').forEach((j) => j.classList.toggle('ativa', j === janela));
    sincronizarTarefas();
  }

  // ── Taskbar, menus e ações ────────────────────────────────────────
  function sincronizarTarefas() {
    const trilha = $('.rodape .tarefas');
    if (!trilha) return;
    let caixa = $('.tarefas-sites', trilha);
    if (!caixa) {
      caixa = document.createElement('span');
      caixa.className = 'tarefas-sites';
      trilha.appendChild(caixa);
    }
    if (temaAtual() !== 'win98' || !root) { caixa.replaceChildren(); atualizarBarraMobile([]); fecharCalendario(); return; }
    const janelas = $$('#shell98-root .w98-janela');
    caixa.replaceChildren(...janelas.map((janela) => botaoDeJanela(janela, 'tarefa-site')));
    document.body.classList.toggle('w98-janela-aberta', janelas.some((j) => !j.classList.contains('minimizada')));
    document.documentElement.classList.toggle('w98-com-janela', janelas.length > 0);
    atualizarBarraMobile(janelas);
  }

  function botaoDeJanela(janela, classe) {
    const botao = document.createElement('button');
    botao.type = 'button';
    botao.className = classe + (ativo === janela && !janela.classList.contains('minimizada') ? ' ativa' : '');
    botao.dataset.shellTarefa = janela.id;
    const img = document.createElement('img');
    img.src = janela.querySelector('.w98-janela-icone')?.getAttribute('src') || ICONE('directory_closed-3.png');
    img.alt = '';
    img.width = 16;
    img.height = 16;
    const rotulo = document.createElement('span');
    rotulo.textContent = janela.dataset.rotulo || 'Janela';
    botao.append(img, rotulo);
    botao.addEventListener('click', () => {
      if (janela.classList.contains('minimizada')) { restaurar(janela); focar(janela); }
      else if (ativo === janela) minimizar(janela);
      else focar(janela);
    });
    return botao;
  }

  function barraMobile() {
    let barra = $('#w98-tarefas-mobile');
    if (!barra) {
      barra = document.createElement('nav');
      barra.id = 'w98-tarefas-mobile';
      barra.setAttribute('aria-label', 'Janelas abertas');
      barra.hidden = true;
      document.body.appendChild(barra);
    }
    return barra;
  }

  function atualizarBarraMobile(janelas) {
    const barra = barraMobile();
    const celular = window.innerWidth <= 760;
    if (!celular || !janelas.length) {
      barra.hidden = true;
      barra.replaceChildren();
      return;
    }
    barra.hidden = false;
    barra.replaceChildren(...janelas.map((janela) => botaoDeJanela(janela, 'tarefa-mobile')));
    // Mantém o botão da janela ativa visível quando a barra rola.
    const ativa = barra.querySelector('.tarefa-mobile.ativa');
    if (ativa) {
      const alvo = ativa.offsetLeft - (barra.clientWidth - ativa.offsetWidth) / 2;
      barra.scrollLeft = Math.max(0, alvo);
    } else {
      barra.scrollLeft = 0;
    }
  }

  // ── Calendário da bandeja ─────────────────────────────────────────
  // Abre acima do relógio, encostado na borda direita e com a taskbar livre:
  // nenhuma janela passa por cima dele e ele nunca vaza para fora da tela.
  let calendario = null;
  let calTimer = null;
  let calMes = '';

  function montarCalendario() {
    if (calendario) return calendario;
    calendario = document.createElement('div');
    calendario.id = 'w98-calendario';
    calendario.hidden = true;
    calendario.setAttribute('role', 'dialog');
    calendario.setAttribute('aria-label', 'Calendário');
    calendario.innerHTML = '<div class="w98-cal-titulo" data-cal-titulo aria-hidden="true"></div>'
      + '<div class="w98-cal-semana" aria-hidden="true">'
      + ['Do', 'Se', 'Te', 'Qa', 'Qi', 'Se', 'Sá'].map((dia) => '<span>' + dia + '</span>').join('')
      + '</div>'
      + '<div class="w98-cal-grade" data-cal-grade></div>'
      + '<div class="w98-cal-hora" data-cal-hora aria-hidden="true"></div>';
    document.body.appendChild(calendario);
    return calendario;
  }

  function preencherCalendario() {
    if (!calendario) return;
    const agora = new Date();
    const chave = agora.getFullYear() + '-' + agora.getMonth();
    if (calMes !== chave) {
      calMes = chave;
      const titulo = agora.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
      const tituloEl = calendario.querySelector('[data-cal-titulo]');
      if (tituloEl) tituloEl.textContent = titulo;
      const primeiro = new Date(agora.getFullYear(), agora.getMonth(), 1).getDay();
      const total = new Date(agora.getFullYear(), agora.getMonth() + 1, 0).getDate();
      let grade = '';
      for (let i = 0; i < primeiro; i += 1) grade += '<span class="w98-cal-vazio" aria-hidden="true"></span>';
      for (let dia = 1; dia <= total; dia += 1) {
        grade += dia === agora.getDate()
          ? '<span class="hoje" aria-current="date">' + dia + '</span>'
          : '<span>' + dia + '</span>';
      }
      const gradeEl = calendario.querySelector('[data-cal-grade]');
      if (gradeEl) gradeEl.innerHTML = grade;
      calendario.setAttribute('aria-label', 'Calendário de ' + titulo + '. Hoje é dia ' + agora.getDate() + '.');
    }
    const horaEl = calendario.querySelector('[data-cal-hora]');
    if (horaEl) {
      horaEl.textContent = agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    }
  }

  function fecharCalendario() {
    const relogio = $('.bandeja');
    if (relogio) relogio.setAttribute('aria-expanded', 'false');
    if (calendario) calendario.hidden = true;
    if (calTimer) { window.clearInterval(calTimer); calTimer = null; }
  }

  function alternarCalendario() {
    if (window.innerWidth <= 760) return;
    montarCalendario();
    const relogio = $('.bandeja');
    if (!calendario.hidden) { fecharCalendario(); return; }
    calMes = '';
    preencherCalendario();
    calendario.hidden = false;
    if (relogio) relogio.setAttribute('aria-expanded', 'true');
    calTimer = window.setInterval(preencherCalendario, 1000);
    som();
  }

  function ligarCalendario() {
    const relogio = $('.bandeja');
    if (!relogio || relogio.dataset.calendario === '1') return;
    relogio.dataset.calendario = '1';
    relogio.addEventListener('click', alternarCalendario);
    document.addEventListener('click', (evento) => {
      if (!calendario || calendario.hidden) return;
      if (evento.target.closest('#w98-calendario') || evento.target.closest('.bandeja')) return;
      fecharCalendario();
    });
    document.addEventListener('keydown', (evento) => {
      if (evento.key !== 'Escape' || !calendario || calendario.hidden) return;
      fecharCalendario();
      relogio.focus();
    });
  }

  // A janela fica sempre dentro da tela quando o navegador muda de tamanho.
  function reencaixarJanelas() {
    if (!root) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    if (vw <= 760) { fecharCalendario(); sincronizarTarefas(); return; }
    $$('#shell98-root .w98-janela').forEach((janela) => {
      const r = janela.getBoundingClientRect();
      if (janela.classList.contains('maximizada')) return;
      const largura = Math.max(320, Math.min(r.width, vw - 20));
      const altura = Math.max(220, Math.min(r.height, vh - 56));
      janela.style.width = Math.round(largura) + 'px';
      janela.style.height = Math.round(altura) + 'px';
      const esquerda = Math.min(Math.max(2, r.left), Math.max(2, vw - largura - 2));
      const topo = Math.min(Math.max(2, r.top), Math.max(2, vh - 28 - altura - 2));
      janela.style.left = Math.round(esquerda) + 'px';
      janela.style.top = Math.round(topo) + 'px';
    });
    sincronizarTarefas();
  }

  function fecharDropdown() {
    if (dropdown) { dropdown.remove(); dropdown = null; }
    if (menuAberto) {
      menuAberto.setAttribute('aria-expanded', 'false');
      menuAberto = null;
    }
  }

  function abrirDropdown(janela, botao, itens) {
    const jaEra = menuAberto === botao;
    fecharDropdown();
    if (jaEra) return;
    const caixa = document.createElement('div');
    caixa.className = 'w98-dropdown';
    caixa.setAttribute('role', 'menu');
    itens.forEach((item) => {
      if (item.sep) {
        const sep = document.createElement('div');
        sep.className = 'w98-dropdown-sep';
        caixa.appendChild(sep);
        return;
      }
      const acao = document.createElement('button');
      acao.type = 'button';
      acao.setAttribute('role', 'menuitem');
      acao.innerHTML = '<span>' + escapar(item.rotulo) + '</span>'
        + (item.atalho ? '<span class="w98-atalho">' + escapar(item.atalho) + '</span>' : '');
      acao.addEventListener('click', (evento) => {
        evento.stopPropagation();
        fecharDropdown();
        item.acao();
      });
      caixa.appendChild(acao);
    });
    janela.appendChild(caixa);
    const r = botao.getBoundingClientRect();
    const jr = janela.getBoundingClientRect();
    caixa.style.left = Math.max(0, Math.round(r.left - jr.left)) + 'px';
    caixa.style.top = Math.round(r.bottom - jr.top) + 'px';
    dropdown = caixa;
    menuAberto = botao;
    botao.setAttribute('aria-expanded', 'true');
  }

  function copiarEndereco(janela) {
    const campo = janela.querySelector('.w98-endereco input');
    if (!campo) return;
    campo.select();
    const valor = campo.value;
    const pronto = () => status(janela, 'Endereço copiado.');
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(valor).then(pronto, () => {
        try { document.execCommand('copy'); pronto(); } catch (_) { status(janela, 'Não foi possível copiar.'); }
      });
    } else {
      try { document.execCommand('copy'); pronto(); } catch (_) { status(janela, 'Não foi possível copiar.'); }
    }
  }

  function selecionarTudo(janela) {
    const frame = janela.querySelector('iframe');
    try {
      frame?.contentWindow?.document?.execCommand('selectAll');
      status(janela, 'Página selecionada.');
    } catch (_) {
      status(janela, 'Seleção indisponível nesta página.');
    }
  }

  function localizarNaPagina(janela) {
    const frame = janela.querySelector('iframe');
    try {
      const alvo = frame?.contentDocument?.querySelector('input[type="search"], input[type="text"], textarea');
      if (alvo) {
        alvo.focus();
        alvo.select?.();
        status(janela, 'Campo de busca encontrado.');
      } else {
        status(janela, 'Esta página não tem campo de busca.');
      }
    } catch (_) {
      status(janela, 'Localizar indisponível nesta página.');
    }
  }

  function itensDoMenu(nome, janela) {
    const tipo = janela.dataset.tipo;
    if (tipo === 'pasta') {
      if (nome === 'Arquivo') return [
        { rotulo: 'Fechar', atalho: 'Alt+F4', acao: () => fecharJanela(janela) },
      ];
      if (nome === 'Exibir') return [
        { rotulo: 'Atualizar lista', atalho: 'F5', acao: () => status(janela, SITES.length + ' objetos') },
      ];
      if (nome === 'Ajuda') return [
        { rotulo: 'Sobre os sites da Mila', acao: () => dialogoSobre(janela) },
        { rotulo: 'Manual de comandos', acao: () => window.__milaShellApi?.abrirPagina?.('comandos') },
      ];
      return [];
    }

    if (nome === 'Arquivo') return [
      { rotulo: 'Nova janela de sites', acao: () => abrirPasta() },
      { rotulo: 'Abrir no YouTube', acao: () => abrirSite('youtube-2008') },
      { sep: true },
      { rotulo: 'Fechar', atalho: 'Alt+F4', acao: () => fecharJanela(janela) },
    ];
    if (nome === 'Editar') return [
      { rotulo: 'Copiar endereço', acao: () => copiarEndereco(janela) },
      { rotulo: 'Selecionar tudo', acao: () => selecionarTudo(janela) },
      { rotulo: 'Localizar na página', atalho: 'Ctrl+F', acao: () => localizarNaPagina(janela) },
    ];
    if (nome === 'Exibir') return [
      { rotulo: 'Atualizar', atalho: 'F5', acao: () => recarregar(janela) },
      { rotulo: janela.classList.contains('sem-status') ? 'Mostrar barra de status' : 'Ocultar barra de status', acao: () => janela.classList.toggle('sem-status') },
      { rotulo: janela.classList.contains('maximizada') ? 'Restaurar janela' : 'Tela inteira', acao: () => alternarMax(janela) },
    ];
    if (nome === 'Favoritos') return SITES.map((site) => ({
      rotulo: site.titulo,
      acao: () => abrirSite(site.id),
    }));
    if (nome === 'Ajuda') return [
      { rotulo: 'Sobre o Internet Explorer', acao: () => dialogoSobre(janela) },
      { rotulo: 'Sites da Mila', acao: () => abrirPasta() },
      { rotulo: 'Manual de comandos', acao: () => window.__milaShellApi?.abrirPagina?.('comandos') },
    ];
    return [];
  }

  function executarFerramenta(janela, ferramenta) {
    const frame = janela.querySelector('iframe');
    if (ferramenta === 'voltar') {
      try { frame?.contentWindow?.history.back(); status(janela, 'Voltando…'); } catch (_) { status(janela, 'Sem histórico.'); }
    }
    if (ferramenta === 'avancar') {
      try { frame?.contentWindow?.history.forward(); status(janela, 'Avançando…'); } catch (_) { status(janela, 'Sem histórico.'); }
    }
    if (ferramenta === 'parar') {
      try { frame?.contentWindow?.stop(); status(janela, 'Interrompido.'); } catch (_) { status(janela, 'Interrompido.'); }
    }
    if (ferramenta === 'atualizar' || ferramenta === 'ir') recarregar(janela);
    if (ferramenta === 'inicio') {
      const site = MAPA.get(janela.dataset.siteId);
      if (site) navegarJanela(janela, site, '');
    }
    if (ferramenta === 'favoritos') abrirPasta();
  }

  // ── Diálogo do sistema ────────────────────────────────────────────
  function dialogo(titulo, linhas) {
    if (dialogoAberto) return;
    const fundo = document.createElement('div');
    fundo.className = 'w98-dialogo-fundo';
    fundo.innerHTML = '<div class="w98-dialogo" role="dialog" aria-modal="true" aria-label="' + escapar(titulo) + '">'
      + '<div class="w98-barra"><span class="w98-titulo">' + escapar(titulo) + '</span></div>'
      + '<div class="w98-dialogo-corpo">'
      + '<img class="w98-dialogo-icone" src="' + ICONE('computer_explorer-3.png') + '" alt="" width="32" height="32">'
      + '<div>' + linhas.map((linha) => '<p>' + linha + '</p>').join('') + '</div>'
      + '</div>'
      + '<div class="w98-dialogo-botoes"><button type="button" class="w98-botao" data-w98-ok="1">OK</button></div>'
      + '</div>';
    document.body.appendChild(fundo);
    dialogoAberto = fundo;
    const ok = fundo.querySelector('[data-w98-ok]');
    ok.focus();
    const fechar = () => { fundo.remove(); dialogoAberto = null; };
    ok.addEventListener('click', fechar);
    fundo.addEventListener('click', (evento) => {
      if (evento.target === fundo) fechar();
    });
    fundo.addEventListener('keydown', (evento) => {
      if (evento.key === 'Escape' || evento.key === 'Enter') {
        evento.preventDefault();
        fechar();
      }
    });
    som();
  }

  function dialogoSobre(janela) {
    const site = MAPA.get(janela.dataset.siteId);
    const linhas = site
      ? [
        '<strong>' + escapar(site.titulo) + '</strong> · ' + escapar(site.epoca),
        'Recriação de época da interface da Mila. Não é um serviço oficial.',
        'A página roda dentro do Windows 98 com som, rolagem e links de verdade.',
      ]
      : [
        '<strong>Sites da Mila</strong>',
        'Dez recriações de época em janelas do Internet Explorer.',
        'Abra uma janela por site e deixe as outras abertas na barra de tarefas.',
      ];
    dialogo('Sobre', linhas);
  }

  // ── Eventos ───────────────────────────────────────────────────────
  function ligarEventos() {
    if (eventosLigados) return;
    eventosLigados = true;

    // O popup Visual abre janelas em vez de trocar o tema global no 98.
    document.addEventListener('click', (evento) => {
      if (temaAtual() !== 'win98') return;
      const opcao = evento.target.closest('#popup-grade .visual-opcao');
      if (!opcao) return;
      evento.preventDefault();
      evento.stopPropagation();
      const tema = opcao.dataset.visual;
      if (tema && tema !== 'win98') abrirSite(tema);
      $('#popup-fundo')?.click();
    }, true);

    document.addEventListener('click', (evento) => {
      if (temaAtual() !== 'win98') return;

      const site = evento.target.closest('[data-shell-site]');
      if (site) {
        evento.preventDefault();
        fecharMenuIniciar();
        abrirSite(site.dataset.shellSite, site.dataset.shellRota || '');
        return;
      }

      const janela = evento.target.closest('.w98-janela');
      if (!janela) {
        if (!evento.target.closest('.w98-dropdown')) fecharDropdown();
        return;
      }
      focar(janela);

      const retry = evento.target.closest('[data-w98-retry]');
      if (retry) {
        const carregando = janela.querySelector('.w98-carregando');
        if (carregando) carregando.hidden = true;
        recarregar(janela);
        return;
      }

      const controle = evento.target.closest('[data-w98]');
      if (controle) {
        evento.stopPropagation();
        const acao = controle.dataset.w98;
        if (acao === 'minimizar') minimizar(janela);
        if (acao === 'maximizar') alternarMax(janela);
        if (acao === 'fechar') fecharJanela(janela);
        return;
      }

      const menu = evento.target.closest('[data-w98-menu]');
      if (menu) {
        evento.stopPropagation();
        abrirDropdown(janela, menu, itensDoMenu(menu.dataset.w98Menu, janela));
        return;
      }

      const ferramenta = evento.target.closest('[data-w98-tool]');
      if (ferramenta) {
        evento.stopPropagation();
        executarFerramenta(janela, ferramenta.dataset.w98Tool);
        return;
      }
    });

    document.addEventListener('dblclick', (evento) => {
      if (temaAtual() !== 'win98') return;
      const barra = evento.target.closest('.w98-barra');
      if (!barra || evento.target.closest('button')) return;
      alternarMax(barra.closest('.w98-janela'));
    });

    // Música e Documentos abrem as skins equivalentes no shell.
    document.addEventListener('dblclick', (evento) => {
      if (temaAtual() !== 'win98') return;
      const icone = evento.target.closest('.icone-atalho');
      if (!icone) return;
      if (icone.dataset.icone !== 'musica' && icone.dataset.icone !== 'documentos') return;
      evento.preventDefault();
      evento.stopPropagation();
      som();
      abrirSite(icone.dataset.icone === 'musica' ? 'youtube-2008' : 'mediafire');
    }, true);

    document.addEventListener('keydown', (evento) => {
      if (temaAtual() !== 'win98') return;
      if (evento.key !== 'Enter' && evento.key !== ' ') return;
      const icone = evento.target.closest?.('.icone-atalho');
      if (!icone || (icone.dataset.icone !== 'musica' && icone.dataset.icone !== 'documentos')) return;
      evento.preventDefault();
      evento.stopImmediatePropagation();
      som();
      abrirSite(icone.dataset.icone === 'musica' ? 'youtube-2008' : 'mediafire');
    }, true);

    document.addEventListener('keydown', (evento) => {
      if (temaAtual() !== 'win98') return;
      if (evento.key === 'Escape') {
        fecharDropdown();
        fecharSubmenu();
        return;
      }
      if (evento.altKey && evento.key === 'F4') {
        if (!ativo) return;
        evento.preventDefault();
        fecharJanela(ativo);
        return;
      }
      if (evento.key === 'F5' && ativo && document.activeElement?.closest('.w98-janela')) {
        evento.preventDefault();
        recarregar(ativo);
      }
    });

    // Arrastar e redimensionar.
    let arraste = null;
    let redimensionamento = null;

    document.addEventListener('pointerdown', (evento) => {
      if (temaAtual() !== 'win98' || window.innerWidth <= 760) return;
      const janela = evento.target.closest('.w98-janela');
      if (!janela || janela.classList.contains('maximizada')) return;

      const alca = evento.target.closest('.w98-redimensionar');
      if (alca) {
        const r = janela.getBoundingClientRect();
        redimensionamento = { janela, x: evento.clientX, y: evento.clientY, w: r.width, h: r.height, esq: r.left, topo: r.top };
        janela.classList.add('redimensionando');
        evento.preventDefault();
        return;
      }

      const barra = evento.target.closest('.w98-barra');
      if (!barra || evento.target.closest('button')) return;
      const r = janela.getBoundingClientRect();
      arraste = { janela, dx: evento.clientX - r.left, dy: evento.clientY - r.top };
      janela.classList.add('arrastando');
      evento.preventDefault();
    });

    document.addEventListener('pointermove', (evento) => {
      if (arraste) {
        const janela = arraste.janela;
        const r = janela.getBoundingClientRect();
        const maxX = Math.max(0, window.innerWidth - r.width - 2);
        const maxY = Math.max(0, window.innerHeight - 28 - r.height - 2);
        janela.style.left = Math.max(0, Math.min(evento.clientX - arraste.dx, maxX)) + 'px';
        janela.style.top = Math.max(0, Math.min(evento.clientY - arraste.dy, maxY)) + 'px';
      }
      if (redimensionamento) {
        const item = redimensionamento;
        const largura = Math.max(320, Math.min(item.w + evento.clientX - item.x, window.innerWidth - item.esq - 2));
        const altura = Math.max(220, Math.min(item.h + evento.clientY - item.y, window.innerHeight - 28 - item.topo - 2));
        item.janela.style.width = largura + 'px';
        item.janela.style.height = altura + 'px';
      }
    });

    document.addEventListener('pointerup', () => {
      if (arraste) { arraste.janela.classList.remove('arrastando'); arraste = null; }
      if (redimensionamento) { redimensionamento.janela.classList.remove('redimensionando'); redimensionamento = null; }
    });

    document.addEventListener('click', (evento) => {
      if (temaAtual() !== 'win98') return;
      if (!evento.target.closest('#menu-iniciar') && !evento.target.closest('.iniciar')) fecharSubmenu();
    });

    $('.iniciar')?.addEventListener('click', fecharSubmenu);

    ligarCalendario();

    // Só aceita mensagens da própria origem do shell e de um iframe aberto por ele.
    // nosemgrep
    window.addEventListener('message', (evento) => {
      if (evento.origin !== ORIGEM_SEGURA) return;
      const dados = evento.data;
      if (!dados || dados.tipo !== 'mila-shell') return;
      const janela = $$('#shell98-root .w98-janela')
        .find((j) => j.querySelector('iframe')?.contentWindow === evento.source);
      if (!janela) return;
      if (dados.acao === 'fechar') {
        fecharJanela(janela);
        return;
      }
      if (dados.acao === 'navegou') {
        const site = MAPA.get(janela.dataset.siteId);
        const campo = janela.querySelector('.w98-endereco input');
        const caminho = String(dados.caminho || '/').replace(/^\/+|\/+$/g, '');
        janela.dataset.rota = caminho;
        if (site && campo) campo.value = enderecoDoSite(site, caminho);
        if (dados.titulo) {
          const alvo = janela.querySelector('.w98-titulo');
          alvo.textContent = tituloSemRepeticao(dados.titulo) + ' - Microsoft Internet Explorer';
          alvo.title = alvo.textContent;
        }
        return;
      }
      if (dados.acao === 'abrir-tema' && dados.tema) {
        fecharJanela(janela);
        if (dados.tema !== 'win98') {
          window.setTimeout(() => abrirSite(dados.tema), 170);
        }
      }
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) fecharDropdown();
    });

    let reencaixeTimer = null;
    window.addEventListener('resize', () => {
      window.clearTimeout(reencaixeTimer);
      reencaixeTimer = window.setTimeout(reencaixarJanelas, 120);
    });
  }

  // ── Ciclo de vida ─────────────────────────────────────────────────
  function ativar() {
    if (temaAtual() !== 'win98') return;
    document.documentElement.setAttribute('data-shell98', 'ativo');
    criarRoot().hidden = false;
    injetarIconeSites();
    injetarLauncher();
    enfeitarMenu();
    prepararPopup();
    injetarAtalhos();
    ligarEventos();
    const launcher = $('.w98-launcher');
    if (launcher) launcher.hidden = false;
    sincronizarTarefas();
    atualizarTarefasDepoisDoTema();
  }

  function atualizarTarefasDepoisDoTema() {
    window.setTimeout(() => {
      if (temaAtual() === 'win98') sincronizarTarefas();
    }, 60);
  }

  function desativar() {
    document.documentElement.removeAttribute('data-shell98');
    fecharDropdown();
    fecharSubmenu();
    if (dialogoAberto) { dialogoAberto.remove(); dialogoAberto = null; }
    if (root) {
      $$('.w98-janela', root).forEach((janela) => janela.remove());
      root.hidden = true;
    }
    const caixa = $('.tarefas-sites');
    if (caixa) caixa.replaceChildren();
    ativo = null;
    document.documentElement.classList.remove('w98-com-janela');
    const launcher = $('.w98-launcher');
    if (launcher) launcher.hidden = true;
    const barra = $('#w98-tarefas-mobile');
    if (barra) { barra.hidden = true; barra.replaceChildren(); }
    document.body.classList.remove('w98-janela-aberta');
    restaurarPopup();
  }

  function observarTema() {
    new MutationObserver(() => {
      if (temaAtual() === 'win98') ativar();
      else desativar();
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }

  function iniciar() {
    observarTema();
    if (temaAtual() === 'win98') ativar();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar, { once: true });
  } else {
    iniciar();
  }
})();
