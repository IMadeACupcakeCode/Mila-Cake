# Créditos dos assets do carregamento clássico

Estes arquivos ficam nesta pasta e são servidos pelo próprio site. Não há hotlink nem URL externa no carregamento da página.

| Arquivo local | Origem verificada |
| --- | --- |
| `appletlogo.gif` | `lwjgl_util_applet.jar` 2.8.4, distribuído em [Maven Central](https://repo1.maven.org/maven2/org/lwjgl/lwjgl/lwjgl_util_applet/2.8.4/lwjgl_util_applet-2.8.4.jar). É a arte estática do carregador de applet usado pelo Minecraft clássico. |
| `appletprogress.gif` | Mesmo JAR do LWJGL 2.8.4. A [página do applet na Minecraft Wiki](https://minecraft.wiki/w/Applet) registra o parâmetro `al_progressbar` apontando para `appletprogress.gif`. |
| `appletprogress-static.png` | Quadro 4 extraído de `appletprogress.gif` com System.Drawing. Substitui o GIF quando `prefers-reduced-motion: reduce` está ativo. |
| `logo_small.png` | Captura Wayback de `http://www.minecraft.net/client/logo_small.png`, timestamp `20110327224442`. Fica como referência do período e não é carregada pela interface. |

A tela de carregamento usa `appletlogo.gif` e `appletprogress.gif` sobrepostos no tamanho original, 220 × 119, com fundo branco. Isso reproduz a apresentação do applet de 2010 sem recriar a arte à mão.
