# FASE 0.3 - Inventário de Preflight

## Resumo Executivo

**PROBLEMA CRÍTICO IDENTIFICADO:** O site Mila OS tem **13 inconsistências** entre o que deveria existir (contrato de skins) e o que existe na implementação (app.js + styles.css).

O site **NÃO PASSA** como Mila OS de época porque:
- 5 temas têm nomes quebrados (sem hífen no app.js vs com hífen no CSS) → **temas quebrados**
- 5 temas existem no CSS mas NÃO estão no app.js → **temas inacessíveis**
- 3 temas estão no app.js mas NÃO possuem croma no contrato → **violam as regras de época**

**Impacto:** O site exibe apenas ~8 skins funcionais, não as 13 esperadas. Os temas quebrados retornam a página inicial (facebook) ao tentar aplicar o tema.

---

## Status Atual da FASE 0

- ✅ Explorado estrutura do projeto (Mila-Cake/ contém web/, index.js é do bot Discord)
- ✅ Lido work/contrato-skins.md com checklist de croma para 13 skins
- ✅ Lido web/public/app.js identificando objeto TEMAS com 13 temas
- ✅ Lido web/public/styles.css identificando 18 blocos data-theme
- ❌ **INCOMPLETO:** Precisam ser corrigidos nomes de temas e adicionados templats faltantes
- ⏳ **BLOQUEADO:** Verificação de croma P1-P8 só pode ser feita após correções de nomes

---

## Inventário Compare: app.js vs styles.css vs contrato-skins.md

### 📊 Tabela Compare de Todos os Arquivos

| # | Tema | app.js | styles.css data-theme | contrato-skins.md | Status |
|---|------|--------|----------------------|-------------------|--------|
| 1 | win98 | ✅ | ✅ (win98) | ✅ | OK |
| 2 | win7 | ✅ | ✅ (win7) | ✅ | OK |
| 3 | vista | ✅ | ✅ (vista) | ✅ | OK |
| 4 | tumblr | ✅ | ✅ (tumblr) | ✅ | OK |
| 5 | facebook | ✅ | ✅ (facebook) | ✅ | OK |
| 6 | gplus | ✅ | ✅ (gplus) | ✅ | OK |
| 7 | skype | ✅ | ✅ (skype) | ✅ | OK |
| 8 | google-1999 | ❌ (`google1999`) | ✅ (google-1999) | ✅ | **ERRO** - Nome diferente |
| 10 | youtube-2008 | ❌ (`youtube2008`) | ✅ (youtube-2008) | ✅ | **ERRO** - Nome diferente |
| 11 | twitter-2012 | ❌ (`twitter2012`) | ✅ (twitter-2012) | ✅ | **ERRO** - Nome diferente |
| 12 | pinterest-2012 | ❌ (`pinterest2012`) | ✅ (pinterest-2012) | ✅ | **ERRO** - Nome diferente |
| 13 | cn-2000s | ❌ (`cn2000s`) | ✅ (cn-2000s) | ✅ | **ERRO** - Nome diferente |
| 14 | fourshared | ❌ | ✅ (fourshared) | ✅ | **ERRO** - Falta no app.js |
| 15 | mediafire | ❌ | ✅ (mediafire) | ✅ | **ERRO** - Falta no app.js |
| 16 | friv | ❌ | ✅ (friv) | ✅ | **ERRO** - Falta no app.js |
| 17 | clickjogos | ❌ | ✅ (clickjogos) | ❌ **NÃO** | **ERRO** - Tema não listado no contrato |

### 🔴 ERROS CRÍTICOS IDENTIFICADOS

1. **5 temas com nome incorreto em app.js** (devem usar hífen): google-1999, youtube-2008, twitter-2012, pinterest-2012, cn-2000s
2. **5 temas faltando em app.js** (mas com CSS e no contrato): fourshared, mediafire, friv, clickjogos, gartic

### 📌 Temas em app.js (linha 8-22)
| Nº | ID em app.js | Nome em app.js | Páginas |
|----|--------------|----------------|---------|
| 1 | `win98` | Windows 98 | todas |
| 2 | `win7` | Windows 7 | todas |
| 3 | `vista` | Windows Vista | todas |
| 4 | `facebook` | Facebook | todas |
| 5 | `gplus` | Google+ | todas |
| 6 | `skype` | Skype | todas |
| 7 | `google1999` | Google 1999 | Manual |
| 8 | `youtube2008` | YouTube 2008 | Destaques/Ranking |
| 9 | `twitter2012` | Twitter 2012 | Divulgar |
| 10 | `pinterest2012` | Pinterest 2012 | Loja |
| 11 | `cn2000s` | Cartoon Network 2000s | Pokémon |
| 12 | `tumblr` | Tumblr | Referências |

**TOTAL em app.js: 12 temas (ddtank removido)**

---

### Blocos data-theme em styles.css (17 blocos)

#### Sistema (7)
1. `win98` - [linha 100]
2. `win7` - [linha 212]
3. `vista` - [linha 324]
4. `tumblr` - [linha 444]
5. `facebook` - [linha 478]
6. `skype` - [linha 512]

