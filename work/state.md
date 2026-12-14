# Estado do projeto do Mila Cake

Atualizado em 2026-11-30. FASE 5 da re-imersÃ£o v2 concluÃ­da, com ajustes finais de abertura, carregamento, sobreposiÃ§Ã£o e telas offline por skin.

## RepositÃ³rio do bot

`Mila-Cake/`, branch `main`, remoto `https://github.com/IMadeACupcakeCode/Mila-Cake.git`. Commits `a6c0aed Teste 1`, `ab37936` e `7b53fda` enviados. Fallback de porta 3001 a 3010 em `web/server.js` e `web/standalone.js`, com `/health` retornando `{"ok":true}`. Site em `http://localhost:3000`.

## Site do bot (Mila OS), v2

`Mila-Cake/web/public/`. As 13 skins do mapa v2 estÃ£o no ar: `win98`, `win7`, `vista`, `google-1999`, `youtube-2008`, `twitter-2012`, `pinterest-2012`, `cn-2000s`, `tumblr`, `facebook`, `friv`, `mediafire` e `fourshared`. `friv` Ã© o minigame em `/pokemon`. O portfÃ³lio antigo e o diretÃ³rio `download/` foram removidos com aprovaÃ§Ã£o do operador.

`data-theme` Ã© a Ãºnica chave de estilo. `app.js` continua em IIFE, com `TEMAS`, `aplicarTemaCore()`, transiÃ§Ãµes `saindo-*` e `entrando-*`, popup de visual, `pushState` e `atualizarTituloPagina()`. `snd.js` cuida da matriz de som, unlock por gesto, mute e volume persistidos em `mila.muted` e `mila.volume`. As oito rotas reais sÃ£o manual, ranking, loja, carteira, PokÃ©mon, divulgar, criador e referÃªncias.

Cada skin tem duas aberturas sorteadas 50/50, com `window.__milaAberturas`, `window.__milaSortearAbertura` e `window.__milaAberturaAtual` disponÃ­veis para QA. O parÃ¢metro `?abertura=0|1` forÃ§a uma variante. O carregamento mostra os assets do Minecraft Classic de 2010 em 220Ã—119, com versÃ£o estÃ¡tica para `prefers-reduced-motion`. O botÃ£o de som foi removido; o evento `startup` toca jÃ¡ na tela de carregamento e tenta de novo no primeiro gesto se o navegador bloquear autoplay.

`#tela-indisponivel` agora muda de cromo e cÃ³pia por `data-theme`. `app.js` guarda `OFFLINE_COPIAS` em PT-BR e EN, foca o botÃ£o de reconexÃ£o ao abrir o alerta, repete a checagem com Escape e devolve o foco ao `skip-link` quando a conexÃ£o volta. `v2.css` traz as seis famÃ­lias visuais das 13 skins. Os nÃ³s do glitch Vaporwave saÃ­ram do HTML.

VersÃµes finais dos assets: `styles.css?v=14`, `v2.css?v=12`, `snd.js?v=16`, `app.js?v=20`. Os arquivos v2 ainda nÃ£o foram commitados; `git status` mostra alteraÃ§Ãµes em `web/public/` e novos diretÃ³rios de assets e relatÃ³rios.

## QA

FASES 0 a 5 concluÃ­das, mais os ajustes finais e as telas offline. As 13 skins foram aprovadas com P1 a P8 limpos, croma completo, aÃ§Ãµes reais, 26 aberturas sem falha, par de screenshots contra o Wayback e print cego. As 13 telas offline tambÃ©m foram aprovadas: 26 casos em dois viewports, 13 pares contra o Wayback, print cego e fluxo de reconexÃ£o sem falhas. O relatÃ³rio final estÃ¡ em `Mila-Cake/work/qa-imersao.md`; as evidÃªncias em `Mila-Cake/work/qa/`. O detalhamento histÃ³rico da v1 estÃ¡ em `work/qa-report.md`.

