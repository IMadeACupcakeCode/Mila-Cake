// web/public/app.js
// ── Mila · front-end ──────────────────────────────────────────────────
// Sem frameworks: navegação por páginas, visual aleatório a cada visita,
// troca secreta de plataforma + popup acessível,
// e dados vindos da API do bot (/api/...).

(() => {
  const PAGINAS_IDS = ['comandos', 'ranking', 'loja', 'carteira', 'pokemon', 'divulgar', 'criadora', 'referencias'];

  const ABAS_BASE = {
    comandos: 'Manual',
    ranking: 'Destaques',
    loja: 'Loja',
    carteira: 'Perfil',
    pokemon: 'Pokémon',
    divulgar: 'Divulgar',
    criadora: 'Criador',
    referencias: 'Sobre',
  };

  const TITULOS_BASE = {
    comandos: 'Manual de comandos',
    ranking: 'Ranking da doceria',
    loja: 'Loja da Mila',
    carteira: 'Carteira',
    pokemon: 'Pokémon',
    divulgar: 'Divulgar canais',
    criadora: 'Criador',
    referencias: 'Sobre a Mila',
  };

  const TEMA_BASE = {
    marca: 'Mila',
    subtitulo: 'Área de trabalho',
    titulo: 'Mila',
    corNavegador: '#3b5998',
    rodape: 'Mila · conectando',
    tituloRanking: 'Ranking da doceria',
    tituloLoja: 'Loja da Mila',
    tituloPerfil: 'Carteira',
    abas: ABAS_BASE,
    tituloPaginas: TITULOS_BASE,
  };

  // v2: 13 eras verificáveis. `tipo` separa skins de sistema (desktop/janela)
  // de skins de site (header próprio). `epoca` alimenta o selo de época no rodapé.
  const TEMAS = {
    win98: {
      ...TEMA_BASE, tipo: 'sistema', epoca: '1998', pronta: true,
      nome: 'Windows 98', cores: ['#008080', '#000080', '#c0c0c0', '#ffffff'],
      desc: 'Cinza 3D, barra de tarefas e janelas quadradas.',
      marca: 'Windows 98', subtitulo: 'Mila · Iniciar', titulo: 'Mila | Windows 98', corNavegador: '#000080',
      rodape: 'Mila · Windows 98',
      tituloRanking: 'Destaques do Sistema', tituloLoja: 'Painel de Controle', tituloPerfil: 'Meu Computador',
      abas: { ...ABAS_BASE, comandos: 'Manual', ranking: 'Destaques', loja: 'Loja', carteira: 'Perfil' },
      tituloPaginas: { ...TITULOS_BASE, comandos: 'Manual de comandos', ranking: 'Destaques do Sistema', loja: 'Painel de Controle', carteira: 'Meu Computador', criadora: 'Criador do Sistema', referencias: 'Sobre o Sistema' },
    },
    'google-1999': {
      ...TEMA_BASE, tipo: 'site', epoca: '1999', pronta: true,
      nome: 'Google 1999', cores: ['#ffffff', '#0000cc', '#008000', '#dddddd'],
      desc: 'Busca branca, logo colorido e SERP clássica.',
      marca: 'Google', subtitulo: 'Pesquisa a web', titulo: 'Google', corNavegador: '#ffffff',
      rodape: 'Google · 1999',
      abas: { ...ABAS_BASE, comandos: 'Pesquisar', ranking: 'Resultados' },
      tituloPaginas: { ...TITULOS_BASE, comandos: 'Google', ranking: 'Resultados da pesquisa', criadora: 'Sobre a Mila', referencias: 'Sobre a Mila' },
    },
    'youtube-2008': {
      ...TEMA_BASE, tipo: 'site', epoca: '2008', pronta: true,
      nome: 'YouTube 2008', cores: ['#ffffff', '#cc0000', '#666666', '#e5e5e5'],
      desc: 'Player cinza, cinco estrelas e Broadcast Yourself.',
      marca: 'YouTube', subtitulo: 'Broadcast Yourself', titulo: 'YouTube', corNavegador: '#ffffff',
      rodape: 'YouTube · 2008',
      abas: { ...ABAS_BASE, comandos: 'Vídeos', ranking: 'Most Viewed' },
      tituloPaginas: { ...TITULOS_BASE, comandos: 'Vídeos da Mila', ranking: 'Most Viewed', criadora: 'Canal da Mila', referencias: 'Sobre o canal' },
    },
    'twitter-2012': {
      ...TEMA_BASE, tipo: 'site', epoca: '2012', pronta: true,
      nome: 'Twitter 2012', cores: ['#4099ff', '#ffffff', '#8899a6', '#e1e8ed'],
      desc: 'Topo azul, timeline branca e 140 caracteres.',
      marca: 'Twitter', subtitulo: 'O que está acontecendo?', titulo: 'Twitter', corNavegador: '#4099ff',
      rodape: 'Twitter · 2012',
      abas: { ...ABAS_BASE, comandos: 'Início', ranking: 'Trending', divulgar: 'Divulgar' },
      tituloPaginas: { ...TITULOS_BASE, comandos: 'Início', ranking: 'Trending', divulgar: 'Divulgar', criadora: 'Perfil da Mila', referencias: 'Sobre a Mila' },
    },
    'pinterest-2012': {
      ...TEMA_BASE, tipo: 'site', epoca: '2012',
      nome: 'Pinterest 2012', cores: ['#ffffff', '#cb2027', '#7a7a7a', '#f0f0f0'],
      desc: 'Masonry, pins com Save e categorias à esquerda.',
      marca: 'Pinterest', subtitulo: 'Organize e compartilhe', titulo: 'Pinterest', corNavegador: '#ffffff',
      rodape: 'Pinterest · 2012',
      abas: { ...ABAS_BASE, comandos: 'Pins', ranking: 'Populares', loja: 'Loja' },
      tituloPaginas: { ...TITULOS_BASE, comandos: 'Pins da Mila', ranking: 'Pins populares', loja: 'Loja da Mila', criadora: 'Perfil da Mila', referencias: 'Sobre a Mila' },
    },
    'cn-2000s': {
      ...TEMA_BASE, tipo: 'site', epoca: '2006',
      nome: 'Cartoon Network', cores: ['#000000', '#ffffff', '#ffcc00', '#0000cc'],
      desc: 'Xadrez preto e branco, bordas amarelas e marquee.',
      marca: 'Cartoon Network', subtitulo: 'AGORA NO CN', titulo: 'Cartoon Network', corNavegador: '#000000',
      rodape: 'Cartoon Network · 2006',
      abas: { ...ABAS_BASE, comandos: 'Personagens', pokemon: 'Pokémon', ranking: 'Ranking' },
      tituloPaginas: { ...TITULOS_BASE, comandos: 'Personagens', pokemon: 'Pokémon', ranking: 'Ranking', criadora: 'Sobre a Mila', referencias: 'Sobre a Mila' },
    },
    tumblr: {
      ...TEMA_BASE, tipo: 'site', epoca: '2012', pronta: true,
      nome: 'Tumblr', cores: ['#36465d', '#00b8ff', '#dfe6f3', '#ffffff'],
      desc: 'Dashboard azul escuro, reblogs e notas.',
      marca: 'tumblr.', subtitulo: 'dashboard', titulo: 'Tumblr', corNavegador: '#36465d',
      rodape: 'tumblr. · 2012',
      abas: { ...ABAS_BASE, comandos: 'Dashboard', ranking: 'Destaques' },
      tituloPaginas: { ...TITULOS_BASE, comandos: 'Dashboard da Mila', ranking: 'Destaques do dashboard', loja: 'Loja', carteira: 'Perfil', criadora: 'Sobre o blog', referencias: 'Sobre o blog' },
    },
    facebook: {
      ...TEMA_BASE, tipo: 'site', epoca: '2012', pronta: true,
      nome: 'Facebook', cores: ['#3b5998', '#4e69a2', '#e9ebee', '#ffffff'],
      desc: 'Topo azul, mural e páginas da comunidade.',
      marca: 'facebook', subtitulo: 'Mila · Amigos', titulo: 'Facebook', corNavegador: '#3b5998',
      rodape: 'facebook · 2012',
      tituloPaginas: { ...TITULOS_BASE, comandos: 'Manual da Página', ranking: 'Pessoas em destaque', loja: 'Loja da Mila', carteira: 'Perfil', criadora: 'Página do Criador', referencias: 'Sobre a Página' },
    },
    friv: {
      ...TEMA_BASE, tipo: 'site', epoca: '2009',
      nome: 'Friv', cores: ['#ffffff', '#ff6600', '#33aa33', '#eeeeee'],
      desc: 'Portal de jogos com botões grandes e angulares.',
      marca: 'Friv', subtitulo: 'Jogos grátis', titulo: 'Friv', corNavegador: '#ffffff',
      rodape: 'Friv · 2009',
      abas: { ...ABAS_BASE, pokemon: 'Jogos', ranking: 'Populares' },
      tituloPaginas: { ...TITULOS_BASE, pokemon: 'Jogos da Mila', ranking: 'Jogos populares', criadora: 'Sobre a Mila', referencias: 'Sobre a Mila' },
    },
    mediafire: {
      ...TEMA_BASE, tipo: 'site', epoca: '2012',
      nome: 'MediaFire', cores: ['#168fd0', '#0877ba', '#e7f6ff', '#ffffff'],
      desc: 'Nuvem azul, lista de arquivos e download direto.',
      marca: 'MediaFire', subtitulo: 'Sua nuvem', titulo: 'MediaFire', corNavegador: '#168fd0',
      rodape: 'MediaFire · 2012',
      abas: { ...ABAS_BASE, comandos: 'Arquivos', carteira: 'Conta' },
      tituloPaginas: { ...TITULOS_BASE, comandos: 'Arquivos na nuvem', ranking: 'Destaques da nuvem', loja: 'Loja', carteira: 'Minha conta', criadora: 'Sobre o criador', referencias: 'Sobre o MediaFire' },
    },
    fourshared: {
      ...TEMA_BASE, tipo: 'site', epoca: '2012',
      nome: '4shared', cores: ['#2587c7', '#1769a5', '#e7f5ff', '#ffffff'],
      desc: 'Gerenciador azul com abas Arquivos e Áudio.',
      marca: '4shared', subtitulo: 'Seus arquivos', titulo: '4shared', corNavegador: '#2587c7',
      rodape: '4shared · 2012',
      abas: { ...ABAS_BASE, comandos: 'Meus arquivos', carteira: 'Conta' },
      tituloPaginas: { ...TITULOS_BASE, comandos: 'Meus arquivos', ranking: 'Destaques da conta', loja: 'Loja', carteira: 'Minha conta', criadora: 'Sobre o criador', referencias: 'Sobre o 4shared' },
    },
  };

  // Cópia da tela offline por skin. Cada linha tem a versão em PT-BR e em EN.
  // O texto segue a era ativa; nenhum som novo é inventado para estes estados.
  const OFFLINE_COPIAS = {
    win98: {
      barra: 'Erro de rede', tituloPt: 'Mila não responde', tituloEn: 'Mila is not responding',
      codigoPt: 'CONEXÃO INTERROMPIDA', codigoEn: 'CONNECTION LOST', codigoNum: 'ERR_0x4D49',
      descPt: 'O Windows 98 não encontrou o servidor da Mila. Verifique a conexão e tente novamente.',
      descEn: "Windows 98 could not find Mila's server. Check the connection and try again.",
      statusPt: 'REDE INDISPONÍVEL', statusEn: 'NETWORK UNAVAILABLE',
      botaoPt: 'Tentar novamente', botaoEn: 'Try again',
      rodapePt: 'A janela fecha quando a conexão volta.', rodapeEn: 'The window closes when the connection returns.',
    },
    'google-1999': {
      barra: 'Google', tituloPt: 'Não foi possível encontrar a Mila', tituloEn: 'Mila could not be found',
      codigoPt: 'PESQUISA SEM RESPOSTA', codigoEn: 'SEARCH UNAVAILABLE', codigoNum: 'ERR_0x4D49',
      descPt: 'A busca não recebeu resposta do servidor da Mila.',
      descEn: "The search received no response from Mila's server.",
      statusPt: 'AGUARDANDO SERVIDOR', statusEn: 'WAITING FOR SERVER',
      botaoPt: 'Pesquisar novamente', botaoEn: 'Search again',
      rodapePt: 'Tente outra vez quando o servidor responder.', rodapeEn: 'Try again when the server responds.',
    },
    'youtube-2008': {
      barra: 'YouTube', tituloPt: 'Este vídeo não está disponível', tituloEn: 'This video is unavailable',
      codigoPt: 'SINAL PERDIDO', codigoEn: 'SIGNAL LOST', codigoNum: 'ERR_0x4D49',
      descPt: 'O player não conseguiu carregar o vídeo da Mila.',
      descEn: "The player could not load Mila's video.",
      statusPt: 'AGUARDANDO VÍDEO', statusEn: 'WAITING FOR VIDEO',
      botaoPt: 'Tentar novamente', botaoEn: 'Try again',
      rodapePt: 'O vídeo volta quando o servidor responde.', rodapeEn: 'The video returns when the server responds.',
    },
    'twitter-2012': {
      barra: 'Twitter', tituloPt: 'Mila não está na timeline', tituloEn: 'Mila is not on the timeline',
      codigoPt: 'FALHA AO CARREGAR', codigoEn: 'FAILED TO LOAD', codigoNum: 'ERR_0x4D49',
      descPt: 'A timeline não respondeu.', descEn: 'The timeline did not respond.',
      statusPt: 'ATUALIZANDO', statusEn: 'UPDATING',
      botaoPt: 'Atualizar', botaoEn: 'Refresh',
      rodapePt: 'A timeline volta quando a conexão retorna.', rodapeEn: 'The timeline returns when the connection returns.',
    },
    'pinterest-2012': {
      barra: 'Pinterest', tituloPt: 'Não foi possível carregar os pins', tituloEn: 'Pins could not be loaded',
      codigoPt: 'PINS INDISPONÍVEIS', codigoEn: 'PINS UNAVAILABLE', codigoNum: 'ERR_0x4D49',
      descPt: 'Os pins da Mila não carregaram.', descEn: "Mila's pins did not load.",
      statusPt: 'AGUARDANDO PINS', statusEn: 'WAITING FOR PINS',
      botaoPt: 'Tentar novamente', botaoEn: 'Try again',
      rodapePt: 'Os pins voltam quando o servidor responde.', rodapeEn: 'The pins return when the server responds.',
    },
    'cn-2000s': {
      barra: 'CARTOON NETWORK', tituloPt: 'SINAL PERDIDO', tituloEn: 'SIGNAL LOST',
      codigoPt: 'ERRO', codigoEn: 'ERROR', codigoNum: '0x4D49',
      descPt: 'A transmissão da Mila saiu do ar. Tente de novo.',
      descEn: "Mila's broadcast went off the air. Try again.",
      statusPt: 'AGUARDANDO SINAL', statusEn: 'WAITING FOR SIGNAL',
      botaoPt: 'TENTAR DE NOVO', botaoEn: 'TRY AGAIN',
      rodapePt: 'O sinal volta automaticamente.', rodapeEn: 'The signal returns automatically.',
    },
    tumblr: {
      barra: 'tumblr.', tituloPt: 'Falha ao carregar o blog', tituloEn: 'Could not load the blog',
      codigoPt: 'POSTAGEM INDISPONÍVEL', codigoEn: 'POST UNAVAILABLE', codigoNum: 'ERR_0x4D49',
      descPt: 'O blog da Mila não respondeu.', descEn: "Mila's blog did not respond.",
      statusPt: 'TENTANDO NOVAMENTE', statusEn: 'RETRYING',
      botaoPt: 'Tentar novamente', botaoEn: 'Try again',
      rodapePt: 'O blog volta quando a conexão retorna.', rodapeEn: 'The blog returns when the connection returns.',
    },
    facebook: {
      barra: 'facebook', tituloPt: 'Mila não está disponível', tituloEn: 'Mila is unavailable',
      codigoPt: 'FALHA DE CONEXÃO', codigoEn: 'CONNECTION FAILURE', codigoNum: 'ERR_0x4D49',
      descPt: 'Não foi possível carregar a página da Mila.', descEn: "Mila's page could not be loaded.",
      statusPt: 'SEM CONEXÃO', statusEn: 'NO CONNECTION',
      botaoPt: 'Tentar novamente', botaoEn: 'Try again',
      rodapePt: 'A página recarrega quando o servidor responde.', rodapeEn: 'The page reloads when the server responds.',
    },
    friv: {
      barra: 'friv', tituloPt: 'Jogo indisponível', tituloEn: 'Game unavailable',
      codigoPt: 'FALHA AO CARREGAR', codigoEn: 'FAILED TO LOAD', codigoNum: 'ERR_0x4D49',
      descPt: 'O jogo da Mila não carregou.', descEn: "Mila's game did not load.",
      statusPt: 'SEM CONEXÃO', statusEn: 'NO CONNECTION',
      botaoPt: 'JOGAR DE NOVO', botaoEn: 'PLAY AGAIN',
      rodapePt: 'Volte quando o servidor responder.', rodapeEn: 'Come back when the server responds.',
    },
    mediafire: {
      barra: 'MediaFire', tituloPt: 'Arquivo indisponível', tituloEn: 'File unavailable',
      codigoPt: 'SERVIDOR FORA DO AR', codigoEn: 'SERVER DOWN', codigoNum: 'ERR_0x4D49',
      descPt: 'O servidor de arquivos não respondeu.', descEn: 'The file server did not respond.',
      statusPt: 'AGUARDANDO SERVIDOR', statusEn: 'WAITING FOR SERVER',
      botaoPt: 'Verificar novamente', botaoEn: 'Check again',
      rodapePt: 'A lista volta quando o servidor responde.', rodapeEn: 'The list returns when the server responds.',
    },
    fourshared: {
      barra: '4shared', tituloPt: 'Arquivo indisponível', tituloEn: 'File unavailable',
      codigoPt: 'SERVIDOR FORA DO AR', codigoEn: 'SERVER DOWN', codigoNum: 'ERR_0x4D49',
      descPt: 'O servidor de arquivos não respondeu.', descEn: 'The file server did not respond.',
      statusPt: 'AGUARDANDO SERVIDOR', statusEn: 'WAITING FOR SERVER',
      botaoPt: 'Verificar novamente', botaoEn: 'Check again',
      rodapePt: 'A lista volta quando o servidor responde.', rodapeEn: 'The list returns when the server responds.',
    },
  };

  // Duas aberturas por era. Os pares vêm das páginas capturadas com REA:
  // login/cadastro, busca/resultados, pins, timeline e portais de jogos.
  const ABERTURAS = {
    win98: [
      { rotulo: 'Área de trabalho desenhada', marca: 'Windows 98', sub: 'Área de trabalho', linhas: ['Meu Computador', 'Mila-Cake', 'Lixeira'], estilo: 'desktop' },
      { rotulo: 'Janela cinza abrindo', marca: 'Manual de comandos', sub: 'Windows 98', linhas: ['Arquivo  Editar  Exibir', '▣  ▢  ✕', 'Pronto'], estilo: 'janela' },
    ],
    'google-1999': [
      { rotulo: 'Logo e busca', marca: 'Google', sub: 'Pesquisa a web', linhas: ['Pesquisa Google', 'Estou com sorte'], estilo: 'busca' },
      { rotulo: 'Resultados em linhas', marca: 'Resultados da pesquisa', sub: 'google', linhas: ['1. Manual de comandos', '2. Ranking da doceria', '3. Loja da Mila'], estilo: 'resultados' },
    ],
    'youtube-2008': [
      { rotulo: 'Player cinza', marca: 'YouTube', sub: 'Broadcast Yourself', linhas: ['Mila Cake — manual em vídeo', '5 estrelas · Inscrever-se'], estilo: 'player' },
      { rotulo: 'Miniaturas em grade', marca: 'Most Viewed', sub: 'YouTube', linhas: ['Mila', 'Comandos', 'Ranking'], estilo: 'grade' },
    ],
    'twitter-2012': [
      { rotulo: 'Cartão de boas-vindas', marca: 'Twitter', sub: 'Sign in to Twitter', linhas: ['Email or username', 'Password', 'Sign in'], estilo: 'login' },
      { rotulo: 'Formulário de cadastro', marca: 'Twitter', sub: 'Join Twitter today', linhas: ['Full name', 'Email', 'Sign up'], estilo: 'cadastro' },
    ],
    'pinterest-2012': [
      { rotulo: 'Cabeçalho vermelho', marca: 'Pinterest', sub: 'Organize e compartilhe', linhas: ['Buscar pins', 'Salvar', 'Categorias'], estilo: 'cabecalho' },
      { rotulo: 'Pins em colunas', marca: 'Pins populares', sub: 'Pinterest', linhas: ['Bolo', 'Doces', 'Mesa', 'Presentes'], estilo: 'colunas' },
    ],
    'cn-2000s': [
      { rotulo: 'Xadrez e faixa amarela', marca: 'Cartoon Network', sub: 'AGORA NO CN', linhas: ['Desenhos', 'Jogos', 'Novos episódios'], estilo: 'xadrez' },
      { rotulo: 'Esteira de programação', marca: 'Agora no CN', sub: 'Cartoon Network', linhas: ['Escolha um desenho', 'Próximos episódios', 'Voltar já'], estilo: 'esteira' },
    ],
    tumblr: [
      { rotulo: 'Dashboard azul', marca: 'tumblr.', sub: 'dashboard', linhas: ['Mila', 'Seguir', 'Reblogar'], estilo: 'dashboard' },
      { rotulo: 'Posts em cascata', marca: 'tumblr.', sub: 'notas', linhas: ['12 notas', 'Curtir', 'Reblogar'], estilo: 'posts' },
    ],
    facebook: [
      { rotulo: 'Cartão de login', marca: 'facebook', sub: 'Conecte-se e compartilhe', linhas: ['Email or Phone', 'Password', 'Log In', 'Keep me logged in'], estilo: 'login' },
      { rotulo: 'Painel de cadastro', marca: 'facebook', sub: "It's free and always will be.", linhas: ['First Name', 'Last Name', 'Sign Up'], estilo: 'cadastro' },
    ],
    friv: [
      { rotulo: 'Grade de jogos', marca: 'Friv', sub: 'Jogos grátis', linhas: ['Jogo 01', 'Jogo 02', 'Jogo 03'], estilo: 'grade' },
      { rotulo: 'Faixa do portal', marca: 'Friv', sub: 'Novos jogos', linhas: ['Jogar agora', 'Mais jogos', 'Populares'], estilo: 'faixa' },
    ],
    mediafire: [
      { rotulo: 'Linhas de arquivos', marca: 'MediaFire', sub: 'Seus arquivos', linhas: ['mila-manual.txt', 'mila-icone.png', 'Download'], estilo: 'arquivos' },
      { rotulo: 'Faixa da nuvem', marca: 'MediaFire', sub: 'Sua nuvem', linhas: ['Enviar arquivos', 'Nova pasta', 'Compartilhar'], estilo: 'nuvem' },
    ],
    fourshared: [
      { rotulo: 'Abas de arquivos', marca: '4shared', sub: 'Seus arquivos', linhas: ['Files', 'Video', 'Music', 'Photo'], estilo: 'abas' },
      { rotulo: 'Lista de compartilhados', marca: '4shared', sub: 'Compartilhados', linhas: ['mila-manual.txt', 'mila-economia.png', 'Baixar'], estilo: 'lista' },
    ],
  };
  window.__milaAberturas = Object.fromEntries(
    Object.entries(ABERTURAS).map(([id, pares]) => [id, pares.map((par) => par.rotulo)])
  );

  // ── Conteúdo das páginas sociais (Facebook 2012 / Twitter 2012) ────
  // Memes da época entram como publicações da conta, sem ficha técnica.
  const SOCIAL_MEMES = [
    {
      id: 'keyboard-cat', img: './assets/img/memes/keyboard-cat.jpg',
      legenda: 'quando o gato pisa no teclado e acerta o comando de música de primeira',
      quando: '2 horas atrás', curtidas: 1284,
      comentarios: [
        { autor: 'ACupcakeCat', texto: 'Ele acertou mais rápido que eu.' },
        { autor: 'Loritta fan', texto: 'coloca ele no comando do servidor' },
      ],
    },
    {
      id: 'sneezing-panda', img: './assets/img/memes/sneezing-panda.jpg',
      legenda: 'eu tentando lembrar se o prefixo era $ ou /',
      quando: '4 horas atrás', curtidas: 962,
      comentarios: [
        { autor: 'Mila Cake', texto: 'Os dois funcionam. O difícil é lembrar o resto.' },
        { autor: 'doceria', texto: 'eu digitando $manual dez vezes' },
      ],
    },
    {
      id: 'trololo', img: './assets/img/memes/trololo.jpg',
      legenda: 'aula de como usar o /codex',
      quando: '6 horas atrás', curtidas: 748,
      comentarios: [
        { autor: 'ACupcakeCat', texto: 'A melhor forma de ver a lista inteira.' },
      ],
    },
    {
      id: 'rickroll', img: './assets/img/memes/rickroll.jpg',
      legenda: 'link do tutorial de música que o Criador mandou no chat',
      quando: '8 horas atrás', curtidas: 1502,
      comentarios: [
        { autor: 'Loritta fan', texto: 'eu clicando sem ler de novo' },
        { autor: 'doceria', texto: 'never gonna give you up' },
      ],
    },
    {
      id: 'chocolate-rain', img: './assets/img/memes/chocolate-rain.jpg',
      legenda: 'quando a chuva de açúcares finalmente chega',
      quando: '10 horas atrás', curtidas: 2011,
      comentarios: [
        { autor: 'doceria', texto: 'chove açúcar na minha conta' },
      ],
    },
    {
      id: 'charlie', img: './assets/img/memes/charlie.jpg',
      legenda: 'eu voltando no site depois de três meses',
      quando: '12 horas atrás', curtidas: 654,
      comentarios: [
        { autor: 'Mila Cake', texto: 'Bem-vindo de volta. O manual continua aqui.' },
      ],
    },
    {
      id: 'dancing-baby', img: './assets/img/memes/dancing-baby.gif',
      legenda: 'quando alguém sobe no ranking de açúcares',
      quando: '1 dia atrás', curtidas: 1733,
      comentarios: [
        { autor: 'doceria', texto: 'dançando igual' },
        { autor: 'ACupcakeCat', texto: 'o ranking não mente' },
      ],
    },
    {
      id: 'evolution-of-dance', img: './assets/img/memes/evolution-of-dance.jpg',
      legenda: 'a evolução do comando de dança',
      quando: '1 dia atrás', curtidas: 899,
      comentarios: [
        { autor: 'Loritta fan', texto: 'falta o passo do /codex' },
      ],
    },
  ];

  // Tema padrão: Windows 98
  const TEMA_PADRAO = 'win98';

  // O shell do Windows 98 embute cada skin num iframe com ?embed=win98.
  const EMBED_SHELL = document.documentElement.getAttribute('data-embed') || '';

  // Exposto para testes offline e para depuração no console.
  window.__milaTemas = TEMAS;
  window.__milaShellApi = {
    abrirPagina,
    abrirPopup,
    temaAtual: () => estado.tema,
  };
  const VALOR_CRIADOR = `+${'9'.repeat(30)}`;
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
    tema: TEMA_PADRAO,
    ranking: 'money',
    perfilAtual: null,
    popupAberto: false,
    trocando: false,
    focoAnterior: null,
    pokemonPainel: 'manual',
    pokemonRanking: 'global',
    pokemonUsername: '',
    pokemonServidores: null,
    onlineAnterior: null,
    offlineVisivel: false,
    carregandoTimer: null,
    aberturaTimer: null,
    aberturaAtiva: false,
    janelasAbertas: new Set(['comandos']),
    tarefaMinimizada: null,
    paginaComandos: 0,
    youtubeLimite: 20,
    socialFiltro: 'tudo',
  };

  // ── Sons do tema ───────────────────────────────────
  const Som = {
    ligar: () => window.Sfx?.init?.(),
    tocar: (evento) => window.Sfx?.tocar?.(evento),
    definirTema: (id) => window.Sfx?.definirTema?.(id),
    alternar: () => window.Sfx?.alternar?.(),
    avisarInicioTema: () => window.Sfx?.avisarInicioTema?.(),
    estaLigado: () => window.Sfx?.estaLigado?.() ?? true,
  };

  // ── Utilidades ─────────────────────────────────────────────────────
  const numero = (n) => Number(n || 0).toLocaleString('pt-BR');

  let hackTocando = false;

  function tocarAudioHack() {
    if (hackTocando) return;
    hackTocando = true;
    Som.tocar('easter.hack');
    const status = $('#hack-audio-status');
    if (status) status.textContent = 'Sinal interceptado.';
    window.setTimeout(() => { hackTocando = false; }, 1600);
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

  const EMOJIS = /[\p{Extended_Pictographic}\u2600-\u27BF\uFE0F]/gu;

  function limparEmojis(texto) {
    return String(texto ?? '')
      .replace(EMOJIS, '')
      .replace(/\s{2,}/g, ' ')
      .trim();
  }

  function semEmojis(valor) {
    if (typeof valor === 'string') return limparEmojis(valor);
    if (Array.isArray(valor)) return valor.map(semEmojis);
    if (valor && typeof valor === 'object') {
      const copia = {};
      Object.keys(valor).forEach((chave) => { copia[chave] = semEmojis(valor[chave]); });
      return copia;
    }
    return valor;
  }

  async function buscarJson(url) {
    const resposta = await fetch(url, { headers: { Accept: 'application/json' } });
    const dados = semEmojis(await resposta.json());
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
    const identidade = TEMAS[estado.tema] || TEMAS[TEMA_PADRAO];
    const tituloPagina = identidade.tituloPaginas?.[pagina]
      || $(`#pagina-${pagina} h1`)?.textContent?.trim();
    document.title = tituloPagina
      ? `${tituloPagina} | ${identidade.marca}`
      : identidade.titulo;
  }

  function atualizarFavicon(identidade) {
    const cor = identidade.corNavegador || '#3b5998';
    const letra = (identidade.marca || 'M').slice(0, 1).toUpperCase();
    const raio = identidade.tipo === 'sistema' ? 0 : 14;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">`
      + `<rect width="64" height="64" rx="${raio}" fill="${cor}"/>`
      + `<text x="32" y="46" font-size="38" font-family="Arial" font-weight="bold" text-anchor="middle" fill="${cor === '#ffffff' ? '#000' : '#fff'}">${letra}</text></svg>`;
    const link = $('link[rel="icon"]');
    if (link) link.setAttribute('href', `data:image/svg+xml,${encodeURIComponent(svg)}`);
  }

  function atualizarOffline() {
    const copia = OFFLINE_COPIAS[estado.tema] || OFFLINE_COPIAS[TEMA_PADRAO];
    const campos = {
      '#falha-barra-titulo': copia.barra,
      '#falha-codigo-pt': copia.codigoPt,
      '#falha-codigo-en': copia.codigoEn,
      '#falha-codigo-num': copia.codigoNum,
      '#falha-titulo-pt': copia.tituloPt,
      '#falha-titulo-en': copia.tituloEn,
      '#falha-descricao': copia.descPt,
      '#falha-status-pt': copia.statusPt,
      '#falha-status-en': copia.statusEn,
      '#falha-botao-pt': copia.botaoPt,
      '#falha-botao-en': copia.botaoEn,
      '#falha-rodape': copia.rodapePt,
    };
    Object.entries(campos).forEach(([seletor, valor]) => {
      const no = $(seletor);
      if (no) no.textContent = valor;
    });
    const descricaoEn = $('#falha-descricao-en');
    if (descricaoEn) descricaoEn.textContent = copia.descEn;
    const rodapeEn = $('#falha-rodape-en');
    if (rodapeEn) rodapeEn.textContent = copia.rodapeEn;
  }

  function alternarTelaIndisponivel(visivel) {
    const tela = $('#tela-indisponivel');
    if (!tela) return;
    if (estado.offlineVisivel === visivel) return;
    estado.offlineVisivel = visivel;
    tela.hidden = !visivel;
    document.body.classList.toggle('bot-indisponivel', visivel);
    if (visivel) {
      $('#tentar-reconectar')?.focus({ preventScroll: true });
    } else if (tela.contains(document.activeElement)) {
      $('.skip-link')?.focus({ preventScroll: true });
    }
  }

  // ── Visuais (temas) ────────────────────────────────────────────────
  function aplicarTemaCore(id) {
    const tema = temaValido(id) ? id : TEMA_PADRAO;
    if (!temaValido(id)) {
      console.warn(`[Mila] Skin "${id}" não existe em TEMAS — usando fallback "${TEMA_PADRAO}"`);
    }
    estado.tema = tema;
    if (!EMBED_SHELL) {
      try { localStorage.setItem('mila-tema', tema); } catch (_) { /* modo privado */ }
    }
    document.documentElement.setAttribute('data-theme', tema);
    Som.definirTema(tema);
    atualizarOffline();
    atualizarHudEra(tema);
    const identidade = TEMAS[tema];
    const padrao = TEMAS[TEMA_PADRAO]; // fallback base para rótulos
    $('#marca-nome')?.replaceChildren(document.createTextNode(identidade.marca));
    $('#marca-sub')?.replaceChildren(document.createTextNode(identidade.subtitulo));
    $('#titulo-ranking')?.replaceChildren(document.createTextNode(identidade.tituloRanking));
    $('#titulo-loja')?.replaceChildren(document.createTextNode(identidade.tituloLoja));
    $('#titulo-perfil')?.replaceChildren(document.createTextNode(identidade.tituloPerfil));
    $('#theme-color')?.setAttribute('content', identidade.corNavegador);
    atualizarFavicon(identidade);
    prepararChromeSistema(tema);
    prepararChromeSite(tema);
    if (catalogoComandos.length) renderizarComandos();
    sincronizarTarefas();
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
    if (EMBED_SHELL) {
      if (novoId === estado.tema) return;
      try {
        window.parent?.postMessage(
          { tipo: 'mila-shell', acao: 'abrir-tema', tema: novoId },
          window.location.origin,
        );
      } catch (_) { /* aberto fora do shell */ }
      return;
    }
    if (novoId === estado.tema) { fecharPopup(true); return; }
    if (estado.trocando) return;
    const de = estado.tema;
    const para = novoId;
    const reduzido = movimentoReduzido();
    if (!comTransicao || reduzido) {
      aplicarTemaCore(para);
      revelarTema(para);
      fecharPopup(true);
      return;
    }

    estado.trocando = true;
    document.body.classList.add(`saindo-${de}`);
    setTimeout(() => {
      document.body.classList.remove(`saindo-${de}`);
      aplicarTemaCore(para);
      revelarTema(para);
      document.body.classList.add(`entrando-${para}`);
      setTimeout(() => {
        document.body.classList.remove(`entrando-${para}`);
        estado.trocando = false;
      }, 540);
    }, 260);
    fecharPopup(true);
  }

  // ── Popup de troca de visual ───────────────────────────────────────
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

  const GRUPOS_VISUAIS = [
    { rotulo: 'Área de trabalho', ids: ['win98'] },
    { rotulo: 'Web clássica', ids: ['google-1999', 'youtube-2008', 'twitter-2012', 'pinterest-2012'] },
    { rotulo: 'Portais e comunidades', ids: ['cn-2000s', 'tumblr', 'facebook', 'friv'] },
    { rotulo: 'Arquivos', ids: ['mediafire', 'fourshared'] },
  ];

  function montarPopup() {
    const grade = $('#popup-grade');
    if (!grade) return;

    // O seletor mostra só skins prontas. As demais continuam em TEMAS e podem
    // ser abertas direto por ?theme=<id> durante o desenvolvimento.
    grade.innerHTML = GRUPOS_VISUAIS.map((grupo) => {
      const botoes = grupo.ids.filter((id) => temaValido(id) && TEMAS[id].pronta).map((id) => {
        const tema = TEMAS[id];
        const ativo = id === estado.tema;
        return `
          <button class="visual-opcao" type="button" data-visual="${escapar(id)}" aria-pressed="${ativo}" data-tipo="${tema.tipo}">
            <span class="visual-epoca" aria-hidden="true">${tema.epoca}</span>
            <strong>${escapar(tema.nome)}</strong>
          </button>
        `;
      }).join('');
      return botoes ? `<div class="visual-grupo"><h3>${escapar(grupo.rotulo)}</h3><div class="visual-grade">${botoes}</div></div>` : '';
    }).join('');

    grade.querySelectorAll('.visual-opcao').forEach((btn) => {
      btn.addEventListener('click', () => {
        const novoTema = btn.dataset.visual;
        if (novoTema !== estado.tema) trocarTema(novoTema);
      });
    });
  }

  function ligarPopup() {
    montarPopup();
    $('#popup-fundo')?.addEventListener('click', () => fecharPopup(true));
    $('#popup-fechar')?.addEventListener('click', () => fecharPopup(true));
    $('#botao-secreto')?.addEventListener('click', abrirPopup);
  }

  // ── Ferramentas da era sobrevivente ────────────────────────────────
  function lerHud(chave, padrao) {
    try {
      const valor = localStorage.getItem(chave);
      return valor === null ? padrao : JSON.parse(valor);
    } catch (_) {
      return padrao;
    }
  }

  function gravarHud(chave, valor) {
    try { localStorage.setItem(chave, JSON.stringify(valor)); } catch (_) { /* modo privado */ }
  }

  function hudFacebook() {
    const curtido = Boolean(lerHud('mila.hud.fb.liked', false));
    const comentarios = Number(lerHud('mila.hud.fb.comments', 0));
    return `
      <div class="hud-topo"><strong>facebook</strong><span>Mila</span></div>
      <div class="hud-corpo">
        <p class="hud-titulo">Manual · <span lang="en">Handbook</span></p>
        <form class="hud-form" data-era-form="fb-pergunta">
          <label class="sr-only" for="hud-fb-pergunta">Perguntar sobre um comando</label>
          <input id="hud-fb-pergunta" type="search" placeholder="Pergunte sobre um comando" autocomplete="off">
          <button type="submit">Enviar</button>
        </form>
        <div class="hud-log" role="log" aria-live="polite"><p>Digite o nome de um comando.</p></div>
        <div class="hud-acoes">
          <button type="button" data-era-acao="fb-like" aria-pressed="${curtido}">${curtido ? ' ' : ''}Curtir · <span lang="en">Like</span></button>
          <span class="hud-contagem">${comentarios} ${comentarios === 1 ? 'comentário' : 'comentários'}</span>
        </div>
        <form class="hud-form" data-era-form="fb-comentario">
          <label class="sr-only" for="hud-fb-comentario">Escrever comentário</label>
          <input id="hud-fb-comentario" type="text" placeholder="Escrever comentário" autocomplete="off">
          <button type="submit">Comentar</button>
        </form>
      </div>`;
  }

  function hudTumblr() {
    const curtidas = Number(lerHud('mila.hud.tb.likes', 0));
    const reblogs = Number(lerHud('mila.hud.tb.reblogs', 0));
    return `
      <div class="hud-topo"><strong>tumblr.</strong><span>dashboard</span></div>
      <div class="hud-corpo">
        <p class="hud-titulo">Painel · <span lang="en">Dashboard</span></p>
        <p class="hud-notas"><span data-hud-contador="${curtidas + reblogs}">${curtidas + reblogs}</span> notas</p>
        <div class="hud-acoes">
          <button type="button" data-era-acao="tb-like"> Curtir · <span lang="en">Like</span></button>
          <button type="button" data-era-acao="tb-reblog">Reblogar · <span lang="en">Reblog</span></button>
        </div>
        <p class="hud-ajuda">Curtidas: ${curtidas} · Reblogs: ${reblogs}</p>
      </div>`;
  }

  function hudGoogle() {
    return `
      <div class="hud-topo"><strong>Google</strong><span class="hud-logo-letras"><i>G</i><i>o</i><i>o</i><i>g</i><i>l</i><i>e</i></span></div>
      <div class="hud-corpo">
        <form class="hud-form hud-form-google" data-era-form="go-busca">
          <label class="sr-only" for="hud-go-busca">Pesquisar comandos no Google</label>
          <input id="hud-go-busca" type="text" name="q" autocomplete="off">
          <button type="submit">Pesquisa Google</button>
          <button type="submit" data-era-acao="go-sorte">Estou com sorte</button>
          <button type="button" data-era-acao="era-skin" data-era-skin="win98">Skin Win98</button>
        </form>
        <div class="hud-log hud-serp" role="log" aria-live="polite"><p>Digite um comando e pressione Pesquisa Google.</p></div>
      </div>`;
  }

  function hudYoutube() {
    const inscrito = Boolean(lerHud('mila.hud.yt.subscribed', false));
    const estrelas = Number(lerHud('mila.hud.yt.stars', 0));
    return `
      <div class="hud-topo"><strong class="hud-yt-logo">YouTube</strong><span>Broadcast Yourself</span></div>
      <div class="hud-corpo">
        <div class="hud-player" role="img" aria-label="Player de vídeo da Mila">
          <button type="button" data-era-acao="yt-play" aria-label="Reproduzir vídeo"></button>
        </div>
        <p class="hud-titulo">Mila Cake — manual em vídeo</p>
        <div class="hud-acoes">
          <button type="button" data-era-acao="yt-star" data-estrela="1" aria-label="1 estrela"></button>
          <button type="button" data-era-acao="yt-star" data-estrela="2" aria-label="2 estrelas"></button>
          <button type="button" data-era-acao="yt-star" data-estrela="3" aria-label="3 estrelas"></button>
          <button type="button" data-era-acao="yt-star" data-estrela="4" aria-label="4 estrelas"></button>
          <button type="button" data-era-acao="yt-star" data-estrela="5" aria-label="5 estrelas"></button>
          <span class="hud-contagem" data-avaliacao="${estrelas}">${estrelas} de 5</span>
        </div>
        <button type="button" data-era-acao="yt-sub" aria-pressed="${inscrito}">${inscrito ? 'Inscrito' : 'Inscrever-se'}</button>
      </div>`;
  }

  function hudTwitter() {
    return `
      <div class="hud-topo"><strong>Twitter</strong><span>O que está acontecendo?</span></div>
      <div class="hud-corpo">
        <form class="hud-form hud-form-tw" data-era-form="tw-tweet">
          <label class="sr-only" for="hud-tw-tweet">Escrever um tweet</label>
          <textarea id="hud-tw-tweet" rows="2" maxlength="140" placeholder="O que está acontecendo?"></textarea>
          <span class="hud-contador" data-contador="140">140</span>
          <button type="submit">Tweet</button>
        </form>
        <div class="hud-log" role="log" aria-live="polite"><p>Novidades da Mila aparecem aqui.</p></div>
        <button type="button" data-era-acao="tw-follow" aria-pressed="false">Seguir</button>
      </div>`;
  }

  function hudPinterest() {
    const pins = Object.entries(categoriasComandos).slice(0, 8).map(([id, categoria]) =>
      `<button class="hud-pin" type="button" data-era-acao="pi-pin" data-categoria="${escapar(id)}">
         <span class="hud-pin-foto"></span><span>${escapar(categoria.nome)}</span>
       </button>`
    ).join('');
    return `
      <div class="hud-topo"><strong class="hud-pi-logo">Pinterest</strong><span>Organize e compartilhe</span></div>
      <div class="hud-corpo">
        <form class="hud-form" data-era-form="pi-busca">
          <label class="sr-only" for="hud-pi-busca">Buscar pins</label>
          <input id="hud-pi-busca" type="search" placeholder="Buscar pins" autocomplete="off">
        </form>
        <div class="hud-pins">${pins}</div>
      </div>`;
  }

  function hudCn() {
    return `
      <div class="hud-topo"><strong class="hud-cn-logo">Cartoon Network</strong><span>AGORA NO CN</span></div>
      <div class="hud-corpo">
        <marquee class="hud-marquee" scrollamount="6">AGORA NO CN · MILA CAKE · POKÉMON · NOVOS EPISÓDIOS </marquee>
        <div class="hud-acoes">
          <button type="button" data-era-acao="cn-personagem">Personagens</button>
          <button type="button" data-era-acao="cn-game" data-ir="pokemon">Jogos</button>
        </div>
        <p class="hud-ajuda">Escolha um personagem ou abra o minigame.</p>
      </div>`;
  }

  function hudFriv() {
    return `
      <div class="hud-topo"><strong class="hud-friv-logo">Friv</strong><span>Jogos grátis</span></div>
      <div class="hud-corpo">
        <div class="hud-friv-jogo" role="img" aria-label="Minigame da Mila">
          <p>O que está escondido na foto?</p>
          <button type="button" data-era-acao="friv-jogar">Jogar agora</button>
          <p class="hud-friv-placar" aria-live="polite">Acertos: 0</p>
        </div>
      </div>`;
  }

  function hudMediafire() {
    return `
      <div class="hud-topo"><strong>MediaFire</strong><span>nuvem</span></div>
      <div class="hud-corpo">
        <p class="hud-titulo">Arquivos · <span lang="en">Files</span></p>
        <ul class="hud-arquivos">
          <li><a href="./assets/mila-icone.png" download>mila-icone.png</a></li>
          <li><button type="button" data-era-acao="mf-manual">mila-manual.txt</button></li>
        </ul>
        <p class="hud-ajuda">Download local, sem login.</p>
      </div>`;
  }

  function hud4shared() {
    return `
      <div class="hud-topo"><strong>4shared</strong><span>minha conta</span></div>
      <div class="hud-corpo">
        <p class="hud-titulo">Arquivos · <span lang="en">Files</span></p>
        <ul class="hud-arquivos">
          <li><a href="./assets/mila-economia.png" download>mila-economia.png</a></li>
          <li><button type="button" data-era-acao="4s-manual">mila-manual.txt</button></li>
        </ul>
        <p class="hud-ajuda">Esta era ficou em silêncio: não havia som de marca.</p>
      </div>`;
  }

  function atualizarHudEra(tema) {
    const hud = $('#era-hud');
    if (!hud) return;
    const temasSistema = ['win98'];
    hud.hidden = temasSistema.includes(tema);
    if (hud.hidden) return;
    const html = {
      facebook: hudFacebook,
      tumblr: hudTumblr,
      'google-1999': hudGoogle,
      'youtube-2008': hudYoutube,
      'twitter-2012': hudTwitter,
      'pinterest-2012': hudPinterest,
      'cn-2000s': hudCn,
      friv: hudFriv,
      mediafire: hudMediafire,
      fourshared: hud4shared,
    }[tema];
    hud.dataset.era = tema;
    hud.innerHTML = html ? html() : '';
  }

  async function baixarManualEra() {
    try {
      const dados = await buscarJson('/api/comandos');
      const texto = dados.comandos.map((comando) =>
        `$${comando.nome} — ${comando.descricao}\nUso: ${comando.uso}\nExemplo: ${comando.exemplo}`
      ).join('\n\n');
      const url = URL.createObjectURL(new Blob([texto], { type: 'text/plain;charset=utf-8' }));
      const link = document.createElement('a');
      link.href = url;
      link.download = 'mila-manual.txt';
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      Som.tocar('click');
    } catch {
      Som.tocar('erro');
    }
  }

  function criarHudEra() {
    if ($('#era-hud')) return;
    const hud = document.createElement('aside');
    hud.className = 'era-hud';
    hud.id = 'era-hud';
    hud.setAttribute('aria-label', 'Ferramentas da era');
    hud.hidden = true;
    document.body.appendChild(hud);

    hud.addEventListener('click', (evento) => {
      if (!(evento.target instanceof Element)) return;
      const destino = evento.target.closest('[data-ir]');
      if (destino) {
        evento.preventDefault();
        abrirPagina(destino.dataset.ir);
        Som.tocar('click');
        return;
      }
      const botao = evento.target.closest('[data-era-acao]');
      if (!botao) return;
      const acao = botao.dataset.eraAcao;
      if (acao === 'fb-like') {
        const curtido = !lerHud('mila.hud.fb.liked', false);
        gravarHud('mila.hud.fb.liked', curtido);
        botao.setAttribute('aria-pressed', String(curtido));
        botao.innerHTML = `${curtido ? ' ' : ''}Curtir · <span lang="en">Like</span>`;
        Som.tocar(curtido ? 'notify' : 'click');
      }
      if (acao === 'tb-like' || acao === 'tb-reblog') {
        const chave = acao === 'tb-like' ? 'mila.hud.tb.likes' : 'mila.hud.tb.reblogs';
        gravarHud(chave, Number(lerHud(chave, 0)) + 1);
        atualizarHudEra(estado.tema);
      }
      if (acao === 'gp-plus') {
        const ativo = !lerHud('mila.hud.gp.plus', false);
        gravarHud('mila.hud.gp.plus', ativo);
        botao.setAttribute('aria-pressed', String(ativo));
        botao.textContent = ativo ? ' +1' : '+1';
        Som.tocar(ativo ? 'notify' : 'click');
      }
      if (acao === 'gp-circulo') {
        const filtro = $('#filtro-categoria');
        if (filtro) filtro.value = botao.dataset.categoria || '';
        abrirPagina('comandos');
        renderizarComandos();
        Som.tocar('click');
      }
      if (acao === 'mf-manual' || acao === '4s-manual') baixarManualEra();
      if (acao === 'yt-play') {
        const player = hud.querySelector('.hud-player');
        player?.classList.toggle('tocando');
        Som.tocar('click');
      }
      if (acao === 'yt-star') {
        const n = Number(botao.dataset.estrela || 0);
        gravarHud('mila.hud.yt.stars', n);
        hud.querySelectorAll('[data-era-acao="yt-star"]').forEach((s, i) => s.classList.toggle('acesa', i < n));
        const contagem = hud.querySelector('[data-avaliacao]');
        if (contagem) { contagem.textContent = `${n} de 5`; contagem.dataset.avaliacao = String(n); }
        Som.tocar('notify');
      }
      if (acao === 'yt-sub') {
        const ativo = !lerHud('mila.hud.yt.subscribed', false);
        gravarHud('mila.hud.yt.subscribed', ativo);
        botao.setAttribute('aria-pressed', String(ativo));
        botao.textContent = ativo ? 'Inscrito' : 'Inscrever-se';
        Som.tocar('notify');
      }
      if (acao === 'tw-follow') {
        const ativo = botao.getAttribute('aria-pressed') !== 'true';
        botao.setAttribute('aria-pressed', String(ativo));
        botao.textContent = ativo ? 'Seguindo' : 'Seguir';
        Som.tocar('click');
      }
      if (acao === 'pi-pin') {
        const filtro = $('#filtro-categoria');
        if (filtro) filtro.value = botao.dataset.categoria || '';
        botao.classList.toggle('salvo');
        renderizarComandos();
        Som.tocar('notify');
      }
      if (acao === 'cn-personagem') {
        const filtro = $('#filtro-categoria');
        if (filtro) filtro.value = '';
        abrirPagina('comandos');
        renderizarComandos();
        Som.tocar('click');
      }
      if (acao === 'cn-game') Som.tocar('click');
      if (acao === 'friv-jogar') {
        const placar = hud.querySelector('.hud-friv-placar');
        if (placar) {
          const acertos = Number(placar.dataset.acertos || 0) + 1;
          placar.dataset.acertos = String(acertos);
          placar.textContent = `Acertos: ${acertos}`;
        }
        Som.tocar('click');
      }
      if (acao === 'go-sorte') {
        const alvo = hud.querySelector('[data-era-form="go-busca"] input');
        if (alvo) alvo.value = '';
      }
      if (acao === 'era-skin') {
        const skin = botao.dataset.eraSkin || botao.getAttribute('data-era-skin');
        if (skin) trocarTema(skin);
      }
    });

    hud.addEventListener('submit', async (evento) => {
      const form = evento.target;
      if (!(form instanceof HTMLFormElement)) return;
      evento.preventDefault();
      const tipo = form.dataset.eraForm;
      const campo = form.querySelector('input, textarea');
      const texto = campo?.value.trim();
      if (tipo === 'tw-tweet') {
        if (!texto) { campo?.focus(); return; }
        const log = hud.querySelector('.hud-log');
        if (log) {
          const tweet = document.createElement('p');
          tweet.className = 'hud-tweet';
          tweet.textContent = texto;
          log.replaceChildren(tweet);
        }
        Som.tocar('notify');
        campo.value = '';
        hud.querySelector('[data-contador]')?.setAttribute('data-contador', '140');
        return;
      }
      if (tipo === 'go-busca') {
        if (!catalogoComandos.length) await carregarComandos();
        const termo = texto?.toLocaleLowerCase('pt-BR') || '';
        const resultados = catalogoComandos.filter((comando) =>
          [comando.nome, comando.descricao].join(' ').toLocaleLowerCase('pt-BR').includes(termo)
        ).slice(0, 6);
        const log = hud.querySelector('.hud-serp');
        if (log) {
          log.replaceChildren(...(resultados.length ? resultados.map((comando) => {
            const item = document.createElement('div');
            item.className = 'hud-resultado';
            const titulo = document.createElement('a');
            titulo.href = '#conteudo';
            titulo.textContent = `$${comando.nome} — Mila Cake`;
            const url = document.createElement('span');
            url.className = 'hud-resultado-url';
            url.textContent = `milacake.github.io › comandos › ${comando.categoria}`;
            const trecho = document.createElement('span');
            trecho.className = 'hud-resultado-trecho';
            trecho.textContent = comando.descricao;
            item.append(titulo, url, trecho);
            return item;
          }) : [Object.assign(document.createElement('p'), { textContent: 'Nenhum resultado encontrado.' })]));
        }
        Som.tocar('click');
        return;
      }
      if (tipo === 'pi-busca') {
        if (!catalogoComandos.length) await carregarComandos();
        const termo = texto?.toLocaleLowerCase('pt-BR') || '';
        const filtro = $('#filtro-categoria');
        const encontrada = Object.entries(categoriasComandos).find(([, c]) =>
          c.nome.toLocaleLowerCase('pt-BR').includes(termo)
        );
        if (filtro) filtro.value = encontrada?.[0] || '';
        renderizarComandos();
        Som.tocar('click');
        return;
      }
      if (!texto) { campo?.focus(); return; }
      if (tipo === 'fb-comentario') {
        gravarHud('mila.hud.fb.comments', Number(lerHud('mila.hud.fb.comments', 0)) + 1);
        const contagem = hud.querySelector('.hud-contagem');
        const total = Number(lerHud('mila.hud.fb.comments', 0));
        if (contagem) contagem.textContent = `${total} ${total === 1 ? 'comentário' : 'comentários'}`;
        campo.value = '';
        Som.tocar('click');
        return;
      }
      if (tipo === 'fb-pergunta') {
        if (!catalogoComandos.length) await carregarComandos();
        const termo = texto.toLocaleLowerCase('pt-BR');
        const encontrado = catalogoComandos.find((comando) =>
          [comando.nome, comando.descricao].join(' ').toLocaleLowerCase('pt-BR').includes(termo)
        );
        const resposta = encontrado
          ? `$${encontrado.nome} — ${encontrado.descricao}`
          : 'Use /codex no Discord para ver a lista completa.';
        const log = hud.querySelector('.hud-log');
        if (log) {
          const linha = document.createElement('p');
          linha.textContent = resposta;
          log.replaceChildren(linha);
        }
        campo.value = '';
        Som.tocar('notify');
      }
    });

    hud.addEventListener('input', (evento) => {
      if (!(evento.target instanceof HTMLTextAreaElement)) return;
      const contador = hud.querySelector('[data-contador]');
      if (contador) contador.textContent = String(140 - evento.target.value.length);
    });
  }

  // ── Navegação ──────────────────────────────────────────────────────
  function abrirPagina(nome, registrarHistorico = true) {
    if (!Object.hasOwn(PAGINAS, nome)) return;
    $$('.janela').forEach((janela) => {
      const pagina = janela.closest('.pagina');
      if (pagina?.id === 'pagina-' + nome) janela.style.display = '';
    });
    estado.janelasAbertas.add(nome);
    sincronizarTarefas();
    $$('.aba').forEach((aba) => {
      const ativa = aba.dataset.pagina === nome;
      aba.classList.toggle('ativa', ativa);
      if (ativa) aba.setAttribute('aria-current', 'page');
      else aba.removeAttribute('aria-current');
    });
    $$('.pagina').forEach((pagina) => pagina.classList.toggle('ativa', pagina.id === `pagina-${nome}`));
    document.body.dataset.pagina = nome;
    if (registrarHistorico && window.location.pathname !== PAGINAS[nome]) {
      window.history.pushState({ pagina: nome }, '', PAGINAS[nome]);
    }
    atualizarTituloPagina();
    if (EMBED_SHELL) {
      // Avisa a janela do 98 sobre a nova rota para atualizar endereço e título.
      try {
        window.parent?.postMessage(
          { tipo: 'mila-shell', acao: 'navegou', caminho: window.location.pathname, titulo: document.title },
          window.location.origin,
        );
      } catch (_) { /* aberto fora do shell */ }
    }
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

  // ── YouTube 2008: playlist real, letras e manual ───────────────────
  let ytPlayer = null;
  let ytApiPromise = null;
  let ytApiFalhou = false;
  let ytPronto = false;
  let ytFaixaPendente = null;
  let ytFaixaAtual = null;
  let ytComandoAtual = null;
  let ytVolume = 28;
  let ytViews = 1234567;
  let ytUltimoFoco = null;
  let ytMapaFaixas = null;
  let ytMapaChave = '';
  let ytWatchdog = null;
  let ytTentativas = null;

  function trilhaYoutube() {
    return Array.isArray(window.MILA_TRILHA?.faixas) ? window.MILA_TRILHA.faixas : [];
  }

  function linkPlaylistYoutube() {
    return window.MILA_TRILHA?.playlist || 'https://music.youtube.com/playlist?list=PLq7b0Pmis9NND9PURBCUXQWQRGH2oLVOP';
  }

  function avisoPlaylistYoutube() {
    return window.MILA_TRILHA?.aviso || 'Eu mesmo que fiz essa playlist! Músicas de verdade!';
  }

  function hashYoutube(texto) {
    let h = 2166136261;
    for (const c of String(texto || '')) {
      h ^= c.charCodeAt(0);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  // Cada comando recebe uma faixa própria. O sorteio é estável e evita
  // repetir a mesma música enquanto houver faixas suficientes na playlist.
  function mapaFaixasComandos() {
    const faixas = trilhaYoutube();
    const chave = faixas.length + ':' + catalogoComandos.length;
    if (ytMapaFaixas && ytMapaChave === chave) return ytMapaFaixas;
    const mapa = new Map();
    if (faixas.length) {
      const usadas = new Set();
      const nomes = catalogoComandos.map((comando) => comando.nome)
        .sort((a, b) => String(a).localeCompare(String(b), 'pt-BR'));
      for (const nome of nomes) {
        let indice = hashYoutube(nome) % faixas.length;
        let voltas = 0;
        while (usadas.has(indice) && voltas < faixas.length) {
          indice = (indice + 1) % faixas.length;
          voltas++;
        }
        if (voltas >= faixas.length) usadas.clear();
        usadas.add(indice);
        mapa.set(nome, faixas[indice]);
      }
    }
    ytMapaFaixas = mapa;
    ytMapaChave = chave;
    return mapa;
  }

  function faixaDoComando(comando) {
    const mapa = mapaFaixasComandos();
    return mapa.get(comando?.nome) || trilhaYoutube()[0] || null;
  }

  function formatarViewsYoutube(n) {
    return numero(n) + ' visualizações';
  }

  function pararYoutube() {
    limparTimersYoutube();
    if (ytPlayer && typeof ytPlayer.destroy === 'function') {
      try { ytPlayer.destroy(); } catch (_) { /* iframe já removido */ }
    }
    ytPlayer = null;
    ytPronto = false;
    ytFaixaPendente = null;
    ytFaixaAtual = null;
    ytComandoAtual = null;
    const frame = $('#era-yt-frame');
    if (frame) frame.innerHTML = '<div id="era-yt-player-alvo"></div>';
    const tela = $('.era-yt-tela');
    tela?.classList.remove('tocando', 'carregando', 'falhou', 'sem-api');
    const letras = $('#era-yt-letras');
    if (letras) letras.innerHTML = '';
    const aviso = $('#era-yt-aviso');
    if (aviso) aviso.innerHTML = '';
  }

  function telaYoutube() {
    return $('.era-yt-tela');
  }

  function avisoYoutube(html) {
    const aviso = $('#era-yt-aviso');
    if (aviso) aviso.innerHTML = html || '';
  }

  function limparTimersYoutube() {
    if (ytWatchdog) { clearTimeout(ytWatchdog); ytWatchdog = null; }
    if (ytTentativas) { clearInterval(ytTentativas); ytTentativas = null; }
  }

  function estadoYoutube() {
    try {
      return typeof ytPlayer?.getPlayerState === 'function' ? ytPlayer.getPlayerState() : null;
    } catch (_) {
      return null;
    }
  }

  function linkVideoYoutube(faixa) {
    if (!faixa) return '';
    return '<a class="era-yt-fora" href="https://www.youtube.com/watch?v=' + encodeURIComponent(faixa.id)
      + '" target="_blank" rel="noopener noreferrer">Abrir no YouTube</a>';
  }

  // O clique não é prova de que o clipe tocou. O player só ganha a classe
  // "tocando" quando o YouTube confirma o estado 1; até lá o pôster e o botão
  // continuam na tela, e um aviso aparece se o navegador bloquear o clipe.
  function armarWatchdogYoutube(faixa) {
    if (ytWatchdog) { clearTimeout(ytWatchdog); ytWatchdog = null; }
    const tela = telaYoutube();
    if (!tela || tela.classList.contains('sem-api')) return;
    tela.classList.add('carregando');
    tela.classList.remove('falhou');
    avisoYoutube('Carregando o clipe…');
    ytWatchdog = setTimeout(() => {
      ytWatchdog = null;
      const atual = telaYoutube();
      if (!atual || atual.classList.contains('sem-api')) return;
      if (estadoYoutube() === 1) return;
      atual.classList.remove('carregando', 'tocando');
      atual.classList.add('falhou');
      avisoYoutube('O clipe não começou aqui. ' + linkVideoYoutube(faixa)
        + ' ou clique para tentar de novo.');
    }, 4500);
  }

  function iniciarPlayYoutube(faixa, carregado) {
    if (!ytPlayer || !ytPronto) return false;
    if (carregado !== faixa.id) {
      try { ytPlayer.loadVideoById(faixa.id); } catch (_) { /* player recém-criado */ }
    }
    const tentar = () => {
      if (!ytPlayer || typeof ytPlayer.playVideo !== 'function') return;
      try {
        ytPlayer.setVolume(ytVolume);
        ytPlayer.unMute?.();
        ytPlayer.playVideo();
      } catch (_) { /* iframe ainda subindo */ }
    };
    tentar();
    let tentativas = 0;
    ytTentativas = setInterval(() => {
      const estado = estadoYoutube();
      if (estado === 1 || estado === 3) {
        clearInterval(ytTentativas);
        ytTentativas = null;
        return;
      }
      tentativas += 1;
      if (tentativas > 8) {
        clearInterval(ytTentativas);
        ytTentativas = null;
        return;
      }
      tentar();
    }, 500);
    return true;
  }

  function carregarApiYoutube() {
    if (window.YT?.Player) return Promise.resolve(window.YT);
    if (ytApiPromise) return ytApiPromise;
    ytApiPromise = new Promise((resolve) => {
      let resolvido = false;
      const concluir = (valor) => {
        if (resolvido) return;
        resolvido = true;
        resolve(valor);
      };
      const pronto = () => {
        if (!window.YT?.Player) return false;
        concluir(window.YT);
        return true;
      };
      const anterior = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof anterior === 'function') anterior();
        pronto();
      };
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => { ytApiFalhou = true; concluir(null); };
      script.onload = () => pronto();
      document.head.appendChild(script);
      const sonda = setInterval(() => { if (pronto()) clearInterval(sonda); }, 120);
      setTimeout(() => {
        clearInterval(sonda);
        if (!window.YT?.Player) ytApiFalhou = true;
        concluir(window.YT?.Player ? window.YT : null);
      }, 6000);
    });
    return ytApiPromise;
  }

  function montarIframeYoutube(faixa, autoplay) {
    const frame = $('#era-yt-frame');
    if (!frame || !faixa) return;
    const query = '?rel=0&modestbranding=1' + (autoplay ? '&autoplay=1' : '');
    frame.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(faixa.id)
      + query + '" title="' + escapar(faixa.titulo)
      + '" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
    limparTimersYoutube();
    const tela = telaYoutube();
    tela?.classList.remove('tocando', 'carregando', 'falhou');
    tela?.classList.add('sem-api');
    avisoYoutube('');
  }

  // Monta o player assim que a skin abre. Assim o primeiro clique já encontra
  // a API pronta e o playVideo roda dentro do gesto do usuário.
  async function prepararPlayerYoutube(faixa) {
    const frame = $('#era-yt-frame');
    if (!frame || !faixa || ytPlayer) return;
    const YT = await carregarApiYoutube();
    if (estado.tema !== 'youtube-2008' || ytPlayer) return;
    if (!YT || !YT.Player) { montarIframeYoutube(faixa, false); return; }

    frame.innerHTML = '<div id="era-yt-player-alvo"></div>';
    const alvo = frame.querySelector('#era-yt-player-alvo');
    ytPlayer = new YT.Player(alvo, {
      videoId: faixa.id,
      playerVars: { autoplay: 0, controls: 1, rel: 0, modestbranding: 1, playsinline: 1, origin: location.origin },
      events: {
        onReady: (evento) => {
          ytPronto = true;
          evento.target.setVolume(ytVolume);
          const pendente = ytFaixaPendente;
          ytFaixaPendente = null;
          if (pendente) tocarFaixaYoutube(pendente, ytComandoAtual);
        },
        onStateChange: (evento) => {
          const telaAtual = telaYoutube();
          if (telaAtual) telaAtual.dataset.estado = String(evento.data);
          if (evento.data === 1) {
            telaAtual?.classList.add('tocando');
            telaAtual?.classList.remove('carregando', 'falhou');
            avisoYoutube('');
            limparTimersYoutube();
          } else if (evento.data === 3) {
            telaAtual?.classList.add('carregando');
          } else if (evento.data === 0 || evento.data === 2 || evento.data === 5 || evento.data === -1) {
            telaAtual?.classList.remove('tocando', 'carregando');
          }
        },
        onError: () => {
          const telaAtual = telaYoutube();
          telaAtual?.classList.remove('tocando', 'carregando');
          telaAtual?.classList.add('falhou');
          limparTimersYoutube();
          avisoYoutube('Esse clipe não deixa reproduzir aqui. ' + linkVideoYoutube(ytFaixaAtual) + '.');
          const desc = $('.era-yt-descricao');
          if (desc && ytFaixaAtual) {
            desc.innerHTML = escapar(ytFaixaAtual.artista + ' — ' + ytFaixaAtual.titulo)
              + ' ' + linkVideoYoutube(ytFaixaAtual);
          }
        },
      },
    });
  }

  function espalharLetrasYoutube(faixa) {
    const caixa = $('#era-yt-letras');
    if (!caixa) return;
    caixa.innerHTML = '';
    const linhas = (faixa?.letra || []).slice();
    for (let i = linhas.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [linhas[i], linhas[j]] = [linhas[j], linhas[i]];
    }
    linhas.slice(0, 3).forEach((linha, i) => {
      const span = document.createElement('span');
      span.className = 'era-yt-letra';
      span.textContent = linha;
      span.style.top = (10 + Math.random() * 64).toFixed(1) + '%';
      span.style.left = (4 + Math.random() * 30).toFixed(1) + '%';
      span.style.setProperty('--rot', (Math.random() * 8 - 4).toFixed(1) + 'deg');
      span.style.animationDelay = (i * 0.12).toFixed(2) + 's';
      caixa.appendChild(span);
    });
  }

  function atualizarVideoYoutube(comando, faixa) {
    const player = $('.era-yt-player');
    if (!player) return;
    const titulo = player.querySelector('.era-yt-video-info h2');
    if (titulo) titulo.textContent = comando ? '$' + comando.nome : 'Mila OS — manual de comandos';
    ytViews = comando ? 100000 + (hashYoutube(comando.nome) % 9000000) : 1234567;
    const contagem = player.querySelector('.era-yt-contagem');
    if (contagem) contagem.textContent = formatarViewsYoutube(ytViews);
    const desc = player.querySelector('.era-yt-descricao');
    if (desc) {
      const musica = faixa ? 'Música: ' + faixa.artista + ' — ' + faixa.titulo : '';
      const fora = ' ' + linkVideoYoutube(faixa);
      desc.innerHTML = (comando
        ? escapar(comando.descricao) + '<br><span class="era-yt-musica">' + escapar(musica) + '</span>'
        : 'Comandos da Mila em vídeo. Clique em um vídeo relacionado para tocar o clipe e abrir o manual da função.'
          + (musica ? '<br><span class="era-yt-musica">' + escapar(musica) + '</span>' : ''))
        + (faixa ? '<br>' + fora : '');
    }
    player.querySelectorAll('[data-estrela]').forEach((estrela) => estrela.classList.remove('acesa'));
  }

  function tocarFaixaYoutube(faixa, comando) {
    if (!faixa) return;
    let carregado = null;
    try { carregado = ytPlayer?.getVideoData?.()?.video_id || null; } catch (_) { /* player recém-criado */ }
    ytFaixaAtual = faixa;
    ytComandoAtual = comando || null;
    atualizarVideoYoutube(ytComandoAtual, faixa);
    espalharLetrasYoutube(faixa);
    const player = $('.era-yt-player');
    const tela = player?.querySelector('.era-yt-tela');
    const frame = player?.querySelector('.era-yt-frame');
    if (!tela || !frame) return;
    const poster = 'url("https://i.ytimg.com/vi/' + encodeURIComponent(faixa.id) + '/hqdefault.jpg")';
    tela.style.backgroundImage = poster;
    tela.style.setProperty('--yt-poster', poster);
    tela.setAttribute('aria-label', 'Reproduzir ' + faixa.artista + ' — ' + faixa.titulo);
    tela.dataset.faixa = faixa.id;
    tela.classList.remove('tocando', 'falhou', 'sem-api');

    if (iniciarPlayYoutube(faixa, carregado)) {
      armarWatchdogYoutube(faixa);
      return;
    }

    if (ytApiFalhou) { montarIframeYoutube(faixa, true); return; }

    // Player ainda carregando: guarda a faixa e inicia no onReady.
    ytFaixaPendente = faixa;
    prepararPlayerYoutube(faixa);
    armarWatchdogYoutube(faixa);
  }

  function abrirManualYoutube(comando, faixa) {
    const painel = $('#era-yt-manual');
    if (!painel || !comando) return;
    const categoria = categoriasComandos[comando.categoria]?.nome || 'Mila';
    const titulo = painel.querySelector('.era-yt-manual-titulo');
    if (titulo) titulo.textContent = 'Manual de Comandos — $' + comando.nome;
    const cat = painel.querySelector('.era-yt-manual-cat');
    if (cat) cat.textContent = categoria;
    const nome = painel.querySelector('.era-yt-manual-nome');
    if (nome) nome.textContent = '$' + comando.nome;
    const desc = painel.querySelector('.era-yt-manual-desc');
    if (desc) desc.textContent = comando.descricao;
    const uso = painel.querySelector('.era-yt-manual-uso');
    if (uso) uso.textContent = comando.uso;
    const exemplo = painel.querySelector('.era-yt-manual-exemplo');
    if (exemplo) exemplo.textContent = comando.exemplo;
    const musica = painel.querySelector('.era-yt-manual-musica');
    if (musica) musica.textContent = 'Tocando agora: ' + faixa.artista + ' — ' + faixa.titulo;
    ytUltimoFoco = document.activeElement;
    painel.hidden = false;
    painel.classList.add('aberto');
    painel.focus({ preventScroll: true });
    if (window.matchMedia?.('(max-width: 820px)').matches) {
      painel.scrollIntoView({ behavior: movimentoReduzido() ? 'auto' : 'smooth', block: 'nearest' });
    }
  }

  function fecharManualYoutube() {
    const painel = $('#era-yt-manual');
    if (!painel) return;
    painel.hidden = true;
    painel.classList.remove('aberto');
    document.body.classList.remove('era-yt-manual-aberto');
    if (ytUltimoFoco && typeof ytUltimoFoco.focus === 'function') ytUltimoFoco.focus();
  }

  function abrirVideoComando(comando, faixa) {
    if (!comando || !faixa) return;
    tocarFaixaYoutube(faixa, comando);
    abrirManualYoutube(comando, faixa);
    if (window.matchMedia?.('(max-width: 820px)').matches) {
      $('.era-yt-player')?.scrollIntoView({ behavior: movimentoReduzido() ? 'auto' : 'smooth', block: 'start' });
    }
    Som.tocar('click');
  }

  function decorarCardsYoutube(visiveis) {
    if (estado.tema !== 'youtube-2008') return;
    const faixas = trilhaYoutube();
    const grade = $('#lista-comandos');
    if (!grade || !faixas.length) return;
    grade.querySelectorAll('.comando-card').forEach((cartao, indice) => {
      const comando = visiveis[indice];
      if (!comando) return;
      const faixa = faixaDoComando(comando);
      if (!faixa) return;
      const capa = cartao.querySelector('header > span:first-child');
      if (capa) {
        capa.textContent = '';
        const img = document.createElement('img');
        img.src = 'https://i.ytimg.com/vi/' + encodeURIComponent(faixa.id) + '/hqdefault.jpg';
        img.alt = '';
        img.loading = 'lazy';
        img.decoding = 'async';
        capa.appendChild(img);
        capa.dataset.dur = faixa.dur || '0:00';
      }
      const meta = cartao.querySelector('header small');
      if (meta) meta.textContent = faixa.artista;
      cartao.dataset.video = faixa.id;
      cartao.title = faixa.artista + ' — ' + faixa.titulo;
      cartao.tabIndex = 0;
      cartao.setAttribute('role', 'button');
      cartao.setAttribute('aria-label', 'Abrir o vídeo do comando $' + comando.nome);
      const abrir = () => abrirVideoComando(comando, faixa);
      cartao.addEventListener('click', abrir);
      cartao.addEventListener('keydown', (evento) => {
        if (evento.key !== 'Enter' && evento.key !== ' ') return;
        evento.preventDefault();
        abrir();
      });
    });
  }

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

    const porPagina = estado.tema === 'google-1999' ? 10 : filtrados.length;
    const totalPaginas = Math.max(1, Math.ceil(filtrados.length / (porPagina || 1)));
    estado.paginaComandos = Math.min(estado.paginaComandos, totalPaginas - 1);
    const inicio = estado.paginaComandos * porPagina;
    const limiteYoutube = estado.tema === 'youtube-2008'
      ? Math.max(20, estado.youtubeLimite)
      : filtrados.length;
    const visiveis = estado.tema === 'youtube-2008'
      ? filtrados.slice(0, limiteYoutube)
      : (porPagina === filtrados.length ? filtrados : filtrados.slice(inicio, inicio + porPagina));

    const temaAtual = estado.tema;
    const social = socialTemaAtivo(temaAtual);
    grade.innerHTML = visiveis.length
      ? visiveis.map((comando) => {
        const categoria = categoriasComandos[comando.categoria];
        if (social) return templatePostSocial(comando, categoria, temaAtual);
        return `
          <article class="comando-card">
            <header><span>${escapar(comando.emoji || '')}</span><div><h2>$${escapar(comando.nome)}</h2><small>${escapar(categoria?.nome || 'Mila')}</small></div></header>
            <p>${escapar(comando.descricao)}</p>
            <div class="comando-detalhes"><strong>Como usar</strong><code>${escapar(comando.uso)}</code></div>
            <div class="comando-detalhes"><strong>Exemplo</strong><span>${escapar(comando.exemplo)}</span></div>
          </article>`;
      }).join('')
      : '<p class="ajuda vazio-comandos">Nenhum comando corresponde à busca. Tente outro termo ou categoria.</p>';
    if (!social) {
      grade.querySelectorAll('.comando-card').forEach((cartao, indice) => {
        const nome = visiveis[indice]?.nome || '';
        cartao.dataset.slug = String(nome).toLowerCase()
          .replace(/[àáâãäåçèéêëìíîïñòóôõöùúûüýÿ]/g, '')
          .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
        cartao.dataset.dur = String(1 + (indice % 9)) + ':' + String((indice * 7) % 60).padStart(2, '0');
        cartao.dataset.notas = String(3 + ((indice * 7) % 48));
      });
      if (temaAtual === 'youtube-2008') decorarCardsYoutube(visiveis);
    } else if (visiveis.length && !termo && !categoriaEscolhida) {
      inserirMemesNoFeed(grade, temaAtual);
    }
    if (social) {
      const total = $('[data-social-numero]');
      if (total) total.textContent = numero(catalogoComandos.length);
      aplicarFiltroSocial();
    }
    const anterior = $('#era-google-paginacao');
    if (anterior) anterior.remove();
    if (estado.tema === 'google-1999' && totalPaginas > 1) {
      const nav = document.createElement('nav');
      nav.id = 'era-google-paginacao';
      nav.className = 'era-google-paginacao';
      nav.setAttribute('aria-label', 'Páginas de resultados');
      const volta = document.createElement('button');
      volta.type = 'button';
      volta.textContent = 'Anterior';
      volta.disabled = estado.paginaComandos === 0;
      const rotulo = document.createElement('span');
      rotulo.textContent = 'Página ' + (estado.paginaComandos + 1) + ' de ' + totalPaginas;
      const avanca = document.createElement('button');
      avanca.type = 'button';
      avanca.textContent = 'Próxima';
      avanca.disabled = estado.paginaComandos >= totalPaginas - 1;
      nav.append(volta, rotulo, avanca);
      nav.addEventListener('click', (evento) => {
        const alvo = evento.target.closest('button');
        if (!alvo || alvo.disabled) return;
        estado.paginaComandos += alvo === avanca ? 1 : -1;
        renderizarComandos();
        window.scrollTo(0, 0);
      });
      grade.after(nav);
    }
    const maisAntigo = $('#era-yt-mais');
    if (maisAntigo) maisAntigo.remove();
    if (estado.tema === 'youtube-2008' && filtrados.length > visiveis.length) {
      const mais = document.createElement('button');
      mais.type = 'button';
      mais.id = 'era-yt-mais';
      mais.className = 'era-yt-mais';
      mais.textContent = 'Mostrar mais vídeos (' + (filtrados.length - visiveis.length) + ')';
      mais.addEventListener('click', () => {
        estado.youtubeLimite = Math.min(filtrados.length, limiteYoutube + 20);
        renderizarComandos();
        Som.tocar('click');
      });
      grade.after(mais);
    }
    $('#contagem-comandos').textContent = `${filtrados.length} de ${catalogoComandos.length} comandos`;

    const dica = $('#era-google-dica');
    if (dica) {
      const de = filtrados.length ? inicio + 1 : 0;
      const ate = visiveis.length ? inicio + visiveis.length : 0;
      dica.textContent = `Manual de comandos da Mila · resultados ${de} a ${ate} de ${filtrados.length}`;
    }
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
        const socialFiltro = $('#social-categoria');
        if (socialFiltro) {
          socialFiltro.innerHTML = '<option value="">Tudo</option>' +
            Object.entries(categoriasComandos).map(([id, categoria]) =>
              `<option value="${escapar(id)}">${escapar(categoria.nome)}</option>`
            ).join('');
        }
      }
      renderizarComandos();
      atualizarHudEra(estado.tema);
    } catch {
      $('#lista-comandos').innerHTML = '<p class="erro">Não consegui abrir o manual. Verifique se a Mila está conectada e tente novamente.</p>';
      $('#contagem-comandos').textContent = '';
    }
  }

  function ligarManual() {
    $('#busca-comandos')?.addEventListener('input', () => { estado.paginaComandos = 0; estado.youtubeLimite = 20; renderizarComandos(); });
    $('#filtro-categoria')?.addEventListener('change', () => { estado.paginaComandos = 0; estado.youtubeLimite = 20; renderizarComandos(); });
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
      alternarTelaIndisponivel(!online);
      if (estado.onlineAnterior !== null && estado.onlineAnterior !== online) {
        Som.tocar(online ? 'online' : 'offline');
      }
      estado.onlineAnterior = online;
    } catch {
      led.classList.add('offline');
      texto.textContent = 'Mila offline';
      alternarTelaIndisponivel(true);
      if (estado.onlineAnterior !== false) Som.tocar('offline');
      estado.onlineAnterior = false;
    }
  }

  function ligarReconexao() {
    $('#tentar-reconectar')?.addEventListener('click', carregarStatus);
    document.addEventListener('keydown', (evento) => {
      const tela = $('#tela-indisponivel');
      if (evento.key !== 'Escape' || !tela || tela.hidden || estado.popupAberto) return;
      evento.preventDefault();
      carregarStatus();
    });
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
          const medalha = ['', '', ''][e.posicao - 1] || `#${e.posicao}`;
          const valor = dados.categoria === 'xp'
            ? `Nv ${e.level} · ${numero(e.xp)} XP`
            : `${e.ehCriador ? (e.valorFormatado || VALOR_CRIADOR) : numero(e.acucares)} `;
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
                  <span class="item-emoji">${escapar(i.emoji || '')}</span>
                  <span class="item-info">
                    <strong>${escapar(i.nome)}</strong>
                    <small>${escapar(i.descricao)}</small>
                  </span>
                  <span class="item-preco">${numero(i.preco)} </span>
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
    saldo.textContent = dados.ehCriador ? `${VALOR_CRIADOR} ` : `${numero(dados.acucares)} `;
    saldo.classList.toggle('saldo-infinito', Boolean(dados.ehCriador));
    Som.tocar('moeda');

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
                <span class="${positivo ? 'entrada' : 'saida'}">${sinal}${numero(t.valor)} </span>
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
        const medalha = ['', '', ''][entrada.posicao - 1] || `#${entrada.posicao}`;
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
              <span class="item-emoji">${escapar(item.emoji || '')}</span>
              <span class="item-info">
                <strong>${escapar(item.nome)}</strong>
                <small>${escapar(item.descricao)}</small>
              </span>
              <span class="item-preco">${numeroPokemon(item.preco)} </span>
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
          <div><strong>${item.shiny ? ' ' : ''}${escapar(item.name_pt)}</strong><small>#${String(item.pokemon_id).padStart(4, '0')} · Nv. ${numeroPokemon(item.level)} · ${formatarDataPokemon(item.caught_at)}</small></div>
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
          <small>Recompensa: ${escapar(missao.recompensaItem?.emoji || '')} ${escapar(missao.recompensaItem?.nome || missao.recompensa)}</small>
        </article>`;
    }).join('');
    const insigniasHtml = insignias.length
      ? insignias.map((insignia) => `
        <article class="pokemon-insignia ${insignia.obtida ? 'obtida' : 'bloqueada'}">
          <strong>${insignia.obtida ? '' : ''} ${escapar(insignia.nome)}</strong>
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
          ${perfil.arceusExclusivo ? '<span class="pokemon-arceus"> Arceus</span>' : ''}
        </header>
        <nav class="pokemon-perfil-atalhos" aria-label="Seções do perfil">
          <a href="#pokemon-perfil-status"> Status</a>
          <a href="#pokemon-perfil-mochila"> Mochila</a>
          <a href="#pokemon-perfil-favoritos"> Favoritos</a>
          <a href="#pokemon-perfil-missoes"> Missões</a>
          <a href="#pokemon-perfil-insignias"> Insígnias</a>
          <a href="#pokemon-perfil-colecao"> Coleção</a>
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
          <section><h3> Captura mais recente</h3><p>${ultima ? `${ultima.shiny ? ' ' : ''}${escapar(ultima.name_pt)} · #${String(ultima.pokemon_id).padStart(4, '0')} · ${formatarDataPokemon(ultima.caught_at)}` : 'Nenhuma captura registrada.'}</p><p class="ajuda">${perfil.incenseUntil > Date.now() ? `Incenso ativo até ${formatarDataPokemon(perfil.incenseUntil)}` : 'Incenso inativo'}</p></section>
          <section id="pokemon-perfil-mochila"><h3> Mochila</h3><ul class="pokemon-lista">${itens}</ul><p class="ajuda">Pokébola: ${escapar(perfil.equippedBall?.nome || 'Pokébola comum')} · Cosmético: ${escapar(perfil.equippedCosmetic?.nome || 'nenhum')}</p></section>
          <section id="pokemon-perfil-favoritos"><h3> Favoritos ${dados.servidor ? 'deste servidor' : ''}</h3><ul class="pokemon-lista">${favoritos}</ul><p class="ajuda">${escapar(preferenciasAviso)}</p></section>
          <section id="pokemon-perfil-missoes"><h3> Missões</h3><div class="pokemon-missoes">${missoesHtml || '<p class="ajuda">Nenhuma missão disponível.</p>'}</div></section>
        </div>
        <section class="pokemon-colecao" id="pokemon-perfil-insignias">
          <div class="pokemon-colecao-titulo"><h3> Insígnias</h3><span>${numeroPokemon(insignias.filter((item) => item.obtida).length)} / ${numeroPokemon(insignias.length)} conquistadas</span></div>
          <div class="pokemon-insignias-grade">${insigniasHtml}</div>
        </section>
        <section class="pokemon-colecao" id="pokemon-perfil-colecao">
          <div class="pokemon-colecao-titulo"><h3> Coleção recente</h3><span>${numeroPokemon(colecaoTotal)} capturas · ${numeroPokemon(dados.especies)} espécies</span></div>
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
        Som.tocar('click');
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
      const label = { video: ' Vídeo', live: ' Live', shorts: ' Shorts' }[tipo];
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
      const label = { live: ' Live/Stream', vod: ' VOD/Destaque', clip: ' Clipe' }[tipo];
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
        if (item.video_ativado) tiposAtivos.push('<span class="tipo-badge video"> Vídeo</span>');
        if (item.live_ativado) tiposAtivos.push('<span class="tipo-badge live"> Live</span>');
        if (item.shorts_ativado) tiposAtivos.push('<span class="tipo-badge shorts"> Shorts</span>');
        return `
        <div class="canal-item">
          <div class="canal-info">
            <strong>${escapar(item.canal)}</strong>
            <div class="canal-tipos">${tiposAtivos.join('') || '<span class="tipo-badge">Nenhum tipo ativo</span>'}</div>
            <small>Canal do Discord: <#${item.canalDiscordId || item.canalDiscord}> • ${(item.video_embed || item.live_embed || item.shorts_embed) ? 'Embed rico' : 'Texto simples'}${(item.video_mencionar || item.live_mencionar || item.shorts_mencionar) ? ' • Com menção' : ''}</small>
          </div>
          <div class="canal-acoes">
            <button class="botao" data-acao="testar" data-tipo="${tipo}" data-id="${item.id}"> Testar</button>
            <button class="botao" data-acao="remover" data-tipo="${tipo}" data-id="${item.id}"> Remover</button>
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
            <button class="botao" data-acao="testar" data-tipo="${tipo}" data-id="${item.id}"> Testar</button>
            <button class="botao" data-acao="remover" data-tipo="${tipo}" data-id="${item.id}"> Remover</button>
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
            ${s.verificado ? '<span class="servidor-badge verificado"> Verificado</span>' : ''}
            ${s.maior18 ? '<span class="servidor-badge maior18">+18</span>' : ''}
          </div>
        </div>
        <p class="servidor-desc">${escapar(s.descricao)}</p>
        <div class="servidor-tags">
          ${(s.tags || []).map((t) => `<span class="servidor-tag">${escapar(t)}</span>`).join('')}
        </div>
        <div class="servidor-rodape">
          <span>Por ${escapar(s.autorNome)}</span>
          <a class="botao servidor-btn" href="https://discord.gg/${s.codigo}" target="_blank" rel="noopener">Entrar </a>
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

  // ── Cromo das skins de sistema ─────────────────────────────────────
  const TEMAS_SISTEMA = ['win98'];
  let menuIniciarLigado = false;
  const ICONES_PAGINA = {
    computador: 'carteira', mila: 'comandos', musica: 'ranking',
    documentos: 'loja', lixeira: 'referencias',
  };

  function prepararChromeSistema(tema) {
    const ehSistema = TEMAS_SISTEMA.includes(tema);
    const menu = $('#menu-iniciar');
    if (menu && !ehSistema) menu.hidden = true;

    $$('.janela').forEach((janela, indice) => {
      const titulo = janela.querySelector('.barra-janela');
      if (!janela.querySelector('.menu-janela')) {
        const barra = document.createElement('div');
        barra.className = 'menu-janela';
        barra.innerHTML = ['Arquivo', 'Editar', 'Exibir', 'Favoritos', 'Ajuda']
          .map((rotulo) => `<button type="button">${rotulo}</button>`).join('');
        barra.querySelectorAll('button').forEach((btn) => {
          btn.addEventListener('click', () => Som.tocar('click'));
        });
        titulo?.after(barra);
      }
      let controles = janela.querySelector('.janela-controles');
      if (!controles && titulo) {
        controles = document.createElement('span');
        controles.className = 'janela-controles';
        titulo.appendChild(controles);
      }
      if (controles && !controles.querySelector('button')) {
        controles.removeAttribute('aria-hidden');
        controles.innerHTML = '';
        [['minimizar', '−'], ['maximizar', '□'], ['fechar', '×']].forEach(([acao, glifo]) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.dataset.ctrlJanela = acao;
          btn.setAttribute('aria-label', acao);
          btn.textContent = glifo;
          btn.addEventListener('click', (evento) => {
            evento.stopPropagation();
            const pagina = janela.closest('.pagina')?.id.replace('pagina-', '');
            if (acao === 'minimizar') {
              janela.style.display = 'none';
              if (pagina) estado.tarefaMinimizada = pagina;
            }
            if (acao === 'maximizar') janela.classList.toggle('maximizada');
            if (acao === 'fechar') {
              janela.style.display = 'none';
              if (pagina) estado.janelasAbertas.delete(pagina);
              if (estado.tarefaMinimizada === pagina) estado.tarefaMinimizada = null;
            }
            sincronizarTarefas();
            Som.tocar('click');
          });
          controles.appendChild(btn);
        });
      }
      if (!janela.querySelector('.barra-status')) {
        const status = document.createElement('div');
        status.className = 'barra-status';
        status.innerHTML = '<span>Pronto</span><span>Mila OS</span>';
        janela.appendChild(status);
      }
    });

    if (!ehSistema) return;

    if (!menu) {
      const novo = document.createElement('div');
      novo.className = 'menu-iniciar';
      novo.id = 'menu-iniciar';
      novo.hidden = true;
      novo.innerHTML = '<strong>Windows 98</strong>' + Object.entries(PAGINAS)
        .map(([nome, rota]) => `<button type="button" data-pagina="${nome}">${escapar(ABAS_BASE[nome] || nome)}</button>`)
        .join('');
      document.body.appendChild(novo);
      novo.addEventListener('click', (evento) => {
        const btn = evento.target.closest('[data-pagina]');
        if (!btn) return;
        abrirPagina(btn.dataset.pagina);
        Som.tocar('click');
        novo.hidden = true;
        $('.iniciar')?.setAttribute('aria-expanded', 'false');
      });
    }

    const iniciarBtn = $('.iniciar');
    if (iniciarBtn && !iniciarBtn.dataset.ligado) {
      iniciarBtn.dataset.ligado = '1';
      iniciarBtn.addEventListener('click', () => {
        const atual = $('#menu-iniciar');
        if (!atual) return;
        atual.hidden = !atual.hidden;
        iniciarBtn.setAttribute('aria-expanded', String(!atual.hidden));
        Som.tocar('click');
      });
    }

    if (ehSistema && !menuIniciarLigado) {
      menuIniciarLigado = true;
      document.addEventListener('click', (evento) => {
        const atual = $('#menu-iniciar');
        const botao = $('.iniciar');
        if (!atual || atual.hidden) return;
        if (atual.contains(evento.target) || botao?.contains(evento.target)) return;
        atual.hidden = true;
        botao?.setAttribute('aria-expanded', 'false');
      });
      document.addEventListener('keydown', (evento) => {
        if (evento.key !== 'Escape') return;
        const atual = $('#menu-iniciar');
        if (!atual || atual.hidden) return;
        atual.hidden = true;
        const botao = $('.iniciar');
        botao?.setAttribute('aria-expanded', 'false');
        botao?.focus();
      });
    }

    $$('.icone-atalho').forEach((icone) => {
      if (icone.dataset.ligado) return;
      icone.dataset.ligado = '1';
      if (!icone.hasAttribute('tabindex')) icone.setAttribute('tabindex', '-1');
      const abrir = () => {
        const tipo = icone.dataset.icone;
        if (tipo === 'visual') {
          abrirPopup();
          Som.tocar('click');
          return;
        }
        abrirPagina(ICONES_PAGINA[tipo] || 'comandos');
        Som.tocar('click');
      };
      icone.addEventListener('click', () => {
        $$('.icone-atalho').forEach((i) => i.classList.remove('selecionado'));
        icone.classList.add('selecionado');
      });
      icone.addEventListener('dblclick', abrir);
      icone.addEventListener('keydown', (evento) => {
        if (evento.key !== 'Enter' && evento.key !== ' ') return;
        evento.preventDefault();
        abrir();
      });
    });

    const relogio = $('.bandeja');
    if (relogio && !relogio.dataset.relogio) {
      relogio.dataset.relogio = '1';
      const atualizar = () => {
        const agora = new Date();
        relogio.textContent = agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
        const completo = agora.toLocaleString('pt-BR', {
          weekday: 'long', day: '2-digit', month: 'long', year: 'numeric',
          hour: '2-digit', minute: '2-digit', second: '2-digit',
        });
        relogio.title = completo;
        relogio.setAttribute('aria-label', 'Calendário e hora. Agora: ' + completo + '.');
      };
      atualizar();
      setInterval(atualizar, 30000);
    }
  }

  // ── Cromo de site e carregamento por época ───────────────────────
  const TEMAS_SITE = [
    'google-1999', 'youtube-2008', 'twitter-2012', 'pinterest-2012',
    'cn-2000s', 'tumblr', 'facebook', 'friv', 'mediafire', 'fourshared',
  ];

  const CARREGAMENTOS = {
    'win98': ['Mila OS 98', 'Iniciando o Mila...', '100%'],
    'google-1999': ['', 'Carregando...', ''],
    'youtube-2008': ['', 'Carregando...', ''],
    'twitter-2012': ['', '', ''],
    'pinterest-2012': ['', '', ''],
    'cn-2000s': ['MILA CARTOON', 'CARREGANDO!', ''],
    'tumblr': ['Mila', 'Carregando o painel...', ''],
    'facebook': ['mila', 'Carregando...', ''],
    'friv': ['FRIV', 'Carregando o jogo...', ''],
    'mediafire': ['MediaFire', 'Carregando...', ''],
    'fourshared': ['4shared', 'Carregando...', ''],
  };

  // Tumblr e Google 1999 não tinham abertura própria: entram com uma
  // recriação (REA) de telas de loading de jogos do PlayStation 2.
  const PS2_TEMAS = ['google-1999', 'tumblr'];
  const PS2_JOGOS = [
    { nome: 'MILA KART', genero: 'RACING', cor: '#ff9f1c', forma: 'roda', dica: 'Escolha o seu kart' },
    { nome: 'DOCERIA FANTASY X', genero: 'ROLE-PLAYING GAME', cor: '#ffd75e', forma: 'cristal', dica: 'Carregando o mundo' },
    { nome: 'SUGAR RAID', genero: 'ACTION', cor: '#54c6ff', forma: 'shuriken', dica: 'Prepare o controle' },
  ];

  function criarLoaderEra() {
    if ($('#era-loader')) return;
    const loader = document.createElement('div');
    loader.className = 'era-loader';
    loader.id = 'era-loader';
    loader.setAttribute('role', 'status');
    loader.setAttribute('aria-live', 'polite');
    loader.setAttribute('aria-label', 'Carregando a época');
    loader.hidden = true;
    loader.innerHTML = '<div class="era-loader-painel" aria-hidden="true">'
      + '<span class="era-loader-marca"></span>'
      + '<span class="era-loader-status"></span>'
      + '<span class="era-loader-barra"><i></i></span>'
      + '<span class="era-loader-pct"></span>'
      + '</div>';
    document.body.appendChild(loader);
  }

  function marcarWidget(no) {
    no.dataset.eraWidget = '1';
    return no;
  }

  function limparWidgetsEra() {
    pararYoutube();
    document.body.classList.remove('era-yt-manual-aberto');
    const grade = $('#lista-comandos');
    $$('[data-era-widget]').forEach((no) => no.remove());
    document.body.classList.remove('social-detalhe-aberto');
    const corpo = $('#pagina-comandos .janela-corpo');
    if (grade && corpo && !corpo.contains(grade)) corpo.appendChild(grade);
  }

  function filtrarPelaEra(valor) {
    const campo = $('#busca-comandos');
    if (!campo) return;
    campo.value = valor;
    estado.paginaComandos = 0;
    estado.youtubeLimite = 20;
    estado.socialFiltro = 'tudo';
    renderizarComandos();
    Som.tocar('click');
  }

  // ── Páginas sociais: Facebook 2012 e Twitter 2012 ─────────────────
  function socialTemaAtivo(tema = estado.tema) {
    return tema === 'facebook' || tema === 'twitter-2012';
  }

  function slugSocial(texto) {
    return String(texto || 'mila').toLowerCase()
      .replace(/[àáâãäåçèéêëìíîïñòóôõöùúûüýÿ]/g, '')
      .replace(/[^a-z0-9]+/g, '').slice(0, 20) || 'mila';
  }

  function templatePostSocial(comando, categoria, tema) {
    const twitter = tema === 'twitter-2012';
    const nome = escapar(comando.nome);
    const cat = escapar(categoria?.nome || 'Mila');
    return `
      <article class="social-post social-post-comando" data-tipo="comando" data-comando="${nome}" tabindex="0" aria-label="Ver detalhes do comando ${nome}">
        <header class="social-post-autor">
          <img class="social-post-avatar" src="./assets/mila-icone.png" alt="" width="40" height="40">
          <div class="social-post-quem">
            <strong>Mila Cake</strong>
            <small>${twitter ? '@milacake · ' : ''}há 2 horas${twitter ? '' : ' · 🌐'}</small>
          </div>
        </header>
        <p class="social-post-texto"><b>$${nome}</b> ${escapar(comando.descricao)}</p>
        <p class="social-post-tag">${cat}${twitter ? ' · #' + slugSocial(categoria?.nome) : ''}</p>
        <footer class="social-post-acoes">
          <button type="button" data-social-acao="curtir">Curtir</button>
          <button type="button" data-social-acao="comentar">Comentar</button>
          <button type="button" data-social-acao="compartilhar">Compartilhar</button>
        </footer>
      </article>`;
  }

  function inserirMemesNoFeed(grade, tema) {
    const twitter = tema === 'twitter-2012';
    const escolhidos = twitter ? SOCIAL_MEMES.slice(0, 2) : SOCIAL_MEMES.slice(0, 3);
    const alvos = escolhidos.map((_, indice) => grade.children[2 + indice * 3] || null);
    escolhidos.forEach((meme, indice) => {
      const no = document.createElement('article');
      no.className = 'social-post social-post-meme';
      no.dataset.tipo = 'foto';
      no.dataset.meme = meme.id;
      no.tabIndex = 0;
      no.setAttribute('role', 'button');
      no.setAttribute('aria-label', 'Abrir publicação');
      no.innerHTML = `
        <header class="social-post-autor">
          <img class="social-post-avatar" src="./assets/mila-icone.png" alt="" width="40" height="40">
          <div class="social-post-quem">
            <strong>Mila Cake</strong>
            <small>${twitter ? '@milacake · ' : ''}${escapar(meme.quando)}${twitter ? '' : ' · 🌐'}</small>
          </div>
        </header>
        <p class="social-post-texto">${escapar(meme.legenda)}</p>
        <div class="social-post-imagem"><img src="${meme.img}" alt="" loading="lazy"></div>
        <footer class="social-post-acoes">
          <button type="button" data-social-acao="curtir">Curtir</button>
          <button type="button" data-social-acao="comentar">Comentar</button>
          <button type="button" data-social-acao="compartilhar">Compartilhar</button>
          <span class="social-post-contagem">${numero(meme.curtidas)} curtidas</span>
        </footer>`;
      const alvo = alvos[indice];
      if (alvo && alvo.parentNode === grade) grade.insertBefore(no, alvo);
      else grade.appendChild(no);
    });
  }

  function filtrarCategoriaSocial(id) {
    const categoria = id || '';
    const campo = $('#filtro-categoria');
    if (campo) campo.value = categoria;
    const select = $('#social-categoria');
    if (select) select.value = categoria;
    estado.paginaComandos = 0;
    estado.socialFiltro = 'tudo';
    renderizarComandos();
    const feed = $('#lista-comandos');
    if (feed) {
      feed.scrollIntoView({
        behavior: movimentoReduzido() ? 'auto' : 'smooth', block: 'start',
      });
    }
    Som.tocar('click');
  }

  function aplicarFiltroSocial() {
    const filtro = estado.socialFiltro || 'tudo';
    $$('.social-pagina .social-post').forEach((post) => {
      post.hidden = filtro !== 'tudo' && post.dataset.tipo !== filtro;
    });
    $$('.social-pagina [data-social-filtro]').forEach((botao) => {
      botao.classList.toggle('ativo', botao.dataset.socialFiltro === filtro);
    });
  }

  function montarSocial(tema, topo) {
    const twitter = tema === 'twitter-2012';
    const corpo = $('#pagina-comandos .janela-corpo');
    if (!corpo) return;
    estado.socialFiltro = 'tudo';

    const pessoas = [
      { nome: 'ACupcakeCat', foto: './assets/img/amigos/acupcakecat.jpg' },
      { nome: 'Loritta', foto: './assets/img/amigos/loritta.png' },
      { nome: 'Pokétwo', foto: './assets/img/amigos/poketwo.png' },
      { nome: 'Doceria', foto: './assets/img/amigos/doceria.jpg' },
    ];
    const fotos = SOCIAL_MEMES.slice(0, 6).map((meme) =>
      `<button type="button" class="social-foto" data-meme="${meme.id}" aria-label="Abrir foto"><img src="${meme.img}" alt="" loading="lazy"></button>`
    ).join('');
    const amigos = pessoas.map((pessoa) =>
      `<span class="social-amigo"><img src="${pessoa.foto}" alt="" width="40" height="40" loading="lazy"><small>${pessoa.nome}</small></span>`
    ).join('');
    const trends = [
      { tag: 'economia', cat: 'economia' },
      { tag: 'pokemon', cat: 'pokemon' },
      { tag: 'musica', cat: 'musica' },
      { tag: 'diversao', cat: 'diversao' },
    ].map((item, indice) =>
      `<li><button type="button" data-social-categoria="${item.cat}">#${item.tag}</button><small>${numero(1284 - indice * 187)} tweets</small></li>`
    ).join('');
    const capaIds = twitter
      ? ['trololo', 'chocolate-rain', 'evolution-of-dance']
      : ['keyboard-cat', 'sneezing-panda', 'rickroll', 'dancing-baby'];
    const capa = capaIds
      .map((id) => SOCIAL_MEMES.find((meme) => meme.id === id))
      .filter(Boolean)
      .map((meme) => `<img src="${meme.img}" alt="">`)
      .join('');

    const pagina = marcarWidget(document.createElement('div'));
    pagina.className = 'social-pagina';
    pagina.dataset.rede = twitter ? 'twitter' : 'facebook';
    pagina.innerHTML = `
      <div class="social-capa">${capa}</div>
      <header class="social-identidade">
        <img class="social-avatar" src="./assets/mila-icone.png" alt="Foto da Mila" width="160" height="160">
        <div class="social-quem">
          <h1>Mila Cake</h1>
          <p class="social-handle">${twitter ? '@milacake' : 'Página · Bot de Discord'}</p>
          <p class="social-bio">${twitter
            ? 'Manual, economia de açúcares e Pokémon. O que está acontecendo na doceria.'
            : 'Manual da Mila, economia de açúcares e Pokémon. Uma página para acompanhar os comandos e as novidades da doceria.'}</p>
          <p class="social-meta">${twitter ? '🌐 mila.cake · Desde 2024' : '💬 discord.gg/mila · Desde 2024'}</p>
        </div>
        <div class="social-acoes">
          <button type="button" class="social-seguir" data-social-acao="seguir" aria-pressed="false">${twitter ? 'Seguir' : 'Curtir'}</button>
          <button type="button" class="social-secundario" data-social-acao="mensagem">${twitter ? 'Tweetar' : 'Mensagem'}</button>
        </div>
        <dl class="social-numeros">
          <div><dt>${twitter ? 'Tweets' : 'Publicações'}</dt><dd data-social-numero>0</dd></div>
          <div><dt>${twitter ? 'Seguindo' : 'Curtidas'}</dt><dd>${twitter ? '128' : '1,2 mil'}</dd></div>
          <div><dt>${twitter ? 'Seguidores' : 'Pessoas falando'}</dt><dd>${twitter ? '2.048' : '84'}</dd></div>
        </dl>
      </header>
      <nav class="social-abas" aria-label="Seções da página">
        <button type="button" class="ativo" data-social-filtro="tudo">${twitter ? 'Tweets' : 'Linha do tempo'}</button>
        <button type="button" data-social-filtro="comando">Comandos</button>
        <button type="button" data-social-filtro="foto">Fotos</button>
        <button type="button" data-social-filtro="sobre">Sobre</button>
      </nav>
      <div class="social-colunas">
        <section class="social-feed">
          <div class="social-feed-topo">
            <h2>${twitter ? 'Tweets' : 'Publicações'}</h2>
            <label class="social-filtro"><span class="sr-only">Categoria</span>
              <select id="social-categoria"><option value="">Tudo</option></select>
            </label>
          </div>
          <div class="social-posts"></div>
          <p class="social-fim">${twitter ? 'Você chegou ao fim da timeline.' : 'Você chegou ao fim das publicações.'}</p>
        </section>
        <aside class="social-lateral">
          <section class="social-cartao" id="social-sobre">
            <h2>Sobre</h2>
            <p>${twitter ? 'A conta da Mila no Twitter. Comandos, açúcares e Pokémon em 140 caracteres.' : 'Manual da Mila em forma de página. Comandos, economia de açúcares e Pokémon em um só lugar.'}</p>
            <ul class="social-lista">
              <li><span>📘</span> Manual de comandos</li>
              <li><span>🍰</span> Economia de açúcares</li>
              <li><span>🎮</span> Pokémon e música</li>
            </ul>
            <p class="social-link">discord.gg/mila</p>
          </section>
          <section class="social-cartao" id="social-fotos">
            <h2>Fotos</h2>
            <div class="social-fotos">${fotos}</div>
          </section>
          ${twitter
            ? `<section class="social-cartao"><h2>Trends</h2><ul class="social-trends">${trends}</ul></section>`
            : `<section class="social-cartao"><h2>Curtidas</h2><div class="social-amigos">${amigos}</div></section>`}
          ${twitter ? `<section class="social-cartao"><h2>Quem seguir</h2><div class="social-amigos">${amigos}</div></section>` : ''}
        </aside>
      </div>`;
    corpo.prepend(pagina);

    const busca = marcarWidget(document.createElement('form'));
    busca.className = 'era-social-busca';
    busca.setAttribute('role', 'search');
    busca.innerHTML = '<label class="sr-only" for="era-social-q">Pesquisar no manual</label>'
      + '<input id="era-social-q" type="text" placeholder="' + (twitter ? 'Pesquisar' : 'Pesquisar na página') + '" autocomplete="off">'
      + '<button type="submit">' + (twitter ? 'Buscar' : 'Q') + '</button>';
    topo.appendChild(busca);
    busca.addEventListener('submit', (evento) => {
      evento.preventDefault();
      filtrarPelaEra(busca.querySelector('input').value);
    });

    const grade = $('#lista-comandos');
    const feed = pagina.querySelector('.social-posts');
    if (grade && feed) feed.appendChild(grade);

    const selectCategoria = pagina.querySelector('#social-categoria');
    if (selectCategoria && Object.keys(categoriasComandos).length) {
      selectCategoria.innerHTML = '<option value="">Tudo</option>' +
        Object.entries(categoriasComandos).map(([id, categoria]) =>
          `<option value="${escapar(id)}">${escapar(categoria.nome)}</option>`
        ).join('');
    }

    pagina.addEventListener('click', (evento) => {
      const acao = evento.target.closest('[data-social-acao]');
      if (acao) { tratarAcaoSocial(acao); return; }
      const tendencia = evento.target.closest('[data-social-categoria]');
      if (tendencia) {
        filtrarCategoriaSocial(tendencia.dataset.socialCategoria);
        return;
      }
      const meme = evento.target.closest('[data-meme]');
      if (meme) { abrirMemeSocial(meme.dataset.meme); return; }
      const post = evento.target.closest('.social-post');
      if (post) abrirPostSocial(post);
    });
    pagina.addEventListener('keydown', (evento) => {
      if (evento.key !== 'Enter' && evento.key !== ' ') return;
      if (evento.target.closest('[data-social-acao]')) return;
      const post = evento.target.closest('.social-post, .social-foto');
      if (!post) return;
      evento.preventDefault();
      if (post.classList.contains('social-foto')) abrirMemeSocial(post.dataset.meme);
      else abrirPostSocial(post);
    });
    pagina.addEventListener('change', (evento) => {
      if (evento.target.id !== 'social-categoria') return;
      filtrarCategoriaSocial(evento.target.value);
    });
    pagina.querySelectorAll('.social-abas [data-social-filtro]').forEach((botao) => {
      botao.addEventListener('click', () => {
        const valor = botao.dataset.socialFiltro;
        if (valor === 'sobre') {
          pagina.querySelector('#social-sobre')?.scrollIntoView({
            behavior: movimentoReduzido() ? 'auto' : 'smooth', block: 'center',
          });
          Som.tocar('click');
          return;
        }
        estado.socialFiltro = valor;
        aplicarFiltroSocial();
        Som.tocar('click');
      });
    });
    aplicarFiltroSocial();
  }

  function tratarAcaoSocial(botao) {
    const tipo = botao.dataset.socialAcao;
    const post = botao.closest('.social-post');
    if (tipo === 'curtir') {
      const ativo = botao.getAttribute('aria-pressed') !== 'true';
      botao.setAttribute('aria-pressed', String(ativo));
      botao.classList.toggle('curtido', ativo);
      botao.textContent = ativo ? 'Curtido' : 'Curtir';
      const contagem = post?.querySelector('.social-post-contagem');
      if (contagem && post?.dataset.meme) {
        const meme = SOCIAL_MEMES.find((m) => m.id === post.dataset.meme);
        if (meme) contagem.textContent = numero(meme.curtidas + (ativo ? 1 : 0)) + ' curtidas';
      }
      Som.tocar('click');
      return;
    }
    if (tipo === 'comentar' || tipo === 'compartilhar') {
      if (post) abrirPostSocial(post);
      else Som.tocar('click');
      return;
    }
    if (tipo === 'mensagem') {
      abrirCompositorSocial();
      Som.tocar('click');
      return;
    }
    if (tipo === 'seguir') {
      const ativo = botao.getAttribute('aria-pressed') !== 'true';
      botao.setAttribute('aria-pressed', String(ativo));
      botao.textContent = ativo
        ? (estado.tema === 'twitter-2012' ? 'Seguindo' : 'Curtindo')
        : (estado.tema === 'twitter-2012' ? 'Seguir' : 'Curtir');
      Som.tocar('click');
      return;
    }
    Som.tocar('click');
  }

  function abrirPostSocial(post) {
    if (!post) return;
    if (post.dataset.comando) {
      const comando = catalogoComandos.find((c) => c.nome === post.dataset.comando);
      if (comando) abrirDetalheSocial({ tipo: 'comando', comando, categoria: categoriasComandos[comando.categoria] });
      return;
    }
    if (post.dataset.meme) { abrirMemeSocial(post.dataset.meme); return; }
    const texto = post.querySelector('.social-post-texto')?.textContent?.trim();
    if (texto) abrirDetalheSocial({ tipo: 'texto', texto });
  }

  function abrirMemeSocial(id) {
    const meme = SOCIAL_MEMES.find((m) => m.id === id);
    if (meme) abrirDetalheSocial({ tipo: 'meme', meme });
  }

  let focoSocialAnterior = null;

  function abrirDetalheSocial(info) {
    $('#social-detalhe')?.remove();
    focoSocialAnterior = document.activeElement;
    const twitter = estado.tema === 'twitter-2012';
    const comando = info.comando;
    const meme = info.meme;
    const comentarios = comando
      ? [
        { autor: 'ACupcakeCat', texto: 'Esse é um dos meus favoritos. Funciona melhor no canal de comandos.' },
        { autor: 'Loritta fan', texto: 'Testei o exemplo e bateu certinho.' },
      ]
      : (meme?.comentarios || []);
    const texto = comando
      ? `<b>$${escapar(comando.nome)}</b> ${escapar(comando.descricao)}`
      : escapar(info.texto || meme?.legenda || '');
    const extra = comando
      ? `<div class="social-detalhe-bloco"><strong>Como usar</strong><code>${escapar(comando.uso)}</code></div>
         <div class="social-detalhe-bloco"><strong>Exemplo</strong><span>${escapar(comando.exemplo)}</span></div>
         <p class="social-post-tag">${escapar(info.categoria?.nome || 'Mila')}</p>`
      : (meme ? `<div class="social-post-imagem"><img src="${meme.img}" alt=""></div>` : '');
    const lista = comentarios.map((comentario) =>
      `<li><strong>${escapar(comentario.autor)}</strong> ${escapar(comentario.texto)}</li>`
    ).join('');

    const overlay = document.createElement('div');
    overlay.id = 'social-detalhe';
    overlay.className = 'social-detalhe';
    overlay.dataset.eraWidget = '1';
    overlay.innerHTML = `
      <div class="social-detalhe-fundo" data-social-fechar></div>
      <div class="social-detalhe-caixa social-post" role="dialog" aria-modal="true" aria-labelledby="social-detalhe-titulo">
        <button class="social-detalhe-x" type="button" data-social-fechar aria-label="Fechar">×</button>
        <header class="social-post-autor">
          <img class="social-post-avatar" src="./assets/mila-icone.png" alt="" width="48" height="48">
          <div class="social-post-quem">
            <strong id="social-detalhe-titulo">Mila Cake</strong>
            <small>${twitter ? '@milacake · ' : ''}há 2 horas${twitter ? '' : ' · 🌐'}</small>
          </div>
        </header>
        <p class="social-post-texto">${texto}</p>
        ${extra}
        <footer class="social-post-acoes">
          <button type="button" data-social-acao="curtir">Curtir</button>
          <button type="button" data-social-acao="comentar">Comentar</button>
          <button type="button" data-social-acao="compartilhar">Compartilhar</button>
        </footer>
        <section class="social-comentarios">
          <h3>${twitter ? 'Respostas' : 'Comentários'}</h3>
          <ul class="social-comentarios-lista">${lista || '<li>Seja o primeiro a comentar.</li>'}</ul>
          <form class="social-comentario-form" data-social-comentario>
            <label class="sr-only" for="social-comentario">Escrever ${twitter ? 'resposta' : 'comentário'}</label>
            <input id="social-comentario" type="text" placeholder="${twitter ? 'Responder...' : 'Escrever comentário...'}" autocomplete="off">
            <button type="submit">${twitter ? 'Responder' : 'Comentar'}</button>
          </form>
        </section>
      </div>`;
    document.body.appendChild(overlay);
    document.body.classList.add('social-detalhe-aberto');

    const aoTeclado = (evento) => {
      if (evento.key !== 'Escape') return;
      evento.preventDefault();
      fecharDetalheSocial();
    };
    overlay._aoTeclado = aoTeclado;
    document.addEventListener('keydown', aoTeclado, true);
    overlay.querySelector('.social-detalhe-x')?.focus();

    overlay.addEventListener('click', (evento) => {
      if (evento.target.closest('[data-social-fechar]')) { fecharDetalheSocial(); return; }
      const acao = evento.target.closest('[data-social-acao]');
      if (acao) tratarAcaoSocial(acao);
    });
    overlay.querySelector('[data-social-comentario]')?.addEventListener('submit', (evento) => {
      evento.preventDefault();
      const campo = evento.target.querySelector('input');
      const valor = campo.value.trim();
      if (!valor) return;
      const item = document.createElement('li');
      const autor = document.createElement('strong');
      autor.textContent = 'Você';
      item.append(autor, document.createTextNode(' ' + valor));
      overlay.querySelector('.social-comentarios-lista')?.appendChild(item);
      campo.value = '';
      Som.tocar('click');
    });
  }

  function fecharDetalheSocial() {
    const overlay = $('#social-detalhe');
    if (!overlay) return;
    if (overlay._aoTeclado) document.removeEventListener('keydown', overlay._aoTeclado, true);
    overlay.remove();
    document.body.classList.remove('social-detalhe-aberto');
    if (focoSocialAnterior?.isConnected) focoSocialAnterior.focus({ preventScroll: true });
  }

  function abrirCompositorSocial() {
    $('#social-compositor')?.remove();
    const twitter = estado.tema === 'twitter-2012';
    focoSocialAnterior = document.activeElement;
    const overlay = document.createElement('div');
    overlay.id = 'social-compositor';
    overlay.className = 'social-detalhe social-compositor';
    overlay.dataset.eraWidget = '1';
    overlay.innerHTML = `
      <div class="social-detalhe-fundo" data-social-fechar></div>
      <div class="social-detalhe-caixa" role="dialog" aria-modal="true" aria-labelledby="social-compositor-titulo">
        <button class="social-detalhe-x" type="button" data-social-fechar aria-label="Fechar">×</button>
        <header class="social-post-autor">
          <img class="social-post-avatar" src="./assets/mila-icone.png" alt="" width="48" height="48">
          <div class="social-post-quem"><strong id="social-compositor-titulo">Mila Cake</strong><small>${twitter ? '@milacake' : 'Publicar na página'}</small></div>
        </header>
        <form class="social-compositor-form">
          <label class="sr-only" for="social-compositor-texto">Escrever publicação</label>
          <textarea id="social-compositor-texto" rows="4" maxlength="280" placeholder="${twitter ? 'O que está acontecendo?' : 'No que você está pensando?'}"></textarea>
          <div class="social-compositor-acoes">
            <span class="social-compositor-contagem">0/280</span>
            <button type="submit" ${twitter ? '' : 'class="social-publicar-fb"'}>${twitter ? 'Tweetar' : 'Publicar'}</button>
          </div>
        </form>
      </div>`;
    document.body.appendChild(overlay);
    document.body.classList.add('social-detalhe-aberto');
    const campo = overlay.querySelector('textarea');
    const contagem = overlay.querySelector('.social-compositor-contagem');
    campo.addEventListener('input', () => {
      contagem.textContent = campo.value.length + '/280';
    });
    overlay.addEventListener('click', (evento) => {
      if (evento.target.closest('[data-social-fechar]')) fecharCompositorSocial();
    });
    const aoTeclado = (evento) => {
      if (evento.key !== 'Escape') return;
      evento.preventDefault();
      fecharCompositorSocial();
    };
    overlay._aoTeclado = aoTeclado;
    document.addEventListener('keydown', aoTeclado, true);
    overlay.querySelector('form').addEventListener('submit', (evento) => {
      evento.preventDefault();
      const texto = campo.value.trim();
      if (!texto) { campo.focus(); return; }
      publicarNoFeedSocial(texto);
      fecharCompositorSocial();
    });
    campo.focus();
  }

  function fecharCompositorSocial() {
    const overlay = $('#social-compositor');
    if (!overlay) return;
    if (overlay._aoTeclado) document.removeEventListener('keydown', overlay._aoTeclado, true);
    overlay.remove();
    document.body.classList.remove('social-detalhe-aberto');
    if (focoSocialAnterior?.isConnected) focoSocialAnterior.focus({ preventScroll: true });
  }

  function publicarNoFeedSocial(texto) {
    const twitter = estado.tema === 'twitter-2012';
    const grade = $('#lista-comandos');
    if (!grade) return;
    const post = document.createElement('article');
    post.className = 'social-post social-post-usuario';
    post.dataset.tipo = 'texto';
    post.tabIndex = 0;
    post.innerHTML = `
      <header class="social-post-autor">
        <img class="social-post-avatar" src="./assets/mila-icone.png" alt="" width="40" height="40">
        <div class="social-post-quem">
          <strong>Mila Cake</strong>
          <small>${twitter ? '@milacake · ' : ''}agora${twitter ? '' : ' · 🌐'}</small>
        </div>
      </header>
      <p class="social-post-texto">${escapar(texto)}</p>
      <footer class="social-post-acoes">
        <button type="button" data-social-acao="curtir">Curtir</button>
        <button type="button" data-social-acao="comentar">Comentar</button>
        <button type="button" data-social-acao="compartilhar">Compartilhar</button>
      </footer>`;
    grade.prepend(post);
    estado.socialFiltro = 'tudo';
    aplicarFiltroSocial();
    const total = $('[data-social-numero]');
    if (total) total.textContent = numero(Number(String(total.textContent).replace(/\D/g, '')) + 1);
    post.scrollIntoView({ behavior: movimentoReduzido() ? 'auto' : 'smooth', block: 'center' });
    post.focus({ preventScroll: true });
    Som.tocar('click');
  }

  function prepararChromeSite(tema) {
    limparWidgetsEra();
    const topo = $('.topo');
    if (!topo || !TEMAS_SITE.includes(tema)) return;
    topo.dataset.eraChrome = tema;

    if (socialTemaAtivo(tema)) {
      montarSocial(tema, topo);
      return;
    }

    if (tema === 'google-1999') {
      const filtros = $('#pagina-comandos .filtros-comandos');
      const botoes = marcarWidget(document.createElement('div'));
      botoes.className = 'era-google-botoes';
      botoes.innerHTML = '<button type="button">Pesquisa Google</button>'
        + '<button type="button" data-era-sorte="1">Sinto sorte</button>'
        + '<button type="button" data-era-skin="win98">Win98</button>';
      filtros?.after(botoes);
      const dica = marcarWidget(document.createElement('p'));
      dica.id = 'era-google-dica';
      dica.className = 'era-google-dica';
      dica.textContent = 'Carregando resultados…';
      botoes.after(dica);
      botoes.addEventListener('click', (evento) => {
        const alvo = evento.target.closest('button');
        if (!alvo) return;
        if (alvo.hasAttribute('data-era-skin')) {
          trocarTema(alvo.dataset.eraSkin);
          return;
        }
        filtrarPelaEra(alvo.hasAttribute('data-era-sorte') ? '' : ($('#busca-comandos')?.value || '').trim());
      });
    }

    if (tema === 'youtube-2008') {
      const busca = marcarWidget(document.createElement('form'));
      busca.className = 'era-yt-busca';
      busca.innerHTML = '<label class="sr-only" for="era-yt-q">Pesquisar vídeos</label>'
        + '<input id="era-yt-q" type="text" placeholder="Pesquisar">'
        + '<select aria-label="Ordenar"><option>Relevância</option><option>Data</option><option>Visualizações</option></select>'
        + '<button type="submit">Pesquisar</button>'
        + '<a class="era-yt-upload" href="/divulgar">Enviar</a>';
      $('.abas')?.after(busca);
      busca.addEventListener('submit', (evento) => {
        evento.preventDefault();
        filtrarPelaEra(busca.querySelector('input').value);
      });
      busca.querySelector('.era-yt-upload')?.addEventListener('click', (evento) => {
        evento.preventDefault();
        abrirPagina('divulgar');
      });

      const corpo = $('#pagina-comandos .janela-corpo');
      const grade = $('#lista-comandos');
      if (!corpo || !grade) return;

      const faixas = trilhaYoutube();
      const faixaInicial = faixas.length ? faixas[hashYoutube('mila-os') % faixas.length] : null;
      ytFaixaAtual = faixaInicial;

      const coluna = marcarWidget(document.createElement('div'));
      coluna.className = 'era-yt-coluna';

      const player = document.createElement('div');
      player.className = 'era-yt-player';
      player.innerHTML = '<div class="era-yt-tela" role="button" tabindex="0" aria-label="Reproduzir o vídeo do Mila OS">'
        + '<div class="era-yt-frame" id="era-yt-frame"><div id="era-yt-player-alvo"></div></div>'
        + '<div class="era-yt-letras" id="era-yt-letras" aria-hidden="true"></div>'
        + '<div class="era-yt-aviso" id="era-yt-aviso" role="status" aria-live="polite"></div>'
        + '<button class="era-yt-play" type="button" tabindex="-1" aria-hidden="true">▶</button></div>'
        + '<div class="era-yt-video-info"><h2>Mila OS — manual de comandos</h2>'
        + '<span class="era-yt-contagem">' + formatarViewsYoutube(ytViews) + '</span>'
        + '<div class="era-yt-acoes"><span class="era-yt-estrelas">'
        + [1, 2, 3, 4, 5].map((n) => '<button type="button" data-estrela="' + n + '" aria-label="Avaliar com ' + n + ' estrelas">★</button>').join('')
        + '</span><button class="era-yt-sub" type="button" aria-pressed="false">Inscrever-se</button>'
        + '</div></div>'
        + '<p class="era-yt-descricao">Comandos da Mila em vídeo. Clique em um vídeo relacionado para tocar o clipe e abrir o manual da função.</p>'
        + '<p class="era-yt-playlist">' + escapar(avisoPlaylistYoutube())
        + ' <a href="' + escapar(linkPlaylistYoutube()) + '" target="_blank" rel="noopener noreferrer">Abrir a playlist</a></p>';
      coluna.appendChild(player);

      const tela = player.querySelector('.era-yt-tela');
      if (faixaInicial && tela) {
        const poster = 'url("https://i.ytimg.com/vi/' + encodeURIComponent(faixaInicial.id) + '/hqdefault.jpg")';
        tela.style.backgroundImage = poster;
        tela.style.setProperty('--yt-poster', poster);
        tela.setAttribute('aria-label', 'Reproduzir ' + faixaInicial.artista + ' — ' + faixaInicial.titulo);
      }
      player.querySelector('#era-yt-aviso')?.addEventListener('click', (evento) => evento.stopPropagation());
      const tocarInicial = () => {
        if (tela?.classList.contains('tocando') || tela?.classList.contains('sem-api')) return;
        tocarFaixaYoutube(ytFaixaAtual || faixaInicial, null);
      };
      tela?.addEventListener('click', tocarInicial);
      tela?.addEventListener('keydown', (evento) => {
        if (evento.key !== 'Enter' && evento.key !== ' ') return;
        evento.preventDefault();
        tocarInicial();
      });

      player.querySelectorAll('[data-estrela]').forEach((estrela) => {
        estrela.addEventListener('click', () => {
          const nota = Number(estrela.dataset.estrela);
          player.querySelectorAll('[data-estrela]').forEach((s, i) => s.classList.toggle('acesa', i < nota));
          Som.tocar('notify');
        });
      });
      const inscrever = player.querySelector('.era-yt-sub');
      inscrever?.addEventListener('click', () => {
        const ativo = inscrever.getAttribute('aria-pressed') !== 'true';
        inscrever.setAttribute('aria-pressed', String(ativo));
        inscrever.textContent = ativo ? 'Inscrito' : 'Inscrever-se';
        Som.tocar('click');
      });

      const meta = marcarWidget(document.createElement('aside'));
      meta.className = 'era-yt-meta';
      grade.before(coluna);

      const manual = marcarWidget(document.createElement('section'));
      manual.id = 'era-yt-manual';
      manual.className = 'era-yt-manual era-yt-manual-inline';
      manual.hidden = true;
      manual.tabIndex = -1;
      manual.setAttribute('role', 'region');
      manual.setAttribute('aria-labelledby', 'era-yt-manual-titulo');
      manual.innerHTML = '<div class="era-yt-janela">'
        + '<div class="era-yt-janela-barra"><span class="era-yt-manual-titulo" id="era-yt-manual-titulo">Manual de Comandos</span>'
        + '<button type="button" aria-label="Fechar manual" data-fechar-manual>✕</button></div>'
        + '<div class="era-yt-janela-corpo">'
        + '<p class="era-yt-manual-cat"></p>'
        + '<h2 class="era-yt-manual-nome"></h2>'
        + '<p class="era-yt-manual-desc"></p>'
        + '<div class="era-yt-manual-linha"><strong>Como usar</strong><code class="era-yt-manual-uso"></code></div>'
        + '<div class="era-yt-manual-linha"><strong>Exemplo</strong><span class="era-yt-manual-exemplo"></span></div>'
        + '<p class="era-yt-manual-musica"></p>'
        + '</div></div>';
      meta.appendChild(manual);
      meta.appendChild(grade);
      coluna.after(meta);

      if (faixaInicial) {
        // Só depois de entrar no DOM: estas funções buscam o player no documento.
        atualizarVideoYoutube(null, faixaInicial);
        espalharLetrasYoutube(faixaInicial);
        prepararPlayerYoutube(faixaInicial);
      }
      manual.addEventListener('click', (evento) => {
        if (evento.target.closest('[data-fechar-manual]')) fecharManualYoutube();
      });
      manual.addEventListener('keydown', (evento) => {
        if (evento.key === 'Escape') fecharManualYoutube();
      });
    }

    if (tema === 'pinterest-2012') {
      const busca = marcarWidget(document.createElement('form'));
      busca.className = 'era-pi-busca';
      busca.innerHTML = '<label class="sr-only" for="era-pi-q">Pesquisar pins</label>'
        + '<input id="era-pi-q" type="text" placeholder="Buscar pins">'
        + '<button type="submit">Pesquisar</button>';
      topo.appendChild(busca);
      busca.addEventListener('submit', (evento) => {
        evento.preventDefault();
        filtrarPelaEra(busca.querySelector('input').value);
      });
    }

    if (tema === 'tumblr') {
      const busca = marcarWidget(document.createElement('form'));
      busca.className = 'era-tb-busca';
      busca.innerHTML = '<label class="sr-only" for="era-tb-q">Buscar no dashboard</label>'
        + '<input id="era-tb-q" type="search" placeholder="Buscar no dashboard">'
        + '<button type="submit">Buscar</button>';
      topo.appendChild(busca);
      busca.addEventListener('submit', (evento) => {
        evento.preventDefault();
        filtrarPelaEra(busca.querySelector('input').value);
      });
    }

    if (tema === 'cn-2000s') {
      const faixa = marcarWidget(document.createElement('div'));
      faixa.className = 'era-cn-marquee';
      faixa.id = 'era-marquee';
      faixa.innerHTML = '<span>NOVOS COMANDOS DA MILA! <b>Confira o manual</b> · <b>Ranking da doceria</b> · <b>Loja</b> · </span>';
      topo.after(faixa);
    }
  }

  function sincronizarTarefas() {
    const trilha = $('.rodape .tarefas');
    if (!trilha || !TEMAS_SISTEMA.includes(estado.tema)) return;
    let caixa = trilha.querySelector('.tarefas-janelas');
    if (!caixa) {
      caixa = document.createElement('span');
      caixa.className = 'tarefas-janelas';
      trilha.appendChild(caixa);
    }
    caixa.replaceChildren(...Array.from(estado.janelasAbertas).map((nome) => {
      const pagina = $('#pagina-' + nome);
      const botao = document.createElement('button');
      botao.type = 'button';
      botao.className = 'tarefa-item' + (pagina?.classList.contains('ativa') ? ' atual' : '');
      botao.dataset.tarefaPagina = nome;
      botao.textContent = ABAS_BASE[nome] || nome;
      botao.addEventListener('click', () => {
        const janela = pagina?.querySelector('.janela');
        if (janela && janela.style.display === 'none' && estado.tarefaMinimizada === nome) {
          janela.style.display = '';
          estado.tarefaMinimizada = null;
        }
        abrirPagina(nome);
      });
      return botao;
    }));
  }

  // ── Carregamento e aberturas ──────────────────────────────────────

  function movimentoReduzido() {
    return Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  }

  function sortearVariante() {
    const parametro = new URLSearchParams(window.location.search).get('abertura');
    const forcar = parametro === null || parametro === '' ? null : Number(parametro);
    if (forcar === 0 || forcar === 1) return forcar;
    if (window.crypto?.getRandomValues) {
      const byte = new Uint8Array(1);
      window.crypto.getRandomValues(byte);
      return byte[0] % 2;
    }
    return Math.random() < 0.5 ? 0 : 1;
  }

  window.__milaSortearAbertura = sortearVariante;

  function encerrarAbertura() {
    const overlay = $('#abertura-era');
    if (!overlay || overlay.hidden) return;
    overlay.hidden = true;
    overlay.removeAttribute('data-abertura-tema');
    overlay.removeAttribute('data-abertura-variante');
    overlay.removeAttribute('data-abertura-estilo');
    document.body.classList.remove('abertura-ativa');
    window.clearTimeout(estado.aberturaTimer);
    estado.aberturaTimer = null;
    estado.aberturaAtiva = false;
    document.removeEventListener('pointerdown', encerrarAbertura);
    document.removeEventListener('keydown', encerrarAbertura);
  }

  // O site abre direto na era escolhida: as telas de abertura continuam
  // cadastradas em ABERTURAS (e disponíveis para QA), mas não interrompem
  // mais a navegação. Troque para true para reativá-las.
  const MOSTRAR_ABERTURA = false;

  function mostrarAbertura(tema) {
    if (!MOSTRAR_ABERTURA) {
      encerrarAbertura();
      return;
    }
    const pares = ABERTURAS[tema];
    const overlay = $('#abertura-era');
    if (!pares || !overlay) return;
    encerrarAbertura();
    const indice = sortearVariante();
    const dados = pares[indice];
    const identidade = TEMAS[tema];
    const marca = overlay.querySelector('.abertura-marca');
    const sub = overlay.querySelector('.abertura-sub');
    const corpo = overlay.querySelector('.abertura-corpo');
    marca.textContent = dados.marca;
    sub.textContent = dados.sub;
    corpo.replaceChildren(...dados.linhas.map((linha) => {
      const item = document.createElement('p');
      item.className = 'abertura-linha';
      item.textContent = linha;
      return item;
    }));
    overlay.dataset.aberturaTema = tema;
    overlay.dataset.aberturaVariante = indice === 0 ? 'a' : 'b';
    overlay.dataset.aberturaEstilo = dados.estilo;
    overlay.setAttribute('aria-label', `Abrindo ${identidade.nome}: ${dados.rotulo}`);
    const legenda = $('#abertura-legenda');
    if (legenda) legenda.textContent = `Abrindo ${identidade.nome}: ${dados.rotulo}.`;
    overlay.hidden = false;
    document.body.classList.add('abertura-ativa');
    estado.aberturaAtiva = true;
    window.__milaAberturaAtual = {
      tema, indice, variante: indice === 0 ? 'a' : 'b', rotulo: dados.rotulo,
    };
    document.addEventListener('pointerdown', encerrarAbertura);
    document.addEventListener('keydown', encerrarAbertura);
    estado.aberturaTimer = window.setTimeout(encerrarAbertura, movimentoReduzido() ? 0 : 900);
  }

  // ── Loading PS2 (Tumblr e Google 1999) ─────────────────────────────
  let ps2Timer = null;
  let ps2Ciclo = null;
  let ps2Finalizar = null;

  function criarLoaderPs2() {
    const existente = $('#era-ps2');
    if (existente) return existente;
    const overlay = document.createElement('div');
    overlay.id = 'era-ps2';
    overlay.className = 'era-ps2';
    overlay.hidden = true;
    overlay.setAttribute('role', 'status');
    overlay.setAttribute('aria-live', 'polite');
    overlay.setAttribute('aria-label', 'Carregando Mila no estilo PlayStation 2');
    const cubo = '<div class="era-ps2-cubo"><i></i><i></i><i></i><i></i><i></i><i></i></div>';
    overlay.innerHTML = '<div class="era-ps2-tela" aria-hidden="true">'
      + '<div class="era-ps2-topo"><span>PLAYSTATION 2</span><span class="era-ps2-mem">MEMORY CARD (8MB)</span></div>'
      + '<div class="era-ps2-cena">' + cubo + cubo + cubo + '</div>'
      + '<div class="era-ps2-jogo"><p class="era-ps2-genero"></p><h1 class="era-ps2-nome"></h1><p class="era-ps2-dica"></p></div>'
      + '<div class="era-ps2-loading"><span class="era-ps2-disco"></span>'
      + '<span class="era-ps2-texto">Now Loading</span>'
      + '<span class="era-ps2-pontos"><i></i><i></i><i></i></span>'
      + '<span class="era-ps2-barra"><i></i></span></div>'
      + '<p class="era-ps2-rodape">Licensed by Mila Computer Entertainment</p>'
      + '</div>';
    document.body.appendChild(overlay);
    return overlay;
  }

  function iniciarCarregamentoPs2(tema, silencioso = false) {
    const overlay = criarLoaderPs2();
    if (!overlay || movimentoReduzido()) {
      mostrarAbertura(tema);
      return;
    }
    window.clearInterval(ps2Ciclo);
    window.clearTimeout(ps2Timer);
    if (ps2Finalizar) {
      document.removeEventListener('pointerdown', ps2Finalizar);
      document.removeEventListener('keydown', ps2Finalizar);
      ps2Finalizar = null;
    }
    let indice = 0;
    let encerrado = false;
    const barra = overlay.querySelector('.era-ps2-barra i');
    const pintar = () => {
      const jogo = PS2_JOGOS[indice % PS2_JOGOS.length];
      overlay.dataset.forma = jogo.forma;
      overlay.style.setProperty('--ps2-cor', jogo.cor);
      overlay.querySelector('.era-ps2-nome').textContent = jogo.nome;
      overlay.querySelector('.era-ps2-genero').textContent = jogo.genero;
      overlay.querySelector('.era-ps2-dica').textContent = jogo.dica;
      if (barra) {
        barra.style.animation = 'none';
        void barra.offsetWidth;
        barra.style.animation = '';
      }
    };
    const finalizar = () => {
      if (encerrado) return;
      encerrado = true;
      window.clearInterval(ps2Ciclo);
      window.clearTimeout(ps2Timer);
      overlay.classList.add('saindo');
      ps2Timer = window.setTimeout(() => {
        overlay.hidden = true;
        overlay.classList.remove('saindo');
        document.body.classList.remove('era-carregando');
        window.__milaCarregando = false;
        document.removeEventListener('pointerdown', finalizar);
        document.removeEventListener('keydown', finalizar);
        if (ps2Finalizar === finalizar) ps2Finalizar = null;
        mostrarAbertura(tema);
      }, 240);
    };
    ps2Finalizar = finalizar;

    overlay.hidden = false;
    overlay.classList.remove('saindo');
    document.body.classList.add('era-carregando');
    window.__milaCarregando = true;
    if (!silencioso) {
      Som.ligar();
      Som.tocar('startup');
    }
    pintar();

    ps2Ciclo = window.setInterval(() => {
      indice += 1;
      pintar();
      if (indice >= PS2_JOGOS.length) window.clearInterval(ps2Ciclo);
    }, 760);

    ps2Timer = window.setTimeout(finalizar, 2700);
    document.addEventListener('pointerdown', finalizar);
    document.addEventListener('keydown', finalizar);
  }

  function revelarTema(tema) {
    if (PS2_TEMAS.includes(tema)) {
      iniciarCarregamentoPs2(tema, true);
      return;
    }
    mostrarAbertura(tema);
  }

  function iniciarCarregamento(tema, silencioso = false) {
    if (PS2_TEMAS.includes(tema)) {
      iniciarCarregamentoPs2(tema, silencioso);
      return;
    }
    const loader = $('#era-loader');
    if (!loader) {
      mostrarAbertura(tema);
      return;
    }
    const dados = CARREGAMENTOS[tema] || CARREGAMENTOS[TEMA_PADRAO];
    const marca = loader.querySelector('.era-loader-marca');
    const status = loader.querySelector('.era-loader-status');
    const pct = loader.querySelector('.era-loader-pct');
    const barra = loader.querySelector('.era-loader-barra i');
    if (marca) marca.textContent = dados[0];
    if (status) status.textContent = dados[1];
    if (pct) pct.textContent = '';
    if (barra) barra.style.width = '0%';

    let encerrado = false;
    const finalizar = () => {
      if (encerrado) return;
      encerrado = true;
      window.clearInterval(estado.carregandoTimer);
      window.clearTimeout(estado.carregandoTimer);
      loader.hidden = true;
      document.body.classList.remove('era-carregando');
      document.removeEventListener('pointerdown', finalizar);
      document.removeEventListener('keydown', finalizar);
      window.__milaCarregando = false;
      mostrarAbertura(tema);
    };

    loader.hidden = false;
    document.body.classList.add('era-carregando');
    window.__milaCarregando = true;
    if (!silencioso) {
      Som.ligar();
      Som.tocar('startup');
    }
    document.addEventListener('pointerdown', finalizar);
    document.addEventListener('keydown', finalizar);

    if (movimentoReduzido()) {
      if (barra) barra.style.width = '100%';
      if (pct) pct.textContent = '100%';
      finalizar();
      return;
    }

    const passos = [12, 38, 64, 86, 100];
    let indice = 0;
    estado.carregandoTimer = window.setInterval(() => {
      if (encerrado) return;
      const valor = passos[indice];
      if (barra) barra.style.width = valor + '%';
      if (pct) pct.textContent = valor + '%';
      indice += 1;
      if (indice >= passos.length) {
        window.clearInterval(estado.carregandoTimer);
        estado.carregandoTimer = window.setTimeout(finalizar, 240);
      }
    }, 220);
  }

  // ── Inicialização ──────────────────────────────────────────────────

  function iniciar() {
    if (EMBED_SHELL) document.body.classList.add('embed-win98');
    let inicial = TEMA_PADRAO;
    // O desktop é a porta de entrada do site. Skins isoladas só abrem por
    // ?theme=<id> (ou dentro das janelas do shell, com ?embed=win98).
    try {
      const urlTheme = new URLSearchParams(window.location.search).get('theme');
      if (temaValido(urlTheme)) inicial = urlTheme;
    } catch (_) { /* modo privado */ }
    criarHudEra();
    criarLoaderEra();
    aplicarTemaCore(inicial);
    iniciarCarregamento(inicial, Boolean(EMBED_SHELL));

    ligarNavegacao();
    ligarManual();
    ligarRanking();
    ligarCarteira();
    ligarAudioHack();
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
