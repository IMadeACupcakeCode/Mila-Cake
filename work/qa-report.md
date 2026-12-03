# Relatório de QA do Mila OS no site do bot

O relatório do portfólio foi removido em 2026-11-30 por decisão do operador. A rodada v1 fica abaixo como histórico. A régua da v2 está em `Mila-Cake/work/contrato-skins.md` e o veredito final em `Mila-Cake/work/qa-imersao.md`.

## Rodada v1 do site do bot (2026-11-30)

Escopo: `Mila-Cake/web/public/`. Ambiente: Chromium headless via Playwright 1.65.1, servidor do bot em `http://localhost:3000`. Nenhum framework acrescentado ao produto.

- `node --check` OK em `app.js` e `snd.js`. CSS com 610 aberturas e 610 fechamentos de chave. `/health` responde `200 {"ok":true}`.
- Oito rotas em 1440×900, 1024×768, 768×1024 e 390×844: zero erros de console, página e requisição, e zero scroll horizontal. Oito abas e seis opções no popup.
- Tema persistido em `mila-tema`; os seis visuais aplicam e voltam ao título correto. O mute alterna `milacake.muted` e o `aria-pressed` do botão nas quatro resoluções.
- Boot do 98 aparece, some ao primeiro gesto e libera o áudio.

### Estilos computados no 98

Desktop `rgb(0,128,128)` com grid e textura; janela com borda `2px outset` sobre `rgb(192,192,192)`; barra de título `rgb(0,0,128)` com contraste 16,01:1; `backdrop-filter: blur(8px) saturate(1.08)` no vidro; taskbar com `min-height: 30px` e botão Iniciar em `outset`. A aba ativa mostra `outline: auto`. Em 390 px a largura do documento é 390 px, sem overflow.

### Áudio por era

Medido em `HTMLMediaElement.play`: o 98 toca startup, logon, erro e ding; Facebook toca `facebook/notify.mp3`; Google+ toca `gplus/notify.mp3`; Tumblr, MediaFire e 4Shared não tocam nada. Com mute ligado não há play; ao reativar, o som volta. Nenhum arquivo de uma era aparece em outra.

### Painéis de era

Facebook responde a busca por `/codex`, curtida e comentário no singular; Tumblr incrementa notas; Google+ tem cinco Círculos que filtram o manual; MediaFire gera download de `mila-manual.txt`; 4shared mostra os dois arquivos locais. Zero erros.

### Bug corrigido na rodada v1

`arquivoPara()` em `snd.js` só aceitava eventos presentes em `ALIASES`. `notify` e `error` eram chamados diretamente por `app.js`, então notificações, erro e o preload das eras ficavam mudos. O resolvedor passou a usar o próprio nome do evento quando não há alias.

Créditos dos MP3 em `Mila-Cake/web/public/sounds/CREDITS.md`. Scripts: `qa-bot.js`, `qa-hud.js` e `qa-final.js` em `C:\Users\Nikki\AppData\Local\Temp\opencode\`.

## Rodada v2 encerrada em 2026-11-30

As 13 skins foram aprovadas. Cada uma passou por P1 a P8, croma completo, comportamento executável, captura real lado a lado com um snapshot do Wayback do ano-alvo e teste do print cego. Os pares estão em `Mila-Cake/work/qa/pares/`. A tabela com época, referência, ações medidas e veredito está em `Mila-Cake/work/qa-imersao.md`.

O QA final cobriu 13 skins nas oito rotas e nos quatro viewports de 1440×900 a 390×844. Não houve overflow horizontal nem erro de página ou recurso. `node --check` passou em `app.js` e `snd.js`. A auditoria estática conferiu 999 chaves CSS, 13 assets, 13 sons, 13 temas, 26 aberturas, 3 assets do carregamento e as versões `styles.css?v=14`, `v2.css?v=10`, `snd.js?v=16`, `app.js?v=19`. `semgrep` terminou com zero achados em `app.js` e `snd.js`. Emoji nenhum apareceu como texto renderizado nas 13 skins. O mute e o volume continuaram persistidos em `mila.muted` e `mila.volume`.

Cartoon Network 2008 e Friv 2009 tinham capturas Wayback de Flash não renderizado, cerca de 30 KB, sem texto utilizável. O print cego dessas duas skins usou os sinais locais e a referência ficou marcada como limitada. Nenhum conteúdo de Flash foi inventado.

Os números por skin estão em `Mila-Cake/work/qa/relatorio-v2.json`, `p1p8-final.json`, `print-cego.json` e `comparacao-imagens.json`. Os créditos e as páginas verificadas dos MP3 estão em `Mila-Cake/web/public/sounds/CREDITS.md`.

## Ajustes finais da v2 (2026-11-30)

As 13 skins passaram a ter duas aberturas sorteadas 50/50. As 26 variantes foram capturadas em `Mila-Cake/work/qa/aberturas/` e montadas com o Wayback da época em `Mila-Cake/work/qa/pares/aberturas/`. O QA registrou zero falhas e 977 contra 1.023 em 2.000 tiragens.

O carregamento trocou o boot genérico pelos GIFs do applet do Minecraft Classic, em 220×119, com placeholder estático para movimento reduzido. Origens em `Mila-Cake/web/public/assets/img/minecraft-classic/CREDITS.md`.

O botão de som saiu da interface. `SfxController` continua programático e lê `mila.muted`. O `startup` dispara na tela de carregamento; se o navegador bloquear mídia, `snd.js` tenta de novo no primeiro gesto. O play foi medido em `win98`, `win7`, `vista` e `cn-2000s`.

A barra de tarefas do Windows 7 e do Vista deixou de mostrar texto da janela atrás dela em 390 px. O rodapé ficou opaco e a área de trabalho passou a rolar por conta própria. A varredura de texto visível caiu de seis sobreposições para zero nas 13 skins, oito rotas e dois viewports. Os seis casos e a rolagem interna estão em `Mila-Cake/work/qa/sobreposicao/`, com o resumo em `Mila-Cake/work/qa/sobreposicao.json`.

Outra sobreposição apareceu quando o bot está offline: a tela `#tela-indisponivel` ficava atrás do HUD das skins de site, que não é filho de `.area-trabalho` e por isso não era escondido por `body.bot-indisponivel`. `styles.css` passou a esconder `.era-hud` nesse estado e o cache foi elevado para `styles.css?v=14`. A varredura repetida em 208 casos terminou com zero conflitos.

O relatório com vereditos, limitações e evidências está em `Mila-Cake/work/qa-imersao.md`. Nada desta rodada foi commitado.