`node --check` passou em `app.js` e `snd.js`. A auditoria estÃ¡tica passou com 999 chaves CSS, 13 assets, 13 sons, 13 temas, 26 aberturas e 3 assets do carregamento. `semgrep` nÃ£o encontrou achados em `app.js` e `snd.js`. O QA completo cobriu 13 skins, 8 rotas e 4 viewports sem overflow e sem erros de pÃ¡gina ou recurso. A varredura final de texto encontrou zero sobreposiÃ§Ãµes nas 13 skins, 8 rotas e 2 viewports; os seis casos da barra do Windows 7 e Vista em 390 px foram refeitos com rolagem interna e capturas em `work/qa/sobreposicao/`. Com o bot offline, o HUD de site (`#tela-indisponivel` e `.era-hud`) tambÃ©m deixou de se sobrepor: `styles.css` esconde `.era-hud` em `body.bot-indisponivel`, e uma nova varredura de 208 casos (13 skins Ã— 8 rotas Ã— 2 viewports) terminou com zero conflitos. Nenhuma emoji renderizada apareceu nas 13 skins. O sorteio de 2.000 aberturas deu 977 e 1023. Uma rodada de reforÃ§o com REA (ev_41eed2e80ef94e99042db1341cbbe0c0376a76c4b2a8a1d4b1ad0bda63c22979) e Playwright repetiu 52 aberturas forÃ§adas em 1440Ã—900 e 390Ã—844, conferiu as 26 variantes por conteÃºdo e mediu o loader em 220Ã—119; os resultados estÃ£o em `Mila-Cake/work/qa/verificacao-subagente/resultado.json`. `npm run test:temas` segue indisponÃ­vel porque `scripts/test-temas.js` nÃ£o existe no checkout atual.

O QA das telas offline cobriu 13 skins em 1440Ã—900 e 390Ã—844 com `reducedMotion: reduce`: 26 casos, zero falhas, zero erros de console, foco no botÃ£o de reconexÃ£o, painel dentro da viewport e textos funcionais com pelo menos 12 px. `reconexao.json` passou por Escape, clique, retorno do foco ao `skip-link` e troca de tema com o bot offline. `work/qa/pares/offline/` guarda 13 pares e `print-cego-offline.json`. O detector do `impeccable` no servidor renderizado encontrou zero anti-padrÃµes, com uma nota histÃ³rica no tabuleiro do CN. `copy-lint` passou sem falhas. O veredito do guardiÃ£o foi APROVADA para as 13 telas.

Fechamento documental desta sessÃ£o: `Mila-Cake/work/preflight.md`, `skills-adotadas.md`, `decisoes-design.md`, `baseline/LEIAME.md` e `.opencode/skills/guardiao-epoca/SKILL.md`. RepetiÃ§Ã£o contra `http://localhost:3102`: `/health` ok, 26 casos offline sem falhas e `impeccable detect` com zero anti-padrÃµes.

## PendÃªncias

- Fazer o commit da v2 e das telas offline. Nada desta rodada foi enviado, commitado ou revisado externamente.

*Atualizado 2026-11-30: Reset hard para `0b540ba` concluÃ­do. HistÃ³rico de commits de teste e fase removeÃ­dos. UsuÃ¡rio farÃ¡ commit final com mensagem prÃ³pria. Branch estÃ¡ sincronizada com `origin/main` (21 commits Ã  frente).
- Os apÃªndices A e A.2 do master prompt nÃ£o foram colados. Boards e tabela de sons novos ficaram sem conferÃªncia.
- Medir FPS â‰¥50 no Aero. O servidor Chrome DevTools nÃ£o existe no config.
- Registrar a limitaÃ§Ã£o das capturas Flash de Cartoon Network 2006 e Friv 2009 em futuras auditorias visuais.
- A leitura direta de PNGs falhou neste modelo. Os pares e as mÃ©tricas estÃ£o disponÃ­veis para conferÃªncia em outra sessÃ£o.
- `semgrep.exe scan` no repositÃ³rio inteiro aponta 36 achados preexistentes no bot; o escopo `web/public/` ficou limpo.
- A polÃ­tica de autoplay do navegador pode adiar o `startup` atÃ© o primeiro gesto.
- `ffmpeg` nÃ£o estÃ¡ instalado. Isso sÃ³ afetaria a normalizaÃ§Ã£o se aparecesse MP3 acima de 200 KB; nenhum apareceu.
- Os fallbacks de ferramentas do gate estÃ£o em `Mila-Cake/work/pendencias.md`. Playwright local, mediÃ§Ãµes por `page.evaluate`, planejamento escrito e arquivos de estado substituÃ­ram os MCPs que falharam.
- Arquivos temporÃ¡rios do antigo portfÃ³lio fora do projeto nÃ£o foram tocados, por estarem de fora do escopo aprovado.


## Recuperação da v2 (2026-11-30, sessão atual)

O reset para `0b540ba` tinha revertido o site ao estado antigo (layout moderno pintado).
O commit `dc69248` ("Fase 5: v2 theme skins, offline screens, Wayback comparisons") foi
recuperado pelo reflog e `web/public` restaurado com
`git restore --source=dc69248 --worktree -- web/public`. Backup do estado anterior em
`%TEMP%\opencode\web-public-pre-restore`.

