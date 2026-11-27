const assert = require('assert/strict');

// TEMAS replicado do app.js (fonte da verdade para este teste)
const TEMAS = {
  win98: {
    nome: 'Windows 98', emoji: '🪟', cores: ['#008080', '#000080', '#c0c0c0', '#ffffff'],
    desc: 'Clássico, cinza 3D, barra de tarefas.',
    marca: 'Windows 98', subtitulo: 'Mila · Iniciar', titulo: 'Mila | Windows 98',
    corNavegador: '#000080',
    abas: { comandos: 'Manual', ranking: 'Destaques', loja: 'Loja', carteira: 'Perfil', pokemon: 'Pokémon', divulgar: 'Divulgar', criadora: 'Criador', referencias: 'Sobre' },
    rodape: 'Mila · Windows 98', tituloRanking: 'Destaques do Sistema', tituloLoja: 'Painel de Controle', tituloPerfil: 'Meu Computador'
  },
  win7: {
    nome: 'Windows 7', emoji: '🪟', cores: ['#0078d7', '#1a9fff', '#e8f2fe', '#ffffff'],
    desc: 'Aero Glass, transparência, taskbar.',
    marca: 'Windows 7', subtitulo: 'Mila · Iniciar', titulo: 'Mila | Windows 7',
    corNavegador: '#0078d7',
    abas: { comandos: 'Manual', ranking: 'Destaques', loja: 'Loja', carteira: 'Perfil', pokemon: 'Pokémon', divulgar: 'Divulgar', criadora: 'Criador', referencias: 'Sobre' },
    rodape: 'Mila · Windows 7', tituloRanking: 'Destaques do Sistema', tituloLoja: 'Painel de Controle', tituloPerfil: 'Meu Computador'
  },
  ddtank: {
    nome: 'DDTANK', emoji: '💣', cores: ['#1a0a2e', '#ff3366', '#ffcc00', '#00ffcc'],
    desc: 'Estilo jogo de artilharia, explosões, ângulos.',
    marca: 'DDTANK', subtitulo: 'Mila · Batalha', titulo: 'Mila | DDTANK',
    corNavegador: '#1a0a2e',
    abas: { comandos: 'Manual', ranking: 'Destaques', loja: 'Loja', carteira: 'Perfil', pokemon: 'Pokémon', divulgar: 'Divulgar', criadora: 'Criador', referencias: 'Sobre' },
    rodape: 'Mila · DDTANK', tituloRanking: 'Ranking de Artilheiros', tituloLoja: 'Arsenal', tituloPerfil: 'Quartel General'
  },
  facebook: {
    nome: 'Facebook', emoji: '📘', cores: ['#3b5998', '#4e69a2', '#e9ebee', '#ffffff'],
    desc: 'Feed, páginas e comunidade.',
    marca: 'facebook', subtitulo: 'Mila · Amigos', titulo: 'Mila | Facebook',
    corNavegador: '#3b5998',
    abas: { comandos: 'Manual', ranking: 'Destaques', loja: 'Loja', carteira: 'Perfil', pokemon: 'Pokémon', divulgar: 'Divulgar', criadora: 'Criador', referencias: 'Sobre' },
    rodape: 'Mila · Facebook', tituloRanking: 'Pessoas em destaque', tituloLoja: 'Loja da Mila', tituloPerfil: 'Perfil'
  },
  gplus: {
    nome: 'Google+', emoji: '➕', cores: ['#db4437', '#f4b400', '#f1f1f1', '#ffffff'],
    desc: 'Círculos, novidades e comunidades.',
    marca: 'Google+', subtitulo: 'Mila · Comandos', titulo: 'Mila - Google+',
    corNavegador: '#db4437',
    abas: { comandos: 'Comandos', ranking: 'Círculos', loja: 'Loja', carteira: 'Perfil', pokemon: 'Pokémon', divulgar: 'Divulgar', criadora: 'Criador', referencias: 'Sobre' },
    rodape: 'Mila · Google+', tituloRanking: 'Pessoas em destaque', tituloLoja: 'Loja', tituloPerfil: 'Perfil'
  },
  skype: {
    nome: 'Skype', emoji: '💬', cores: ['#00aff0', '#7fba00', '#dcf4ff', '#ffffff'],
    desc: 'Conversas, contatos e chamadas.',
    marca: 'Skype', subtitulo: 'Mila · contatos', titulo: 'Mila | Skype',
    corNavegador: '#00aff0',
    abas: { comandos: 'Conversas', ranking: 'Contatos', loja: 'Loja', carteira: 'Perfil', pokemon: 'Pokémon', divulgar: 'Divulgar', criadora: 'Criador', referencias: 'Sobre' },
    rodape: 'Mila · Skype', tituloRanking: 'Pessoas em destaque', tituloLoja: 'Loja', tituloPerfil: 'Perfil'
  },
};

const ORDEM_TEMAS = Object.keys(TEMAS);
const PAGINAS_IDS = ['comandos', 'ranking', 'loja', 'carteira', 'pokemon', 'divulgar', 'criadora', 'referencias'];

