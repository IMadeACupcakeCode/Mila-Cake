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
    win7: {
      ...TEMA_BASE, tipo: 'sistema', epoca: '2009',
      nome: 'Windows 7', cores: ['#0078d7', '#1a9fff', '#e8f2fe', '#ffffff'],
      desc: 'Aero Glass, transparência e taskbar.',
      marca: 'Windows 7', subtitulo: 'Mila · Iniciar', titulo: 'Mila | Windows 7', corNavegador: '#0078d7',
      rodape: 'Mila · Windows 7',
      tituloRanking: 'Destaques do Sistema', tituloLoja: 'Painel de Controle', tituloPerfil: 'Meu Computador',
      tituloPaginas: { ...TITULOS_BASE, ranking: 'Destaques do Sistema', loja: 'Painel de Controle', carteira: 'Meu Computador', criadora: 'Criador do Sistema', referencias: 'Sobre o Sistema' },
    },
    vista: {
      ...TEMA_BASE, tipo: 'sistema', epoca: '2007',
      nome: 'Windows Vista', cores: ['#4a9bd8', '#cfe8ff', '#eaf6ff', '#ffffff'],
      desc: 'Aero frio, UAC e gadgets na lateral.',
      marca: 'Windows Vista', subtitulo: 'Mila · Iniciar', titulo: 'Mila | Windows Vista', corNavegador: '#4a9bd8',
      rodape: 'Mila · Windows Vista',
      tituloRanking: 'Destaques do Sistema', tituloLoja: 'Painel de Controle', tituloPerfil: 'Meu Computador',
      tituloPaginas: { ...TITULOS_BASE, ranking: 'Destaques do Sistema', loja: 'Painel de Controle', carteira: 'Meu Computador', criadora: 'Criador do Sistema', referencias: 'Sobre o Sistema' },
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
      ...TEMA_BASE, tipo: 'site', epoca: '2008',
      nome: 'YouTube 2008', cores: ['#ffffff', '#cc0000', '#666666', '#e5e5e5'],
      desc: 'Player cinza, cinco estrelas e Broadcast Yourself.',
      marca: 'YouTube', subtitulo: 'Broadcast Yourself', titulo: 'YouTube', corNavegador: '#ffffff',
      rodape: 'YouTube · 2008',
      abas: { ...ABAS_BASE, comandos: 'Vídeos', ranking: 'Most Viewed' },
      tituloPaginas: { ...TITULOS_BASE, comandos: 'Vídeos da Mila', ranking: 'Most Viewed', criadora: 'Canal da Mila', referencias: 'Sobre o canal' },
    },
    'twitter-2012': {
      ...TEMA_BASE, tipo: 'site', epoca: '2012',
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
      ...TEMA_BASE, tipo: 'site', epoca: '2012',
      nome: 'Tumblr', cores: ['#36465d', '#00b8ff', '#dfe6f3', '#ffffff'],
      desc: 'Dashboard azul escuro, reblogs e notas.',
      marca: 'tumblr.', subtitulo: 'dashboard', titulo: 'Tumblr', corNavegador: '#36465d',
      rodape: 'tumblr. · 2012',
      abas: { ...ABAS_BASE, comandos: 'Dashboard', ranking: 'Destaques' },
      tituloPaginas: { ...TITULOS_BASE, comandos: 'Dashboard da Mila', ranking: 'Destaques do dashboard', loja: 'Loja', carteira: 'Perfil', criadora: 'Sobre o blog', referencias: 'Sobre o blog' },
    },
    facebook: {
      ...TEMA_BASE, tipo: 'site', epoca: '2012',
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
    win7: {
      barra: 'Rede', tituloPt: 'Mila está offline', tituloEn: 'Mila is offline',
      codigoPt: 'SERVIÇO INDISPONÍVEL', codigoEn: 'SERVICE UNAVAILABLE', codigoNum: 'ERR_0x4D49',
      descPt: 'O sistema não conseguiu alcançar o serviço da Mila.',
      descEn: "The system could not reach Mila's service.",
      statusPt: 'CONECTANDO', statusEn: 'CONNECTING',
      botaoPt: 'Tentar novamente', botaoEn: 'Try again',
      rodapePt: 'A conexão é verificada a cada 30 segundos.', rodapeEn: 'The connection is checked every 30 seconds.',
    },
    vista: {
      barra: 'Rede', tituloPt: 'Mila está offline', tituloEn: 'Mila is offline',
      codigoPt: 'SERVIÇO INDISPONÍVEL', codigoEn: 'SERVICE UNAVAILABLE', codigoNum: 'ERR_0x4D49',
      descPt: 'O sistema não conseguiu alcançar o serviço da Mila.',
      descEn: "The system could not reach Mila's service.",
      statusPt: 'CONECTANDO', statusEn: 'CONNECTING',
      botaoPt: 'Tentar novamente', botaoEn: 'Try again',
      rodapePt: 'A conexão é verificada a cada 30 segundos.', rodapeEn: 'The connection is checked every 30 seconds.',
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
    win7: [
      { rotulo: 'Aero deslizando', marca: 'Windows 7', sub: 'Área de trabalho', linhas: ['Iniciar', 'Buscar', 'Aero'], estilo: 'aero' },
      { rotulo: 'Taskbar subindo', marca: 'Windows 7', sub: 'Barra de tarefas', linhas: ['Iniciar', 'Manual de comandos', 'Relógio'], estilo: 'taskbar' },
    ],
    vista: [
      { rotulo: 'Painel UAC', marca: 'Windows Vista', sub: 'Permissão', linhas: ['Windows precisa da sua permissão', 'Continuar', 'Cancelar'], estilo: 'uac' },
      { rotulo: 'Sidebar Aero', marca: 'Windows Vista', sub: 'Sidebar', linhas: ['Clima', 'Relógio', 'Notas'], estilo: 'sidebar' },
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

  // Tema padrão: Windows 98
  const TEMA_PADRAO = 'win98';

  // Exposto para testes offline e para depuração no console.
  window.__milaTemas = TEMAS;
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
    try { localStorage.setItem('mila-tema', tema); } catch (_) { /* modo privado */ }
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
    if (novoId === estado.tema) { fecharPopup(true); return; }
    if (estado.trocando) return;
    const de = estado.tema;
    const para = novoId;
    const reduzido = movimentoReduzido();
    if (!comTransicao || reduzido) {
      aplicarTemaCore(para);
      mostrarAbertura(para);
      fecharPopup(true);
      return;
    }

    estado.trocando = true;
    document.body.classList.add(`saindo-${de}`);
    setTimeout(() => {
      document.body.classList.remove(`saindo-${de}`);
      aplicarTemaCore(para);
      mostrarAbertura(para);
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
    { rotulo: 'Área de trabalho', ids: ['win98', 'win7', 'vista'] },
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
            <small>${escapar(tema.desc)}</small>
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
    const temasSistema = ['win98', 'win7', 'vista'];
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

    const porPagina = estado.tema === 'google-1999' ? 10 : filtrados.length;
    const totalPaginas = Math.max(1, Math.ceil(filtrados.length / (porPagina || 1)));
    estado.paginaComandos = Math.min(estado.paginaComandos, totalPaginas - 1);
    const inicio = estado.paginaComandos * porPagina;
    const visiveis = porPagina === filtrados.length ? filtrados : filtrados.slice(inicio, inicio + porPagina);

    grade.innerHTML = visiveis.length
      ? visiveis.map((comando) => {
        const categoria = categoriasComandos[comando.categoria];
        return `
          <article class="comando-card">
            <header><span>${escapar(comando.emoji || '')}</span><div><h2>$${escapar(comando.nome)}</h2><small>${escapar(categoria?.nome || 'Mila')}</small></div></header>
            <p>${escapar(comando.descricao)}</p>
            <div class="comando-detalhes"><strong>Como usar</strong><code>${escapar(comando.uso)}</code></div>
            <div class="comando-detalhes"><strong>Exemplo</strong><span>${escapar(comando.exemplo)}</span></div>
          </article>`;
      }).join('')
      : '<p class="ajuda vazio-comandos">Nenhum comando corresponde à busca. Tente outro termo ou categoria.</p>';
    grade.querySelectorAll('.comando-card').forEach((cartao, indice) => {
      const nome = visiveis[indice]?.nome || '';
      cartao.dataset.slug = String(nome).toLowerCase()
        .replace(/[àáâãäåçèéêëìíîïñòóôõöùúûüýÿ]/g, '')
        .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      cartao.dataset.dur = String(1 + (indice % 9)) + ':' + String((indice * 7) % 60).padStart(2, '0');
    });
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
      }
      renderizarComandos();
      atualizarHudEra(estado.tema);
    } catch {
      $('#lista-comandos').innerHTML = '<p class="erro">Não consegui abrir o manual. Verifique se a Mila está conectada e tente novamente.</p>';
      $('#contagem-comandos').textContent = '';
    }
  }

  function ligarManual() {
    $('#busca-comandos')?.addEventListener('input', () => { estado.paginaComandos = 0; renderizarComandos(); });
    $('#filtro-categoria')?.addEventListener('change', () => { estado.paginaComandos = 0; renderizarComandos(); });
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
  const TEMAS_SISTEMA = ['win98', 'win7', 'vista'];
  let menuIniciarLigado = false;
  const ICONES_PAGINA = {
    computador: 'carteira', mila: 'comandos', musica: 'ranking',
    documentos: 'loja', lixeira: 'referencias',
  };

  function pedirUacVista(continuar) {
    if ($('#uac-vista')) return;
    const tela = document.createElement('div');
    tela.className = 'uac-tela';
    tela.id = 'uac-vista';
    tela.setAttribute('role', 'dialog');
    tela.setAttribute('aria-modal', 'true');
    tela.setAttribute('aria-labelledby', 'uac-titulo');
    tela.innerHTML = '<div class="uac-caixa">'
      + '<h2 id="uac-titulo">Controle de Conta de Usuário</h2>'
      + '<p>Windows precisa da sua permissão para abrir este painel.</p>'
      + '<div class="uac-botoes">'
      + '<button type="button" data-uac="cancelar">Cancelar</button>'
      + '<button type="button" data-uac="permitir">Permitir</button>'
      + '</div></div>';
    document.body.appendChild(tela);
    tela.querySelector('[data-uac="permitir"]')?.focus();

    const encerrar = () => {
      document.removeEventListener('keydown', aoTeclado, true);
      tela.remove();
    };
    const aoTeclado = (evento) => {
      if (evento.key !== 'Escape') return;
      evento.preventDefault();
      encerrar();
      Som.tocar('erro');
    };

    tela.addEventListener('click', (evento) => {
      const alvo = evento.target.closest('[data-uac]');
      if (!alvo) return;
      if (alvo.dataset.uac === 'permitir') {
        encerrar();
        Som.tocar('uac');
        continuar();
      } else {
        encerrar();
        Som.tocar('erro');
      }
    });
    document.addEventListener('keydown', aoTeclado, true);
  }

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
      icone.setAttribute('tabindex', '-1');
      icone.addEventListener('click', () => {
        $$('.icone-atalho').forEach((i) => i.classList.remove('selecionado'));
        icone.classList.add('selecionado');
      });
      icone.addEventListener('dblclick', () => {
        const tipo = icone.dataset.icone;
        if (tipo === 'visual') {
          abrirPopup();
          Som.tocar('click');
          return;
        }
        abrirPagina(ICONES_PAGINA[tipo] || 'comandos');
        Som.tocar('click');
      });
    });

    const relogio = $('.bandeja');
    if (relogio && !relogio.dataset.relogio) {
      relogio.dataset.relogio = '1';
      const atualizar = () => {
        relogio.textContent = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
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
    $$('[data-era-widget]').forEach((no) => no.remove());
    const grade = $('#lista-comandos');
    const corpo = $('#pagina-comandos .janela-corpo');
    if (grade && corpo && !corpo.contains(grade)) corpo.appendChild(grade);
  }

  function filtrarPelaEra(valor) {
    const campo = $('#busca-comandos');
    if (!campo) return;
    campo.value = valor;
    estado.paginaComandos = 0;
    renderizarComandos();
    Som.tocar('click');
  }

  function prepararChromeSite(tema) {
    limparWidgetsEra();
    const topo = $('.topo');
    if (!topo || !TEMAS_SITE.includes(tema)) return;
    topo.dataset.eraChrome = tema;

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
      const player = marcarWidget(document.createElement('div'));
      player.className = 'era-yt-player';
      player.innerHTML = '<div class="era-yt-tela" role="button" tabindex="0" aria-label="Reproduzir o vídeo">'
        + '<button class="era-yt-play" type="button" tabindex="-1" aria-hidden="true">▶</button></div>'
        + '<div class="era-yt-video-info"><h2>Mila OS — manual de comandos</h2>'
        + '<span class="era-yt-contagem">1.234.567 visualizações</span>'
        + '<div class="era-yt-acoes"><span class="era-yt-estrelas">'
        + [1, 2, 3, 4, 5].map((n) => '<button type="button" data-estrela="' + n + '" aria-label="Avaliar com ' + n + ' estrelas">★</button>').join('')
        + '</span><button class="era-yt-sub" type="button" aria-pressed="false">Inscrever-se</button>'
        + '</div></div>';
      grade?.before(player);
      const meta = marcarWidget(document.createElement('aside'));
      meta.className = 'era-yt-meta';
      meta.innerHTML = '<p><strong>Mila</strong></p>'
        + '<p class="era-yt-desc">Comandos da Mila em vídeo. Use a busca para encontrar um comando e clique na estrela para avaliar.</p>';
      player.after(meta);
      if (grade) meta.appendChild(grade);

      const tela = player.querySelector('.era-yt-tela');
      const alternar = () => {
        const tocando = player.classList.toggle('tocando');
        const play = player.querySelector('.era-yt-play');
        const contagem = player.querySelector('.era-yt-contagem');
        if (play) play.textContent = tocando ? '❚❚' : '▶';
        if (contagem) contagem.textContent = (tocando ? '1.234.568' : '1.234.567') + ' visualizações';
        Som.tocar('click');
      };
      tela?.addEventListener('click', alternar);
      tela?.addEventListener('keydown', (evento) => {
        if (evento.key !== 'Enter' && evento.key !== ' ') return;
        evento.preventDefault();
        alternar();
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
    }

    if (tema === 'twitter-2012' || tema === 'pinterest-2012') {
      const twitter = tema === 'twitter-2012';
      const busca = marcarWidget(document.createElement('form'));
      busca.className = twitter ? 'era-tw-busca' : 'era-pi-busca';
      const id = twitter ? 'era-tw-q' : 'era-pi-q';
      const rotulo = twitter ? 'Pesquisar tweets' : 'Pesquisar pins';
      busca.innerHTML = '<label class="sr-only" for="' + id + '">' + rotulo + '</label>'
        + '<input id="' + id + '" type="text" placeholder="' + (twitter ? 'Pesquisar' : 'Buscar pins') + '">'
        + '<button type="submit">' + (twitter ? 'Buscar' : 'Pesquisar') + '</button>';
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

  function mostrarAbertura(tema) {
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

  function iniciarCarregamento(tema) {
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
    Som.ligar();
    Som.tocar('startup');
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
    let inicial = TEMA_PADRAO;
    // Permite sobrepor tema pela URL: ?theme=facebook, ?theme=youtube-2008, etc.
    try {
      const urlTheme = new URLSearchParams(window.location.search).get('theme');
      if (temaValido(urlTheme)) inicial = urlTheme;
      else {
        const salvo = localStorage.getItem('mila-tema');
        if (temaValido(salvo)) inicial = salvo;
      }
    } catch (_) { /* modo privado */ }
    criarHudEra();
    criarLoaderEra();
    aplicarTemaCore(inicial);
    iniciarCarregamento(inicial);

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
