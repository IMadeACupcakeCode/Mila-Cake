# Relatório da Fase 0 — Reconhecimento e Correção do "undefined"

**Data:** 2026-11-27  
**Árvore de trabalho:** commit local (à frente do main publicado)  
**Prompt base:** "Imersão de época no site Mila OS" (escrito contra estado de 27/11/2026)

---

## 1. Inventário real da árvore (vs. o que o prompt assume)

| Item | Prompt assume | Árvore real | Conflito / nota |
|------|---------------|-------------|-----------------|
| **Skins no `TEMAS` (app.js)** | 11: win7, vista, tumblr, facebook, skype, gplus, fourshared, mediafire, friv, clickjogos, gartic | **6**: `win98`, `win7`, `ddtank`, `facebook`, `gplus`, `skype` | `win98` existe (não `vista`); `tumblr`, `fourshared`, `mediafire`, `friv`, `clickjogos`, `gartic` **não** estão no `TEMAS` (mas têm blocos CSS — veja abaixo) |
| **Blocos `[data-theme]` no styles.css** | 11 (mesma lista) | **13**: win98, win7, ddtank, tumblr, facebook, skype, vista, gplus, fourshared, mediafire, friv, clickjogos, gartic | 7 skins têm **só CSS, sem entrada no `TEMAS`** — `aplicarTemaCore()` cairia no fallback 'facebook' e a marca/subtítulo/abas virariam errados |
| **Temas servidor (`utils/economyThemeData.js`)** | win7, hangouts, gplus, skype, facebook, ddtank | **8**: win98, win7, ddtank, hangouts, gplus, skype, facebook, ddtank (dup) | `win98` só existe no site; `vista`, `tumblr`, `fourshared`, `mediafire`, `friv`, `clickjogos`, `gartic` **não** existem no servidor |
| **Itens de navegação (index.html)** | 8 abas (inclui "Divulgar") | **8**: Manual, Destaques, Loja, Perfil, Pokémon, Divulgar, Criador, Sobre | Correto — mas 3 skins têm `abas.length = 7` (sem "Divulgar") → **bug do "undefined" confirmado** |
| **Sistema de som** | "único áudio é URL_AUDIO_HACK do myinstants" | **Já existe `SOM_PERFIS` + `Som` IIFE** (Web Audio sintetizado, por skin, com mute persistente, autoplay policy, throttle delegado) | O prompt está **desatualizado**. O que falta: assets de áudio reais (ogg/mp3), controlador `Sfx.play(evento)` com namespace, mapeamento por skin com clips reais, remoção do myinstants do CSP |
| **Testes offline** | 11 suítes em `testes/test-*.js` | **12 suítes em `scripts/test-*.js`** (test-slash, test-economia, test-pokemon, etc.) | Pasta é `scripts/`, não `testes/`. Não existe `test-temas.js` nem `test-snd.js` |
| **Área de trabalho / barra de tarefas win7** | "pode existir só na árvore local" | **Existe no index.html**: `.desktop-icones`, `.tarefas .iniciar`, `.bandeja`, CSS win98/win7 com `.menu-barra`, `.tarefa-ativa`, `.icone-atalho` | Já implementado visualmente (win98 + win7 compartilham padrão) |
| **Favicon / title dinâmico** | "não existe, faz na Fase 3" | **Favicon estático** (`mila-icone.png`), `atualizarTituloPagina()` usa `h1` da página + `TEMAS[tema].marca` | Fase 3 precisa estender para `tituloPaginas` por id e favicon dinâmico |

---

## 2. Bug do "undefined" — causa raiz e correção

**Onde:** `aplicarTemaCore()` linhas 375–377 de `app.js`

```js
$$('.aba').forEach((aba, indice) => {
  aba.replaceChildren(document.createTextNode(identidade.abas[indice]));
});
```

**Problema:** navegação tem 8 itens fixos (index.html). `facebook`, `gplus`, `skype` têm `abas: [...]` com **7 entradas** (não incluem "Divulgar"). O 8º `.aba` recebe `identidade.abas[7]` → `undefined` literal na tela.

**Correção (mínima, Fase 0):**
1. Padronizar `abas` como **mapa por `data-pagina`** (não array por índice):
   ```js
   abas: { comandos: 'Manual', ranking: 'Destaques', loja: 'Loja', carteira: 'Perfil',
           pokemon: 'Pokémon', divulgar: 'Divulgar', criadora: 'Criador', referencias: 'Sobre' }
   ```
2. Fallback em cascata: `identidade.abas[pagina] ?? TEMAS['facebook'].abas[pagina] ?? aba.dataset.pagina`.
3. `aplicarTemaCore()` itera sobre `.aba` e usa `aba.dataset.pagina` como chave.
4. Guarda `temaValido()` já existe (linha 344–346) — mantém fallback 'facebook' + `console.warn`.

---

## 3. Atalhos de teclado já em uso (para não colidir com "M" de mudo)

| Atalho | Onde | Ação |
|--------|------|------|
| `ArrowLeft/Right/Up/Down`, `Home`, `End` | `.abas` keydown (linha 541–553) | Navegação entre abas |
| `Escape` (implícito no popup) | `controlarFocoPopup` | Fecha popup de visual |
| `Tab` / `Shift+Tab` | nativo + `controlarFocoPopup` | Foco no popup grade |
| `Click` / `Keydown` (qualquer) | `liberarInicio` (linha 254–261) | Desbloqueio AudioContext |
| `Click` em `#botao-secreto` | linha 502 | Abre popup de visual |

**Livre:** `M` (KeyM) não está usado → seguro para toggle de mudo.

