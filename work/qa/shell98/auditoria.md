# Auditoria do shell Windows 98

Data: 2026-12-14
Escopo: `web/public/shell98.js`, `web/public/shell98.css`, ganchos em `app.js`,
`embed-init.js`, `index.html` e o modo `?embed=win98`.
Tema tocado: `win98` (cromo de sistema) hospedando as skins de site em iframes.

## P1 a P8

| Regra | Situação | Evidência |
| --- | --- | --- |
| P1 `border-radius` em cromo de sistema | OK | nenhum `border-radius` em `shell98.css`; janelas, botões, menus e pasta usam bevel de 2 px |
| P2 sombra suave moderna no 98 | OK | janelas e diálogo sem sombra externa; menus com `1px 1px 0 #000`; nenhum `blur` |
| P3 gradiente não histórico | OK | único gradiente é a barra de título azul (`#000080` → `#1084d0`), como no 98 |
| P4 tipografia errada | OK | cromo em `MS Sans Serif` / Tahoma, 11–12 px; monos não usados |
| P5 scrollbar não temática | OK | pasta, menus e diálogo com scrollbar 16 px cinza e thumb em bevel (`::-webkit-scrollbar`) |
| P6 estados hover/active/focus ausentes | OK | menus, dropdowns, controles da janela, itens da pasta, taskbar e botões têm hover, active afundado e foco pontilhado |
| P7 navegação de site visível em skin de sistema | OK | só o cromo do IE aparece; o topo das skins fica dentro do iframe |
| P8 sobras do layout anterior | OK | em `embed=win98`, desktop, taskbar, popup Visual, menu Iniciar, `topo-status` e launcher ficam `display:none` |

## Cromo executando função

Testado com Playwright, janela do YouTube aberta no shell:

| Elemento | Ação | Resultado |
| --- | --- | --- |
| Barra de título | arrastar / duplo clique | move; duplo clique maximiza e restaura |
| Minimizar | clique | anima até o botão da barra, some e libera a janela de baixo |
| Maximizar | clique | ocupa a área útil acima da barra de tarefas |
| Fechar | clique e `Alt+F4` | anima e remove da taskbar |
| Menus | Arquivo / Editar / Exibir / Ajuda | dropdown abre, fecha e executa |
| Arquivo → Nova janela de sites | clique | abre a pasta; dropdown fecha |
| Ajuda → Sobre | clique | diálogo do sistema com OK e Escape |
| Exibir → Ocultar barra de status | clique | some a barra e o item vira "Mostrar" |
| Editar → Copiar endereço | clique | status muda para "Endereço copiado." |
| Barra de ferramentas | Voltar / Avançar / Atualizar / Início | histórico do iframe e recarga |
| Endereço | campo e "Ir" | valor acompanha a rota; "Ir" recarrega |
| Pasta Sites | clique em item | abre a skin em janela nova |
| Taskbar | clique no botão | alterna ativa / minimizada e restaura |
| Menu Iniciar → Programas | submenu | lista as 10 skins; escolher abre a janela |
| Ícone Sites (desktop e launcher) | duplo clique / Enter / toque | abre a pasta; leva foco ao item |
| Ícones Música e Documentos | duplo clique / Enter | YouTube 2008 e MediaFire |
| Popup Visual | escolher skin | abre a skin em janela; tema do desktop continua win98 |

## Navegação dentro do iframe

Aba "Resultados" do Google 1999 dentro da janela: endereço vira
`http://www.google.com/ranking`, título vira "Resultados da pesquisa | Google -
Microsoft Internet Explorer"; "Voltar" retorna a `/`. A navegação usa
`postMessage` de mesma origem; o shell só aceita mensagem de um iframe que ele
mesmo abriu.

## Viewports

Varredura de 320 a 1920 com janelas abertas, medindo overflow e posição:

| Largura × altura | Resultado |
| --- | --- |
| 320×568 | janela 320×534 acima da barra de 34 px; iframe 443 px; barra do IE compacta (voltar, avançar, início); sem overflow |
| 360×640, 390×844, 414×896 | janela ocupa a tela menos a barra; barra de janelas com 2 botões sem rolagem |
| 480×800, 600×900, 700×900, 760×900 | idem, sem overflow; pasta em uma coluna |
| 761×900 | volta ao desktop: janelas 660×480 e 741×640, taskbar comprime 11 botões (mín. 44 px) sem cobrir o relógio |
| 768×900 | janela limitada a 748 px, sem overflow, desktop visível |
| 800×600, 900×500, 1024×768, 1280×720, 1366×768 | janelas reencaixadas dentro da tela, sem overflow |
| 1440×900 e 1920×1080 | janelas 860×590 / 920×640 centralizadas, taskbar com todos os botões |

