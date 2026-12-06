# Guardião de Época — Tumblr 2012 e YouTube 2008

Data: 2026-12-03
Skins tocadas: `tumblr`, `youtube-2008`
Arquivos alterados: `web/public/era.css`, `web/public/mobile.css`, `web/public/app.js`, `web/public/index.html`, `README.md`

## Evidência

| Skin | Desktop 1440×900 | Celular 390×844 |
| --- | --- | --- |
| Tumblr | `work/qa/tumblr-guardiao.png` | `work/qa/mobile-tumblr.png` |
| YouTube 2008 | `work/qa/youtube-2008-guardiao.png` | `work/qa/mobile-youtube-2008.png` |

Referências de época (Wayback Machine):
- YouTube, 31/05/2008 — https://web.archive.org/web/20080531160258/http://youtube.com/
- Tumblr, 01/06/2012 — https://web.archive.org/web/20120601011656/https://www.tumblr.com/

Traços conferidos na referência: YouTube com masthead branco, abas Home/Videos/Channels/Community, botão Upload, busca com filtro Vídeos/Canais, vídeos com duração no canto e contagem de views; Tumblr com posts brancos sobre fundo escuro, reblogs encadeados, tags e "notes".

## Proibições

| Regra | Tumblr | YouTube 2008 |
| --- | --- | --- |
| P1 radius em cromo de sistema | OK — topo 0, cards 2px (raio real de post) | OK — topo e botões 0 |
| P2 sombra macia moderna no 98 | N/A — skin de site; janela sem sombra | N/A — janela sem sombra (`none`) |
| P3 gradiente não histórico | OK — topo e body sem gradiente | OK — só o brilho de botão do período |
| P4 tipografia errada | OK — Helvetica Neue/Arial | OK — Arial |
| P5 scrollbar não temática | OK — trilho `#2c3e50`, polegar `#52677f` | OK — trilho claro, polegar cinza |
| P6 hover/active/focus/selection | OK — 3 hover, 2 focus, selection própria | OK — 8 hover, 4 focus, selection própria |
| P7 navegação de site em skin de sistema | N/A | N/A |
| P8 sobras do Mila OS | OK — HUD, barra de janela, menu, tarefas, iniciar e bandeja ocultos | OK — mesmos elementos ocultos |

Contraste (Tumblr): texto do post 9,74:1; meta 5,07:1; link 9,58:1; aba 10,98:1; rodapé 4,69:1. YouTube: link `#0000cc` sobre branco 12:1; meta `#666` sobre branco 5,74:1; aba 11,22:1; rodapé 5,74:1.

## Comportamento

- YouTube: play alterna para pausa, contador de views, estrelas acendem até o valor clicado, **Inscrever** vira **Inscrito**, busca filtra os relacionados.
- Tumblr: busca do dashboard filtra os posts; abas e rodapé continuam funcionando; troca de skin pelo popup mantém abertura oculta.
- Responsivo: 320, 390, 768, 1024 e 1440 sem overflow horizontal; cards e topo se reorganizam no celular.
- Popup lista 6 eras e não mostra descrições.

## Veredito

**Tumblr 2012: APROVADA.**
**YouTube 2008: APROVADA.**
