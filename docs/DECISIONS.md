# Decisões técnicas

## 2026-11-27 — Fase 0: `abas` como mapa por id de página (correção "undefined")

**Contexto:** O bug mostrava "undefined" literal nas abas de navegação para skins `facebook`, `gplus`, `skype` porque `aplicarTemaCore()` usava índice do array `abas` (7 itens) mas a navegação tem 8 itens fixos no HTML (inclui "Divulgar").

**Decisão:** Alterar `TEMAS[skin].abas` de `string[]` para `Record<string, string>` keyed by `data-pagina` (`comandos`, `ranking`, `loja`, `carteira`, `pokemon`, `divulgar`, `criadora`, `referencias`).

**Fallback em cascata em `aplicarTemaCore()`:**
1. `identidade.abas[pagina]` (skin atual)
2. `TEMAS.facebook.abas[pagina]` (fallback base — Facebook tem todas as 8)
3. `aba.textContent.trim()` (HTML original — última rede de segurança)

**Skin sem entrada em `TEMAS`:** cai no fallback `facebook` + `console.warn` (não quebra).

**Alternativa considerada:** manter array e completar com strings vazias nas 3 skins — rejeitado porque fragiliza a ordem e exige sincronia manual com o HTML. O mapa por id é auto-documentado e resiste a reordenação.

**Impacto:** zero breaking changes no HTML/CSS; apenas `app.js` (TEMAS + aplicarTemaCore). Testes novos cobrem 6 skins × 8 páginas.

---

## 2026-11-27 — Fase 0: Tipografia — manter Single Family (Segoe UI)

**Contexto:** O prompt da imersão sugere stacks autênticas por skin (ex.: "lucida grande", tahoma, verdana no Facebook 2012; roboto, arial no G+/Hangouts; tahoma no Skype; segoe ui no Win7/Vista; trebuchet ms nos portais de jogo) via tokens `--fonte-corpo`, `--fonte-titulo` por skin.

**Decisão:** **Manter Single Family (Segoe UI com fallback Tahoma, Verdana, sans-serif) em todas as skins.**

**Razões:**
1. Consistência visual e de leitura — a identidade "sistema" já é lida como "nativa" por usuários Windows.
2. O DESIGN.md já estabelece a regra como "não negociável" (linha 176).
3. Fidelidade de época é entregue pelos outros detalhes (cromo, barras de rolagem, controles Marlett, som, títulos/favicons) — tipografia não é o diferencial perceptível.
4. Evita debt de manutenção (fallbacks encadeados, testes de legibilidade em 13 skins).

**Alternativa considerada:** relaxar a regra com tokens por skin — registrada como opção futura se houver demanda forte de fidelidade pixel-perfect.

**Registro no DESIGN.md:** mantido "The Single Family Rule" inalterado; inventário de skins atualizado para 6 no TEMAS / 13 no CSS.

---

## 2026-10-03 — Aceitar metadata legada no registro inicial

A maioria dos módulos exporta `data` como objeto JSON, enquanto somente `buscar` usa `SlashCommandBuilder`. O loader slash passa a serializar ambos os formatos para ativar os comandos existentes sem reescrever 32 arquivos e sem quebrar o bridge de prefixo. A conversão individual para builders continua planejada para validação detalhada de opções e permissões.

## 2026-10-03 — Manter prefixo e componentes

O prefixo `$` continua suportado e o listener slash processa apenas chat-input/autocomplete. Botões, menus e modais permanecem nos handlers existentes para evitar respostas duplicadas em tickets, say e forca.