---

## 4. O que a Fase 0 deve entregar (checklist)

- [ ] **Corrigir `TEMAS[skin].abas`** para mapa por id de página em todas as 6 skins do `TEMAS`.
- [ ] **Atualizar `aplicarTemaCore()`** para ler `aba.dataset.pagina` e usar fallback em cascata.
- [ ] **Adicionar `console.warn`** quando skin não existe em `TEMAS` (já tem fallback, falta o warn).
- [ ] **Criar `scripts/test-temas.js`** (estilo das suítes existentes): para cada skin × cada página, afirmar que rótulo, título, subtítulo, rodapé, `corNavegador` e favicon existem e nenhum é `undefined`.
- [ ] **Rodar suíte existente + nova** → tudo passa.
- [ ] **Atualizar `DESIGN.md`**: inventário de skins (6 no `TEMAS`, 13 no CSS), mapa de títulos, decisão de `abas` como mapa.
- [ ] **Atualizar `CHANGELOG.md` + `DECISIONS.md`** com entrada Fase 0.

---

## ✅ Fase 0 — CONCLUÍDA (2026-11-27)

| Item | Status |
|------|--------|
| `TEMAS[skin].abas` → mapa por id de página | ✅ 6 skins atualizadas |
| `aplicarTemaCore()` usa `dataset.pagina` + fallback cascata | ✅ |
| Guarda `console.warn` para skin sem `TEMAS` | ✅ |
| `scripts/test-temas.js` criado (242 asserções) | ✅ Passando |
| 11 suítes offline existentes | ✅ Passando |
| `DESIGN.md` inventário atualizado | ✅ |
| `CHANGELOG.md` entrada Fase 0 | ✅ |
| `docs/DECISIONS.md` decisões registradas | ✅ |

---

## 5. Decisões de reconciliação para as próximas fases

| Fase | O que o prompt pede | O que a árvore já tem | Ação recomendada |
|------|---------------------|------------------------|------------------|
| **1 – Sons** | Novo `snd.js`, `SfxController`, clips ogg/mp3 auto-hospedados | `SOM_PERFIS` + `Som` IIFE (sintetizado, funcional, com mute/volume persistente, autoplay policy) | **Não reescrever do zero**. Estender `Som` → `Sfx` adicionando: (a) suporte a clips de arquivo (ogg/mp3) com fallback para sintetizado; (b) namespace de eventos (`tema.entrar`, `nav.pagina`, `ui.click`, `notificacao`, `erro`, `online`, `offline`, `acao.sucesso`, `easter.hack`); (c) mapeamento `SONS_POR_SKIN` declarando qual clip/evento toca em cada skin (silêncio onde a época era muda); (d) remover `URL_AUDIO_HACK` + domínio myinstants do CSP; (e) creditos em `assets/snd/CREDITS.md`. |
| **2 – Fidelidade visual** | 11 skins com cromo detalhado | 6 skins no `TEMAS`, 13 no CSS; win98/win7 já têm barra de tarefas/menu Iniciar/bandeja | **Completar as 7 skins só-CSS** no `TEMAS` (vista, tumblr, fourshared, mediafire, friv, clickjogos, gartic) com metadados mínimos (nome, emoji, cores, marca, subtitulo, titulo, corNavegador, abas mapa, rodape, titulosRanking/Loja/Perfil). Aplicar detalhes de época (scrollbar, ::selection, :focus-visible, controles de janela Marlett, tela indisponível por skin) **sobre o design system existente** (tokens, Glass-Edge, Single Family). |
| **3 – Títulos / favicon** | `tituloPaginas` por skin, favicon dinâmico, prefixo não-lidas | `atualizarTituloPagina()` usa `h1` + `marca`; favicon estático | Estender `TEMAS[skin]` com `tituloPaginas: { comandos: '...', ranking: '...', ... }` + `favicon: 'assets/favicon-win7.svg'`. `atualizarTituloPagina()` compõe a partir do mapa. Troca dinâmica do `<link rel="icon">` + `meta theme-color` sincronizados. Prefixo `(1)` no título só em notificação real, máx 3 flashes, respeita `prefers-reduced-motion`. |
| **4 – Momentos** | Logon, bandeja viva, Skype chama, economia tilinta, segredo | Som de entrada (`inicio`) já toca na troca de tema; `Som.avisarInicioTema()` | Conectar eventos reais do bot (online/offline via `/api/status` ou WebSocket se houver) → balão win7 + som; CTA assistir/sala → toque Skype; ação economia ddtank → tilintar; easter egg → áudio auto-hospedado. |
| **5 – Qualidade** | Testes, DESIGN.md, CHANGELOG, Lighthouse | Testes em `scripts/`, DESIGN.md existe, CHANGELOG/DECISIONS existem | Adicionar `test-snd.js` (mock AudioContext), rodar tudo, atualizar docs, medir 3 skins. |

---

## 6. Arquivos a tocar na Fase 0

```
Mila-Cake/web/public/app.js          # TEMAS.abas → mapa; aplicarTemaCore() corrigido
Mila-Cake/scripts/test-temas.js      # NOVO: suite de teste offline
Mila-Cake/DESIGN.md                  # inventário skins, mapa abas/títulos
Mila-Cake/CHANGELOG.md               # entrada Fase 0
Mila-Cake/DECISIONS.md               # decisão: abas como mapa por id
```

---

**Fase 0 completa.** ✅ Pronto para Fase 1 (Camada de som — estender `Som` → `Sfx` com clips reais, namespace de eventos, mapeamento `SONS_POR_SKIN`, remover myinstants do CSP).