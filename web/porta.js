// web/porta.js
// ── Porta do site sem briga entre processos ───────────────────────────
// O caso clássico: um `npm run web` de QA fica aberto e o `npm start` do bot
// não consegue assumir a 3000. Aqui a gente identifica o dono da porta, confirma
// que é mesmo o site da Mila e encerra só o servidor standalone de QA. Qualquer
// outro processo fica intocado; nesse caso o chamador escolhe outra porta.

const { execFileSync } = require('child_process');
const http = require('http');
const net = require('net');

const SINAL_DO_SITE = 'data-theme="google-1999"';
const SINAL_DO_SITE_2 = 'data-theme="tumblr"';

/** PIDs que estão escutando na porta (Windows). Fora do Windows, lista vazia. */
function pidsNaPorta(porta) {
  if (process.platform !== 'win32') return [];
  try {
    const saida = execFileSync('netstat', ['-ano', '-p', 'tcp'], {
      encoding: 'utf8', timeout: 6000, windowsHide: true,
    });
    const sufixo = `:${porta}`;
    const pids = new Set();
    for (const linha of saida.split(/\r?\n/)) {
      if (!/\bLISTENING\b/i.test(linha)) continue;
      const colunas = linha.trim().split(/\s+/);
      if (!(colunas[1] || '').endsWith(sufixo)) continue;
      const pid = Number(colunas[colunas.length - 1]);
      if (Number.isInteger(pid) && pid > 0) pids.add(pid);
    }
    return [...pids];
  } catch (_) {
    return [];
  }
}

/** Linha de comando do processo, para saber o que é antes de encerrar. */
function comandoDoProcesso(pid) {
  if (process.platform !== 'win32') return null;
  try {
    const consulta = `(Get-CimInstance Win32_Process -Filter 'ProcessId=${pid}').CommandLine`;
    const saida = execFileSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', consulta], {
      encoding: 'utf8', timeout: 8000, windowsHide: true,
    }).trim();
    return saida || null;
  } catch (_) {
    return null;
  }
}

/** Só o servidor de QA (`web/standalone.js`) pode ser encerrado automaticamente. */
function ehStandaloneDeQa(comando) {
  return /web[\\/]standalone\.js/i.test(String(comando || ''));
}

function esperar(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** Confirma que a porta responde com o CSS do site da Mila. */
function respondeComoSite(porta, timeout = 1500) {
  return new Promise((resolve) => {
    // Sonda local em 127.0.0.1, sem TLS de propósito: o site roda em HTTP na máquina.
    // nosemgrep: problem-based-packs.insecure-transport.js-node.using-http-server.using-http-server
    const req = http.get({ host: '127.0.0.1', port: porta, path: '/era.css', timeout }, (res) => {
      let corpo = '';
      res.setEncoding('utf8');
      res.on('data', (pedaco) => {
        corpo += pedaco;
        if (corpo.includes(SINAL_DO_SITE) && corpo.includes(SINAL_DO_SITE_2)) {
          req.destroy();
          resolve(true);
        } else if (corpo.length > 400000) {
          req.destroy();
          resolve(false);
        }
      });
      res.on('end', () => resolve(corpo.includes(SINAL_DO_SITE) && corpo.includes(SINAL_DO_SITE_2)));
    });
    req.on('error', () => resolve(false));
    req.on('timeout', () => { req.destroy(); resolve(false); });
  });
}

/**
 * Se a porta estiver com um `web/standalone.js` da Mila, encerra esse processo.
 * Devolve { liberou, pid, comando } para o log do chamador.
 */
async function liberarPortaSeForQa(porta) {
  const pids = pidsNaPorta(porta);
  for (const pid of pids) {
    const comando = comandoDoProcesso(pid);
    if (!ehStandaloneDeQa(comando)) continue;
    if (!(await respondeComoSite(porta))) continue;
    try {
      execFileSync('taskkill', ['/PID', String(pid), '/T', '/F'], {
        stdio: 'ignore', timeout: 10000, windowsHide: true,
      });
      for (let i = 0; i < 12; i++) {
        await esperar(150);
        if (!pidsNaPorta(porta).includes(pid)) break;
      }
      return { liberou: !pidsNaPorta(porta).includes(pid), pid, comando };
    } catch (_) {
      return { liberou: false, pid, comando };
    }
  }
  const pid = pids[0];
  return { liberou: false, pid, comando: pid ? comandoDoProcesso(pid) : null };
}

/** Testa se dá para escutar na porta agora. */
function portaDisponivel(porta, host = '0.0.0.0') {
  return new Promise((resolve) => {
    const teste = net.createServer();
    teste.once('error', () => resolve(false));
    teste.once('listening', () => teste.close(() => resolve(true)));
    teste.listen(porta, host);
  });
}

/** Primeira porta livre a partir de `base`, até `limite` (inclusive). */
async function acharPorta(base, limite = base + 10, host = '0.0.0.0') {
  for (let porta = base; porta <= limite; porta++) {
    if (await portaDisponivel(porta, host)) return porta;
  }
  return null;
}

module.exports = {
  pidsNaPorta,
  comandoDoProcesso,
  ehStandaloneDeQa,
  respondeComoSite,
  liberarPortaSeForQa,
  portaDisponivel,
  acharPorta,
};
