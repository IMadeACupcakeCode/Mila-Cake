# Créditos dos sons do site do bot

Os MP3 ficam nesta pasta e são tocados por `../snd.js` com elementos `<audio>` locais. Não há hotlink nem requisição a serviços externos. O controle visível de som foi retirado; o evento `startup` é disparado por `../app.js` enquanto a tela de carregamento está aberta. Se o navegador bloquear autoplay, o som fica na fila e toca no primeiro gesto. A preferência em `mila.muted` continua sendo respeitada e, sem botão, o padrão é som ligado. `definirMute` e `definirVolume` continuam disponíveis na API.

## Sons já presentes

| Arquivo local | Origem |
| --- | --- |
| `win98/startup.mp3` | [Windows 98 Startup Sound](https://www.myinstants.com/en/instant/windows-98-startup-sound-30078/), arquivo original `microsoft-windows-98-startup-soundmp3_160k.mp3` |
| `win98/logon.mp3` | [Windows 98 Startup Logon](https://www.myinstants.com/en/instant/windows-98-startup-logon-79426/), arquivo original `windows-98-startup-logon.mp3` |
| `win98/error.mp3` | MyInstants, Windows 98 error, arquivo original `windows-98-error.mp3` |
| `win98/ding.mp3` | MyInstants, Windows 95/98 ding, arquivo original `windows-95-ding-sound.mp3` |
| `facebook/notify.mp3` | [Facebook Notification](https://www.myinstants.com/en/instant/facebook-notification/), arquivo original `facebook-notification-sound.mp3` |
| `gplus/notify.mp3` | MyInstants, Google Chat notification, arquivo original `google-chat-notification-sound.mp3` |

O Google+ usa o som do Google Chat da época. O crédito identifica o arquivo pelo nome real, sem chamá-lo de som oficial do Google+.

## Sons adicionados na fase 1

Todos os links abaixo vieram da página do instant. Cada MP3 foi conferido no próprio arquivo antes de entrar nesta pasta.

| Evento | Arquivo local | Nome original | Página do instant | MP3 direto | Bytes |
| --- | --- | --- | --- | --- | --- |
| pinterest-2012 | `pinterest/pin.mp3` | `pinterest-save-sound.mp3` | [Pinterest save sound](https://www.myinstants.com/en/instant/pinterest-save-sound-16512/) | `https://www.myinstants.com/media/sounds/pinterest-save-sound.mp3` | 21045 |
| twitter-2012 | `twitter/tweet.mp3` | `twitter-sound.mp3` | [Twitter Chirp](https://www.myinstants.com/en/instant/twitter-chirp-84062/) | `https://www.myinstants.com/media/sounds/twitter-sound.mp3` | 9047 |
| google-1999 | `google/search.mp3` | `keyboard-single-click.mp3` | [Keyboard single click](https://www.myinstants.com/en/instant/keyboard-single-click-67301/) | `https://www.myinstants.com/media/sounds/keyboard-single-click.mp3` | 20523 |
| cn-2000s | `cartoon-network/jingle.mp3` | `cartoon-network-jingle-sound.mp3` | [Cartoon network Jingle sound](https://www.myinstants.com/en/instant/cartoon-network-jingle-sound-82857/) | `https://www.myinstants.com/media/sounds/cartoon-network-jingle-sound.mp3` | 45392 |
| mediafire | `mediafire/done.mp3` | `download_CTlTO3X.mp3` | [Download](https://www.myinstants.com/en/instant/download-36912/) | `https://www.myinstants.com/media/sounds/download_CTlTO3X.mp3` | 120639 |
| fourshared | `fourshared/done.mp3` | `download_CTlTO3X.mp3` | [Download](https://www.myinstants.com/en/instant/download-36912/) | `https://www.myinstants.com/media/sounds/download_CTlTO3X.mp3` | 120639 |
| win7 startup | `win7/startup.mp3` | `windows-7-startup.mp3` | [Windows 7 Startup](https://www.myinstants.com/en/instant/windows-7-startup-76288/) | `https://www.myinstants.com/media/sounds/windows-7-startup.mp3` | 117515 |
| win7 error | `win7/error.mp3` | `erro-win-7_3OFHeWK.mp3` | [windows 7 error sound](https://www.myinstants.com/en/instant/windows-7-error-sound-73457/) | `https://www.myinstants.com/media/sounds/erro-win-7_3OFHeWK.mp3` | 14829 |
| winvista startup | `winvista/startup.mp3` | `windows-7-windows-vista-startup.mp3` | [Windows 7/Windows vista startup](https://www.myinstants.com/en/instant/windows-7-windows-vista-startup-573/) | `https://www.myinstants.com/media/sounds/windows-7-windows-vista-startup.mp3` | 79549 |
| winxp error | `winxp/error.mp3` | `windows-xp-error-1-critical-stop.mp3` | [Windows XP Error #1: Critical Stop](https://www.myinstants.com/en/instant/windows-xp-error-1-critical-stop-85292/) | `https://www.myinstants.com/media/sounds/windows-xp-error-1-critical-stop.mp3` | 8377 |
| tumblr error | `tumblr/error.mp3` | `nani_pmxf5n3.mp3` | [Error 404 Tumblr offline](https://www.myinstants.com/en/instant/error-404-tumblr-offline-30373/) | `https://www.myinstants.com/media/sounds/nani_pmxf5n3.mp3` | 81916 |
| msn nudge | `msn/nudge.mp3` | `nudge.mp3` | [MSN Nudge](https://www.myinstants.com/en/instant/msn-nudge-28023/) | `https://www.myinstants.com/media/sounds/nudge.mp3` | 17034 |
| win98 pure gold | `win98/startup-pure-gold.mp3` | `windows-98-startup-pure-gold.mp3` | [Windows 98 Startup (Pure Gold)](https://www.myinstants.com/en/instant/windows-98-startup-pure-gold-52987/) | `https://www.myinstants.com/media/sounds/windows-98-startup-pure-gold.mp3` | 95717 |

O `win98/startup-pure-gold.mp3` chegou com 253009 bytes. O `ffmpeg-static` do projeto o reencodou para 95717 bytes, em mono a 96 kbps.

O som do Google é um clique de teclado comum, verificado na página do instant. Ele não é um áudio oficial do Google de 1999. O YouTube de 2008 fica em silêncio: a busca no MyInstants só encontrou o startup de TV e consoles, de época posterior. O cutucar do Facebook continua sem som.

Os MP3 de `tumblr/error.mp3`, `msn/nudge.mp3`, `mediafire/done.mp3` e `fourshared/done.mp3` ficaram no acervo, mas não são tocados. Não há som de marca verificada para Tumblr, MediaFire ou 4shared, então a matriz em `snd.js` mantém essas três skins em silêncio. O arquivo do MSN pertence a outro serviço e também não é usado.
