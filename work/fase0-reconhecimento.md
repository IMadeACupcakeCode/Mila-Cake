# FASE 0 — Reconhecimento e contrato (re-imensão v2)

Data: 2026-11-30. Execução em modo checkpoint.

## 0.1 Achado principal: a v2 tinha sido perdida no reset

O `git reflog` guardou o commit `dc69248` ("Fase 5: v2 theme skins, offline screens,
Wayback comparisons"). O reset para `0b540ba` devolveu a árvore ao estado antigo:
layout moderno com pílulas, header flat, `styles.css?v=5`, sem `era.css`/`v2.css`,
sem sons e sem os assets de época.

A v2 foi restaurada com:

```
git restore --source=dc69248 --worktree -- web/public
```

Backup do estado anterior: `C:\Users\Nikki\AppData\Local\Temp\opencode\web-public-pre-restore`.

Evidência do antes/depois em `work/qa/diagnostico/`:

| Arquivo | O que mostra |
|---|---|
| `win98-antes.png` | estado quebrado: header flat, pílulas, ícones em caixa, sem janela |
| `win98-v2-desktop.png` | v2 restaurada: desktop, janela com titlebar, menu, taskbar, relógio |
| `win7-v2.png` | Aero, taskbar com orbe, janela real |
| `cn-v2-pokemon.png` | xadrez, bordas amarelas, portal CN |
| `google-v2.png` | SERP clássica com URL verde e "Em cache" |
| `pinterest-divulgar-v2.png` | skin Pinterest no Divulgar |
| `win98-v2.png` | tela offline de época (diálogo de erro de rede) |

## 0.2 Inventário real da árvore

- 13 temas em `TEMAS` (`web/public/app.js`): `win98`, `win7`, `vista`,
  `google-1999`, `youtube-2008`, `twitter-2012`, `pinterest-2012`, `cn-2000s`,
  `tumblr`, `facebook`, `friv`, `mediafire`, `fourshared`.
- 13 blocos `[data-theme="..."]` em `era.css`.
- 8 rotas reais: `/` (Manual), `/ranking`, `/loja`, `/perfil` (carteira),
  `/pokemon`, `/divulgar`, `/criadora`, `/referencias`.
- `index.html` com 700 linhas; `era.css` com 2159 linhas; `v2.css` com 1309.
- Assets: `assets/img/epoca/` (Wayback), `assets/img/icons/` (ícones 32px),
  `assets/vendor/98.css`, `7.css`, MS Sans Serif, `assets/img/minecraft-classic/`.
- Sons: `web/public/sounds/<skin>/*.mp3`, matriz em `snd.js`.
- Botão de som/música: removido do HTML (confirmado por grep).
- `skip-link` existe no HTML.

## 0.3 Substituições pedidas — estado

| Pedido | Estado na v2 restaurada |
|---|---|
| Gartic → Cartoon Network | Feito: `gartic` não existe; `cn-2000s` cobre Pokémon + minigame |
| Skype → Google antigo | Feito: `skype` não existe; `google-1999` cobre o Manual |
| Deletar ClickJogos | Feito: `clickjogos` não existe |
| Windows 7 imersivo | Base pronta (Aero, taskbar, janela); conteúdo interno ainda é web moderno |
| Windows XP imersivo | **Não existe tema XP**. Existe `vista`. Decisão pendente |
| Sons por site, sem botão de música | Base pronta (`snd.js` + `sounds/`); auditar volume/origem |

## 0.4 Falhas reais encontradas no teste (não são "quase prontas")

1. **P8 em skins de site**: o conteúdo interno continua sendo o componente moderno
   (cards, formulário genérico). O caso visível é o Divulgar dentro de
   `pinterest-2012`: formulário "Canal YouTube" com cantos arredondados, sem nada
   de Pinterest 2012. O contrato antigo marcava `[x]` sem verificação real.
2. **Skip-link visível**: em `cn-2000s` e `win98` o "Pular para o conteúdo" aparece
   como caixa branca no canto superior esquerdo. Precisa ser `sr-only` até receber foco.
3. **Divulgar quebrado de verdade**: `GET /api/divulgar/canais-discord` e
   `GET /api/divulgar/configuracoes` retornam 404. Não existe rota em `web/server.js`
   nem `utils/divulgar.js`. A página mostra "Erro ao carregar canais".
4. **Navegação de site visível em skin de site**: `google-1999` ainda mostra a barra
   Manual/Destaques/Loja no topo, contra o spec "sem header".
5. **CN com cantos arredondados** nos cards, contra "tudo angular".
6. **Win7/Vista**: moldura de janela boa, mas o conteúdo é lista web (busca, cards),
   não Explorer/Propriedades de época.

## 0.5 Gate de ferramentas

- Skills: `guardiao-epoca` carregada; `impeccable` e `humanizer` disponíveis.
- MCPs usados: `playwright` (screenshot real), `serena` (edição por símbolo),
  `sequential-thinking` (plano por skin), `rea` (croma exato quando preciso).
- `semgrep.exe` via CLI para o que tocar em input/dados.
- Fora do escopo: GitHub, Supabase, Cloudflare, word/excel.

## 0.6 Próximas fases (checkpoint)

- FASE 1: referências Wayback por skin + assets/CREDITS (o que faltar).
- FASE 2: auditoria do motor de som (`snd.js`), unlock, volume, <200 KB.
- FASE 3: re-cromo por skin, uma por vez, com screenshot e print cego.
- FASE 4: momentos de imersão (boot, diálogos, tooltips, easter eggs).
- FASE 5: QA P1–P8 por skin, pares Wayback, relatório final.

## 0.7 Decisão pendente (bloqueia só a FASE 3 de sistema)

`vista` vira `xp`, ou `xp` entra como 14º tema mantendo `vista`?
Recomendação: `vista` → `xp` (o XP é o sistema pedido e o mais reconhecível;
o Vista não foi citado). Sem confirmação, nenhuma skin de sistema é declarada pronta.
