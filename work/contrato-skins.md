# Contrato de Skins — FASE 0.4 (v2 restaurada)

Régua de croma por skin. Cada skin só é APROVADA quando passa nos itens abaixo **com
screenshot real comparado ao snapshot do Wayback** e comportamento verificado. Item não
testado fica `[ ]`, nunca `[x]` por otimismo.

Regras globais: `data-theme` é a única chave de estilo; `skip-link` sr-only até receber
foco; `prefers-reduced-motion` respeitado; transições `saindo-*`/`entrando-*` mantidas;
`app.js` IIFE (sem build); `server.js` Node puro; som < 200 KB com origem em `CREDITS.md`;
nenhum ativo inventado.

## Mapa final (13 skins)

| Skin | Época | Página de vitrine | Cromo obrigatório |
|---|---|---|---|
| `win98` | 1995–2000 | todas | desktop + janelas + taskbar 28px + Iniciar real + relógio |
| `win7` | 2009–2012 | todas | Aero glass + taskbar com orbe + janelas com − □ × |
| `xp` (ou `vista`) | 2001–2008 | todas | Luna/Aero + taskbar + menu Iniciar + janelas |
| `google-1999` | 1998–2004 | Manual | busca real dos 108 comandos + SERP clássica, sem header de site |
| `youtube-2008` | 2006–2010 | Destaques | header branco + player cinza + 5 estrelas + relacionados |
| `twitter-2012` | 2010–2013 | Divulgar | topbar azul + compose 140 + timeline |
| `pinterest-2012` | 2010–2012 | Loja | header branco + logo script + masonry de pins |
| `cn-2000s` | 2004–2008 | Pokémon | xadrez + bordas amarelas + marquee, tudo angular |
| `tumblr` | 2010–2013 | Referências | dashboard escuro + sidebar |
| `facebook` | 2010–2012 | Sobre | header azul + mural |
| `friv` | 2000s | Pokémon/minigame | portal de jogos Flash |
| `mediafire` | 2006–2010 | Downloads | página de arquivo/download |
| `fourshared` | 2006–2010 | Downloads | página de arquivo/download |

Substituições confirmadas na árvore: `gartic`→`cn-2000s`, `skype`/`gplus`→`google-1999`,
`clickjogos` removido.

## Checklist por skin