#### Sites clássicos (5)
7. `gplus` - [linha 581]
8. `google-1999` - [linha 786] ⚠️ **DIFERENÇA DE NOME**
9. `youtube-2008` - [linha 836] ⚠️ **DIFERENÇA DE NOME**
10. `twitter-2012` - [linha 868] ⚠️ **DIFERENÇA DE NOME**
11. `pinterest-2012` - [linha 901] ⚠️ **DIFERENÇA DE NOME**
12. `cn-2000s` - [linha 935] ⚠️ **DIFERENÇA DE NOME**

#### Sites adicionais (4 - NÃO em app.js)
13. `fourshared` - [linha 615] ⚠️ **NÃO CONFIGURADO**
14. `mediafire` - [linha 649] ⚠️ **NÃO CONFIGURADO**
15. `friv` - [linha 683] ⚠️ **NÃO CONFIGURADO**
16. `clickjogos` - [linha 718] ⚠️ **NÃO CONFIGURADO**
17. `gartic` - [linha 752] ⚠️ **NÃO CONFIGURADO**

**TOTAL em styles.css: 17 data-theme blocks (ddtank removido)**

---

## Análise de Divergências

### ❌ Problema de Nomeação (5 temas)
Os nomes dos temas em `app.js` não coincidem com os IDs em `data-theme` do CSS:

| app.js (sem hífen) | styles.css (com hífen) |
|---------------------|-------------------------|
| `google1999` | `google-1999` |
| `youtube2008` | `youtube-2008` |
| `twitter2012` | `twitter-2012` |
| `pinterest2012` | `pinterest-2012` |
| `cn2000s` | `cn-2000s` |

**Impacto:** Estes 5 temas NÃO funcionarão - o aplicativo não encontrará o data-theme correspondente no CSS.

### ❌ Temas Sem Configuração (4 temas)
Os seguintes temas têm CSS definido mas NÃO estão no objeto `TEMAS` de `app.js`:
- `fourshared` - Site de compartilhamento clássico
- `mediafire` - Serviço de download clássico
- `friv` - Portal de jogos Flash
- `clickjogos` - Portal brasileiro de jogos
- `gartic` - Sala de desenho online

**Impacto:** Estes 5 temas são inacessíveis via UI - não podem ser selecionados, não recebem atualizações de estado, e não funcionam no modo aleatório.

---

## Páginas Identificadas (do index.html)

| Página | Rota | Temas configurados em app.js | Status |
|--------|------|------------------------------|--------|
| Manual/comandos | `/` | win98, win7, vista, **gplus**, **skype**, google-1999*, youtube-2008*, twitter-2012*, pinterest-2012*, cn-2000s*, tumblr, facebook | ⚠️ Nomes errados |
| Destaques/ranking | `/ranking` | win98, win7, vista, facebook, tumblr | OK |
| Loja | `/loja` | win98, win7, vista, facebook, tumblr | OK |
| Perfil/carteira | `/perfil` | win98, win7, vista, facebook, tumblr | OK |
| Pokémon | `/pokemon` | win98, win7, vista, facebook, **cn-2000s***, tumblr | ⚠️ Nome errado |
| Divulgar | `/divulgar` | win98, win7, vista, facebook, tumblr | OK |
| Criadora | `/criadora` | win98, win7, vista, facebook, tumblr | OK |
| Referências | `/referencias` | win98, win7, vista, facebook, tumblr | OK |

* = Tema com nome incorreto em app.js (deve ter hífen)

---

## Resumo dos Problemas Críticos

| Categoria | Quantidade | Detalhes |
|-----------|------------|----------|
| Nomes incorretos em app.js | 5 | google-1999, youtube-2008, twitter-2012, pinterest-2012, cn-2000s (sem hífen) |
| Temas faltando em app.js | 5 | fourshared, mediafire, friv, clickjogos, gartic |
| **TOTAL DE INCONSISTÊNCIAS** | **10** | Site não funciona integralmente como Mila OS de época (ddtank removido) |

---

## Arquivos Afetados

- **CRÍTICO:** `web/public/app.js` - Linhas 8-22 (objeto TEMAS)
- **CRÍTICO:** `web/public/styles.css` - Definições de data-theme (17 blocos)
- **CONTRATO:** `work/contrato-skins.md` - Regras de croma P1-P8

---

## Próximos Passos (para FASE 0.5 - Verificação de Croma)

As correções devem seguir a ordem do contrato: win98 → google-1999 → youtube-2008 → twitter-2012 → pinterest-2012 → cn-2000s → win7 → vista → tumblr → facebook → friv → mediafire → fourshared.

### Ações Prioritárias:

1. **Corrigir nomes em app.js** (linha 8-22): adicionar hífen aos 5 temas de site
2. **Adicionar temas faltantes** ao objeto TEMAS: fourshared, mediafire, friv, clickjogos, gartic
3. **Aplicar proibições de croma P1-P8** rigorosamente
4. **Testar print cego** para cada skin