A v2 já contém as substituições pedidas: sem `gartic`, `skype`, `gplus` ou
`clickjogos`; `cn-2000s` e `google-1999` no lugar. Botão de som removido. Sons em
`web/public/sounds/`. Ainda pendente: decisão `vista` → `xp`, P8 do conteúdo interno
das skins de site, skip-link visível e as rotas `/api/divulgar/*` (404).
Diagnóstico em `work/fase0-reconhecimento.md`; contrato atualizado em
`work/contrato-skins.md`.

## Polimento das skins (2026-12-06)

As cinco skins de site (Google 1999, YouTube 2008, Twitter 2012, Facebook 2012
e Tumblr) passaram por uma rodada de acabamento: foco visível por teclado,
scrollbar temática, hover medido, largura de leitura e contraste conferido.
Google e Tumblr ganharam uma abertura em forma de tela de loading de PlayStation
2 (`#era-ps2`, três jogos inventados, 2,7 s, pulável).

No YouTube o Manual de Comandos saiu da janela modal e virou painel ao lado do
player; o clipe continua tocando no iframe e os relacionados abrem com 20 itens
mais o botão **Mostrar mais vídeos**, o que derrubou a altura inicial no celular
de 8.666 px para 2.286 px. Evidência e veredito em `work/qa/guardiao-polimento.md`.

QA desta rodada: `node --check` em `app.js` e `trilha.js`, 164 asserções em
`test-temas.js`, economia OK, Playwright em cinco skins e quatro larguras sem
overflow, console sem erro de página (só o 404 esperado de `/api/divulgar/*`) e
`semgrep.exe scan --config auto web/public` sem achados.

Na mesma data, `web/porta.js` passou a resolver a briga pela porta 3000: o bot
identifica o dono da porta, confirma pelo `/era.css` que é o site da Mila e
encerra só um `web/standalone.js` de QA. Se for outro programa, publica o site
na próxima porta livre (3001 a 3010) e loga o endereço. `web/standalone.js`
também reusa a porta ou cai para a próxima em vez de sair com erro.

Na skin Windows 98 o seletor de visual ficou só no atalho do desktop: o botão
"Visual" da bandeja some a partir de 761 px (onde os atalhos aparecem) e o
atalho ganhou o ícone `palette-0.png`, 32×32, no estilo do 98, além de
`role="button"`, `tabindex="0"` e abertura por Enter/Espaço. No celular, onde o
rodapé do 98 já ficava oculto, o comportamento continua o mesmo de antes.

## Fotos e player (2026-12-07)

O cartão de amigos do Facebook/Twitter trocou as iniciais por quatro fotos
locais de 40×40 (`assets/img/amigos/`), com créditos no `CREDITS.md` da pasta.
No YouTube 2008 o player passou a ser pré-carregado junto com a skin; o clique
toca a faixa dentro do gesto do usuário, o pôster cobre o play nativo até o vídeo
começar e as letras somem durante a reprodução. O estado "tocando" só entra
quando o YouTube confirma o play; se o clipe for bloqueado (autoplay, extensão ou
rede), o pôster volta com aviso e link para abrir no YouTube, sem tela preta. As
letras do Timber, Thriller, Leave Me Alone, Just the Two of Us, Lean On, Beat It,
Billie Jean e Smooth Criminal foram corrigidas. Evidência em
`work/qa/amigos-youtube.md`.

## Shell do Windows 98 (2026-12-13)

`web/public/shell98.js` e `web/public/shell98.css` fazem do 98 o shell do site. Cada skin de site abre numa janela de Internet Explorer com iframe da própria origem em `/?theme=<id>&embed=win98`: barra de título com minimizar/maximizar/fechar, menus Arquivo/Editar/Exibir/Favoritos/Ajuda, barra de ferramentas (voltar, avançar, parar, atualizar, início, favoritos), endereço, status e alça de redimensionamento. Várias janelas convivem com z-order, arraste, taskbar por janela e menu Iniciar com submenu **Programas** (10 sites).

Atalhos: ícone **Sites** no desktop e launcher no celular, Música → YouTube, Documentos → MediaFire, painel **Categorias** na página Manual e caixas em Destaques (YouTube) e Sobre (Google). O popup **Visual** no 98 abre a skin em janela em vez de trocar o tema global; `?theme=` continua abrindo uma skin sozinha e `/` sempre abre no desktop.

No modo `embed=win98`, `app.js` marca `data-embed`, esconde desktop/taskbar/popup, não grava `localStorage`, não toca o som de abertura e avisa a janela por `postMessage` quando a rota muda ou quando o usuário pede outro tema. Animações em `steps()`: wipe curto na abertura, minimizar até o botão da barra de tarefas e fechar sem zoom moderno.