### win98
- [ ] P1 raio 0 em janela, taskbar, menu e botões de título
- [ ] P2 bevel 3D real (luz #fff/#dfdfdf, sombra #808080/#000)
- [ ] P3 titlebar #000080→#1084d0
- [ ] P4 MS Sans Serif pixelada + `image-rendering: pixelated` nos ícones
- [ ] P5 scrollbar cinza chanfrada
- [ ] P6 hover/active (afunda 1px)/focus/::selection #008080
- [ ] P7 navegação = desktop: ícones PNG reais, seleção azul, duplo clique abre janela
- [ ] P7 janela com menu Arquivo/Editar/Exibir/Favoritos/Ajuda e barra de status
- [ ] P7 taskbar: Iniciar com menu real, botões de janela, relógio com tooltip
- [ ] P7 fechar janela volta ao desktop
- [ ] P8 conteúdo dentro de janelas, nada de card moderno solto
- [ ] som de startup no primeiro gesto + clique/erro
- [ ] print cego contra Wayback 1998

### win7
- [ ] P1 raio só onde o Aero tem
- [ ] P3 gradiente Aero + blur
- [ ] P4 Segoe UI
- [ ] P5 scrollbar glass
- [ ] P6 estados Aero
- [ ] P7 desktop + janela real com − □ × funcionais + taskbar com orbe
- [ ] P7 relógio e tray
- [ ] P8 conteúdo em janela de Explorer/Propriedades, não lista web
- [ ] som de startup/erro
- [ ] print cego contra Wayback 2009–2012

### xp (ou vista)
- [ ] P1 raio conforme Luna/Aero
- [ ] P3 gradiente histórico (Luna azul ou Aero)
- [ ] P4 Tahoma (XP) ou Segoe UI (Vista)
- [ ] P5 scrollbar de época
- [ ] P6 estados
- [ ] P7 desktop + janelas + taskbar + Iniciar
- [ ] P8 conteúdo em janelas
- [ ] som de startup/erro
- [ ] print cego contra Wayback 2001–2008

### google-1999
- [ ] P3 fundo branco puro, sem gradiente
- [ ] P4 Arial/Verdana pequena + logo do Wayback
- [ ] P5 scrollbar simples
- [ ] P6 foco azul histórico + ::selection
- [ ] P8 sem header de site; busca central; botões bevel; rodapé mínimo
- [ ] busca real filtrando os 108 comandos
- [ ] SERP com título azul, URL verde, snippet, "Em cache"
- [ ] print cego contra Wayback 1999

### youtube-2008
- [ ] P3 header branco
- [ ] P4 Arial
- [ ] P5 scrollbar simples
- [ ] P6 estados + ::selection vermelho
- [ ] P8 header com logo You*Tube* e "Broadcast Yourself"
- [ ] P8 player com moldura cinza, 5 estrelas, Inscrever-se, relacionados, comentários
- [ ] print cego contra Wayback 2008

### twitter-2012
- [ ] P3 topbar azul sólida
- [ ] P4 Arial/Helvetica
- [ ] P5 scrollbar simples
- [ ] P6 estados + ::selection azul
- [ ] P8 container ~865px, avatar quadrado, tweets com handle e "há X min"
- [ ] compose com contador 140 real
- [ ] Seguir muda de estado
- [ ] print cego contra Wayback 2012

### pinterest-2012
- [ ] P3 header branco fixo
- [ ] P4 Helvetica Neue + logo script do snapshot
- [ ] P5 scrollbar simples
- [ ] P6 estados + ::selection vermelho
- [ ] P8 masonry de pins; hover Salvar/Repin; categorias à esquerda
- [ ] Loja = pins de produto com preço no hover
- [ ] Divulgar = compose de pin de época, não formulário moderno
- [ ] print cego contra Wayback 2012

### cn-2000s
- [ ] P1 zero raio; tudo angular
- [ ] P3 xadrez preto/branco, sem gradiente moderno
- [ ] P4 sans condensada de época
- [ ] P5 scrollbar simples
- [ ] P6 estados + ::selection amarelo
- [ ] P8 cards com borda amarela grossa, marquee "AGORA NO CN"
- [ ] Pokémon = fichas de personagens do canal
- [ ] print cego contra Wayback 2006/2008

### tumblr
- [ ] P4 Helvetica Neue; P5 scrollbar; P6 estados; ::selection #36465d
- [ ] P8 dashboard de época, sidebar
- [ ] print cego contra Wayback 2012

### facebook
- [ ] P4 Helvetica/Arial; P5 scrollbar; P6 estados; ::selection #3b5998
- [ ] P8 header azul + mural
- [ ] print cego contra Wayback 2010–2012

### friv
- [ ] P1 sem raio moderno
- [ ] P4 Verdana/Tahoma
- [ ] P5 scrollbar simples
- [ ] P6 estados + ::selection verde
- [ ] P8 portal de jogos Flash
- [ ] print cego contra Wayback 2009

### mediafire
- [ ] P4 Arial/Helvetica; P5 scrollbar; P6 estados; ::selection azul
- [ ] P8 página de download de época
- [ ] print cego contra Wayback 2006–2010

### fourshared
- [ ] P4 Arial/Helvetica; P5 scrollbar; P6 estados; ::selection laranja
- [ ] P8 página de compartilhamento de época
- [ ] print cego contra Wayback 2006–2010

## Falhas funcionais fora do croma

- [ ] `GET /api/divulgar/canais-discord` e `GET /api/divulgar/configuracoes` responderem
      200 (hoje 404; a página mostra "Erro ao carregar canais")
- [ ] `POST /api/divulgar/<tipo>` e teste de canal
- [ ] skip-link invisível fora de foco em todas as skins