Ao reduzir de 1440 para 390 e voltar, as janelas voltam ao tamanho de desktop,
ficam na tela e a taskbar/barra móvel trocam sem sobras. Maximizar no celular
ocupa 390×810 (barra de 34 px livre); minimizar e restaurar pelo botão da barra
funciona. Fechar a última janela devolve o launcher e limpa `w98-com-janela`.

## Celular

- Barra de janelas fixa de 34 px (mais `env(safe-area-inset-bottom)`), com um
  botão por janela; o botão ativo rola para o centro.
- Menus e barra de status somem; a barra do IE fica com voltar, avançar e início
  em botões de 28 px (só o ícone), e o campo de endereço continua visível.
- Título da janela ganha `title` e reticências; três controles de 22×18 px.
- As skins dentro do iframe não estouram em 320 px (Google, YouTube, Facebook,
  Tumblr e Twitter medidos com `scrollWidth === clientWidth`).

## Testes

- `node --check app.js`, `shell98.js`, `embed-init.js`: OK.
- `scripts/test-temas.js`: 164 passaram, 0 falharam.
- `scripts/test-economia.js`: OK.
- `semgrep --config auto web/public/shell98.js web/public/app.js`: zero achados
  (uma supressão `nosemgrep` documentada no listener de `message`; a origem é
  comparada com a do próprio shell e o remetente precisa ser um iframe do shell).
- Player do YouTube dentro da janela: `.era-yt-tela` recebe `tocando`, o iframe
  do clipe carrega e a letra exibida é a da faixa ("Leave Me Alone").

## Prints

`work/qa/shell98/`: desktop (`10`, `21`), pasta Sites (`02`), Google (`03`),
YouTube (`04`, com o clipe tocando em `08` e `09`), Facebook (`05`), celular
(`06`, `13`, `16`, `18`, `19`, `20`), popup Visual (`07`), conjunto final de
janelas (`11`), janela em 768 (`12`, `22`), janela em 320 (`15`), taskbar com 11
janelas (`17`), sobreposição antes/depois em altura pouca (`26`, `30`),
calendário da bandeja (`27`, `28`, `29`).

## Sobreposições (2026-12-14)

Fotos do usuário em altura pouca mostraram três vazamentos, todos medidos e corrigidos:

| Vazamento | Causa | Correção |
| --- | --- | --- |
| Ícone do desktop sobre a barra de título do Manual | `.desktop-icones` quebrava em segunda coluna (`flex-wrap`) e tinha `z-index` acima da janela nativa | coluna única (`nowrap`), ícones em `z-index: 1` e área de trabalho em `2`; em alturas ≤ 560/400 px os ícones encolhem (24/18 px) e seguem em uma coluna até 320 px de altura |
| Janela nativa 20 px embaixo da taskbar | `.area-trabalho` começa 26 px abaixo do topo mas tem `calc(100vh - 30px)` | `.janela` com `bottom: 28px` (26 px maximizada) em ≥ 761 px: termina 4 px acima da taskbar em todas as alturas |
| Relógio da bandeja colado na borda inferior, sem data | `.bandeja` herdava 22 px do `v2.css`, preenchendo a taskbar inteira | bandeja como botão de 20 px com 2 px de respiro embaixo e 8 px à direita; `title` e `aria-label` com a data completa |

O relógio agora abre um **calendário do mês com a hora** (`#w98-calendario`):
ancorado a 2 px da direita e 4 px acima da taskbar, `z-index` acima das janelas,
hoje em azul-marinho, hora com segundos atualizando a cada segundo. Fecha no
segundo clique, em Escape (com foco de volta ao relógio) e em clique fora;
some ao trocar de tema e ao cair para o celular. Print do vazamento em `26`,
calendário em `27`–`29`, desktop corrigido no mesmo tamanho em `30`.

## Veredito

**APROVADA** em P1–P8, cromo completo e comportamento real.

Ressalva registrada: este modelo não lê PNG. A comparação lado a lado com o
Windows 98 real fica nos prints acima para o print cego de quem enxerga; as
regras de croma foram conferidas por estilo computado e por medição no DOM.