QA: Playwright em 1440×900, 768×900 e 390×844 sem overflow; clipe do YouTube tocando dentro da janela (`.tocando`, letra da faixa); minimizar, maximizar, fechar, taskbar, arraste e redimensionamento medidos; `test-temas` 164/164; `test-economia` OK; `node --check` limpo; `semgrep --config auto` sem achados (uma supressão documentada no listener de `message`, que exige origem própria e iframe do próprio shell). Prints em `work/qa/shell98/`. Versões: `app.js?v=47`, `shell98.js?v=4`, `shell98.css?v=4`. Nada commitado.

## Responsivo do shell (2026-12-14)

Varredura de 320 a 1920 com janelas abertas: sem overflow horizontal em nenhuma largura; janelas sempre dentro da tela acima da taskbar/barra. Janelas se reencaixam ao redimensionar o navegador (`reencaixarJanelas`, debounce de 120 ms) e voltam ao tamanho de desktop quando a tela cresce.

Celular (até 760 px): barra de janelas fixa de 34 px com um botão por janela (o ativo rola para o centro), janela ocupa a tela menos a barra, menus e status somem, barra do IE fica só com voltar/avançar/início em botões de 28 px, endereço visível. `viewport-fit=cover` e `env(safe-area-inset-bottom)` na barra e no launcher.

Taskbar: `.tarefas` com `flex: 1 1 0%` e `.rodape-direita` fixa; `.tarefa-site` encolhe até 44 px com reticências. Com 11 janelas em 761 px os botões param antes do relógio; em 1024 e 1440 cabem inteiros.

Medições: 320×568 (janela 320×534, iframe 443), 390×844 (390×810), 568×320 (568×286), 761×900 (741×640), 768, 800×600, 1024×768, 1280×720, 1366×768, 1440×900, 1920×1080. Pasta em 320 rola 32 px até o último item. Skins dentro do iframe sem overflow em 320 (Google, YouTube, Facebook, Tumblr, Twitter).

Voltar do IE testado no celular: Google → `/ranking` → Voltar → `/`. Fechar a última janela devolve o launcher e limpa `w98-com-janela`.

Versões: `shell98.css?v=9`, `shell98.js?v=7`, `app.js?v=47`, `embed-init.js?v=1`. Prints 14–23 em `work/qa/shell98/`. `test-temas` 164/164, `test-economia` OK, `node --check` limpo, semgrep sem achados. Nada commitado.

## Sobreposições do desktop (2026-12-14)

Fotos do usuário mostraram ícones vazando sobre a janela nativa e o relógio da bandeja colado/clipado em alturas poucas. Corrigido em `shell98.css` (v12) dentro de `html[data-shell98="ativo"]`: `.desktop-icones` em coluna única (`nowrap`) e `z-index: 1`, `.area-trabalho` em `2` (janelas por cima dos ícones, como no 98); abaixo de 560 px e de 400 px de altura os ícones encolhem para 24 px e 18 px com rótulo menor, cabendo os sete numa coluna até 320 px. `.janela` nativa com `bottom: 28px` (26 px maximizada) em ≥ 761 px: termina 4 px acima da taskbar em vez de 20 px embaixo dela.

Relógio: `.bandeja` virou `<button id="bandeja-relogio">` (`index.html`), 20 px com 2 px de respiro embaixo e borda inset de 2 px (especificidade `.rodape .bandeja` para vencer o `v2.css`); `app.js` (v48) grava data completa em `title`/`aria-label` a cada atualização. Clique abre o calendário `#w98-calendario` (`shell98.js` v8): mês atual com hoje em azul-marinho e hora com segundos, ancorado `right: 2px; bottom: 32px`, `z-index: 90`, teto `calc(100vh - 40px)`; fecha por segundo clique, Escape (foco volta) e clique fora; some no tema de site e no celular.

Medido com Playwright em 1440×900, 1280×500, 1024×420, 800×360 e 1024×320: ícones todos em x=8 sem tocar janela/título, último ícone acima da taskbar, janela nativa com folga de 4 px, relógio legível (`scrollWidth <= clientWidth`), calendário com hoje correto (dia 14) por cima de janela maximizada. `test-temas` 164/164, `test-economia` OK, `node --check` limpo, semgrep sem achados. Prints 26–30 em `work/qa/shell98/` (26 = vazamento antes, 30 = mesmo tamanho depois) e seção nova em `auditoria.md`. Nada commitado.