console.log('[test-temas] TEMAS encontrados:', ORDEM_TEMAS);

let passou = 0;
let falhou = 0;

function testar(nome, fn) {
  try {
    fn();
    console.log(`  ✓ ${nome}`);
    passou++;
  } catch (e) {
    console.error(`  ✗ ${nome}`);
    console.error(`    ${e.message}`);
    falhou++;
  }
}

function assertDefinido(valor, msg) {
  if (valor === undefined || valor === null || valor === '') {
    throw new Error(`${msg}: recebeu ${String(valor)}`);
  }
}

// 1. Cada skin tem todos os campos obrigatórios
ORDEM_TEMAS.forEach(temaId => {
  const t = TEMAS[temaId];
  testar(`${temaId}: tem nome`, () => assertDefinido(t.nome, 'nome'));
  testar(`${temaId}: tem emoji`, () => assertDefinido(t.emoji, 'emoji'));
  testar(`${temaId}: tem cores (array >= 4)`, () => {
    assert.ok(Array.isArray(t.cores) && t.cores.length >= 4, 'cores');
  });
  testar(`${temaId}: tem desc`, () => assertDefinido(t.desc, 'desc'));
  testar(`${temaId}: tem marca`, () => assertDefinido(t.marca, 'marca'));
  testar(`${temaId}: tem subtitulo`, () => assertDefinido(t.subtitulo, 'subtitulo'));
  testar(`${temaId}: tem titulo`, () => assertDefinido(t.titulo, 'titulo'));
  testar(`${temaId}: tem corNavegador`, () => assertDefinido(t.corNavegador, 'corNavegador'));
  testar(`${temaId}: tem rodape`, () => assertDefinido(t.rodape, 'rodape'));
  testar(`${temaId}: tem tituloRanking`, () => assertDefinido(t.tituloRanking, 'tituloRanking'));
  testar(`${temaId}: tem tituloLoja`, () => assertDefinido(t.tituloLoja, 'tituloLoja'));
  testar(`${temaId}: tem tituloPerfil`, () => assertDefinido(t.tituloPerfil, 'tituloPerfil'));
  testar(`${temaId}: tem abas (objeto)`, () => {
    assert.ok(t.abas && typeof t.abas === 'object', 'abas é objeto');
  });
});

// 2. Cada skin × cada página: rótulo da aba existe e não é undefined
ORDEM_TEMAS.forEach(temaId => {
  const t = TEMAS[temaId];
  const padrao = TEMAS.facebook; // fallback base
  PAGINAS_IDS.forEach(paginaId => {
    testar(`${temaId} × ${paginaId}: aba tem rótulo`, () => {
      const rotulo = t.abas?.[paginaId] ?? padrao.abas?.[paginaId];
      assertDefinido(rotulo, `rótulo da aba ${paginaId}`);
    });
  });
});

// 3. Facebook (fallback) tem todas as 8 páginas mapeadas
PAGINAS_IDS.forEach(paginaId => {
  testar(`facebook (fallback) × ${paginaId}: aba tem rótulo`, () => {
    assertDefinido(TEMAS.facebook.abas?.[paginaId], `fallback ${paginaId}`);
  });
});

// 4. Não há "undefined" literal em nenhum rótulo
ORDEM_TEMAS.forEach(temaId => {
  const t = TEMAS[temaId];
  Object.values(t.abas || {}).forEach(rotulo => {
    testar(`${temaId}: rótulo não é "undefined"`, () => {
      assert.notEqual(rotulo, 'undefined', 'rótulo literal "undefined"');
    });
  });
});

// 5. Cores de navegação são hex válidas
ORDEM_TEMAS.forEach(temaId => {
  testar(`${temaId}: corNavegador é hex válida`, () => {
    assert.ok(/^#[0-9a-fA-F]{6}$/.test(TEMAS[temaId].corNavegador), 'formato hex');
  });
});

// 6. Marcas não são vazias e não contêm "undefined"
ORDEM_TEMAS.forEach(temaId => {
  testar(`${temaId}: marca não contém "undefined"`, () => {
    const marca = TEMAS[temaId].marca;
    assert.notEqual(marca, 'undefined');
    assert.ok(marca && marca.length > 0);
  });
});

// 7. Títulos de página compostos não seriam undefined
ORDEM_TEMAS.forEach(temaId => {
  PAGINAS_IDS.forEach(paginaId => {
    testar(`${temaId} × ${paginaId}: título composto teria partes`, () => {
      const t = TEMAS[temaId];
      const h1 = t.abas?.[paginaId] ?? 'Título da Página'; // simula h1 da página
      const marca = t.marca;
      assertDefinido(h1, 'h1 simulado');
      assertDefinido(marca, 'marca');
      const composto = h1 ? `${h1} | ${marca}` : t.titulo;
      assertDefinido(composto, 'título composto');
    });
  });
});

console.log(`\n[test-temas] ${passou} passaram, ${falhou} falharam`);
if (falhou > 0) {
  process.exitCode = 1;
}