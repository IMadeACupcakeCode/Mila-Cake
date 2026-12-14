# Fotos dos contatos e player do YouTube

## Fotos (Facebook 2012 / Twitter 2012)

O cartão de amigos deixou de mostrar as iniciais "AC/Lo/Pk/Do" e passou a usar
quatro imagens locais de 40×40 em `assets/img/amigos/`:

- ACupcakeCat: foto de gato (Wikimedia Commons, CC BY-SA 3.0)
- Loritta: avatar da organização LorittaBot no GitHub
- Pokétwo: avatar da organização poketwo no GitHub
- Doceria: fatia de bolo de chocolate (Wikimedia Commons, CC0)

Medições no Playwright: as quatro imagens carregam com dimensões naturais
330×441, 460×460, 460×460 e 330×224, renderizadas em 40×40 com
`object-fit: cover`, raio 2 px no Facebook e 4 px no Twitter. Sem overflow
horizontal em 1440, 1280 e 390. Créditos em
`web/public/assets/img/amigos/CREDITS.md`.

## Player do YouTube 2008

Antes o player só era criado depois do clique; a API do YouTube demorava e o
navegador bloqueava o autoplay. Agora:

- A API e o player são montados junto com a skin, com `autoplay: 0`.
- O clique em play ou em um card chama `loadVideoById` + `playVideo` dentro do
  gesto do usuário.
- O pôster cobre o play nativo até o vídeo começar; ao tocar, pôster, letras e
  play custom somem e os controles do YouTube aparecem.
- O card troca a faixa de verdade: o `data-faixa` foi de `5XfDtxYv5AU`
  (Leave Me Alone) para `Z85lxckrtzg` (Thriller) com estado 1.
- A letra do Timber foi corrigida (estava com transcrição errada). Também foram
  refeitas as letras de Thriller, Leave Me Alone, Just the Two of Us, Lean On,
  Beat It, Billie Jean e Smooth Criminal, que vinham com créditos de disco ou
  trechos de outra música.
- Se o clipe não permitir incorporar, o manual mostra "Abrir no YouTube".
- O estado "tocando" só é aplicado com o player no estado 1 do YouTube. Antes o
  clique escondia pôster e letras na hora; se o navegador bloqueasse o play, a
  tela ficava preta e muda. Agora, após 4,5 s sem reprodução, o pôster volta com
  o aviso "O clipe não começou aqui" e o link **Abrir no YouTube**, e um clique
  no pôster tenta de novo. O iframe não captura o clique enquanto o clipe não
  toca. O link também aparece fixo na descrição do vídeo.

Medições: poster visível antes do play, `display: none` depois; letras ocultas
durante a reprodução; estado 1 do player; manual `$anuncio` aberto; sem
overflow no celular (player 351×376, página sem rolagem lateral).

Veredito do guardião: **APROVADA** para as duas telas. Nenhuma proibição P1–P8
foi introduzida: as fotos são imagens de conteúdo, não cromo; o raio 2/4 px é o
da época; as cores, tipografia e estados de foco continuam os das skins.

Evidências: `facebook-amigos.png`, `facebook-depois.png`, `twitter-amigos.png`,
`youtube-tela-poster.png`, `youtube-tela-tocando.png`,
`youtube-player-antes.png`, `youtube-player-tocando.png`,
`youtube-player-card.png`.
