# Guardião de Época — polimento das cinco skins

Data: 2026-12-06
Skins tocadas: `google-1999`, `youtube-2008`, `twitter-2012`, `facebook`, `tumblr`
Arquivos alterados: `web/public/app.js`, `web/public/era.css`, `web/public/mobile.css`, `web/public/index.html`, `README.md`

## Evidência

| Skin | Desktop | Celular 390 | Abertura |
| --- | --- | --- | --- |
| Google 1999 | `work/qa/guarda-google-1999-desktop.png` | `work/qa/guarda-google-1999-mobile.png` | `work/qa/ps2-google-1999.png` |
| YouTube 2008 | `work/qa/final-youtube-desktop.png` | `work/qa/final-youtube-mobile.png` | player no topo |
| Twitter 2012 | `work/qa/guarda-twitter-2012-desktop.png` | `work/qa/guarda-twitter-2012-mobile.png` | — |
| Facebook 2012 | `work/qa/guarda-facebook-desktop.png` | `work/qa/guarda-facebook-mobile.png` | — |
| Tumblr 2012 | `work/qa/guarda-tumblr-desktop.png` | `work/qa/guarda-tumblr-mobile.png` | `work/qa/ps2-tumblr.png` |

Referências de época já registradas em `guardiao-tumblr-youtube.md`; o polimento
não trocou estrutura, tipografia nem paleta, só ritmo, foco e estados.

## Proibições

| Regra | Google | YouTube | Twitter | Facebook | Tumblr |
| --- | --- | --- | --- | --- | --- |
| P1 radius em cromo de sistema | OK 0 | OK 0 | OK 0 | OK 0 | OK; post 2px |
| P2 sombra macia moderna no 98 | N/A | N/A | N/A | N/A | N/A |
| P3 gradiente não histórico | OK; topo sem gradiente | OK; só barra de janela 2008 | OK | OK | OK |
| P4 tipografia errada | OK Arial | OK Arial | OK Helvetica Neue | OK Lucida Grande | OK Helvetica Neue |
| P5 scrollbar não temática | OK cinza | OK cinza | OK azul | OK azul | OK azul-escuro |
| P6 hover/focus/selection | OK; foco `dotted 1px` | OK; foco `dotted 1px` | OK; foco `solid 2px #0084b4` | OK; foco `solid 2px #3b5998` | OK; foco `solid 2px` |
| P7 navegação de site em skin de sistema | N/A | N/A | N/A | N/A | N/A |
| P8 sobras do layout anterior | OK | OK | OK | OK | OK |

Contraste medido no texto corrido: Google 21:1, YouTube 21:1, Twitter 12,63:1,
Facebook 13,51:1. No Tumblr o corpo do documento é escuro de propósito; o texto
vive nos posts brancos, já medido em 9,74:1 (post), 9,58:1 (link) e 4,69:1
(rodapé) na rodada anterior.

## Comportamento novo

- **Loading PS2 (Google 1999 e Tumblr):** `#era-ps2` aparece com MILA KART /
  RACING em 350 ms, troca de jogo a cada 760 ms e sai em 2,7 s. Um clique ou
  tecla pula. Com `prefers-reduced-motion`, o loading não roda.
- **YouTube:** o Manual de Comandos agora é um painel `static` dentro de
  `.era-yt-meta`, ao lado do player, e não cobre mais o clipe. A lista abre com
  20 vídeos e o botão **Mostrar mais vídeos** acrescenta 20 por clique. A busca
  do topo continua filtrando qualquer comando. No celular a página caiu de
  8.666 px para 2.286 px de altura inicial.
- **Clique no relacionado:** toca o clipe no iframe do YouTube, escreve 3
  trechos de letra sobre o vídeo e preenche o painel com nome, categoria, uso,
  exemplo e “Tocando agora”. O painel não se sobrepõe ao player (medição de
  retângulos: `sobrepoe: false`).
- **Foco visível:** Google e YouTube usam `outline: dotted 1px`; Twitter e
  Facebook usam `outline: solid 2px` na cor da marca; todos aparecem via teclado.

## Responsivo

Zero overflow horizontal em 1280×900, 768×900, 390×844 e 320×740 nas cinco
skins. O `-15` de `scrollWidth - clientWidth` no celular é a calha da scrollbar,
não conteúdo vazando.

## Veredito

**Google 1999: APROVADA.**
**YouTube 2008: APROVADA.**
**Twitter 2012: APROVADA.**
**Facebook 2012: APROVADA.**
**Tumblr 2012: APROVADA.**

Nenhuma skin foi declarada pronta por aproximação: cada uma tem par de captura
desktop/celular, comportamento exercitado no Playwright e proibições conferidas.
