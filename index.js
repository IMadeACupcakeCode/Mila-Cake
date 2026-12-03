const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const { Client, GatewayIntentBits, ActivityType, Partials } = require('discord.js');
const { THEME } = require('./utils/theme');
const { reagendarTodosLembretes } = require('./utils/agendador');
const { handlePrefix } = require('./utils/prefix');
const pokemon = require('./utils/pokemon');
const { handleReaction } = require('./utils/guerraManager');
const logger = require('./utils/logger');
const db = require('./utils/db');
const criador = require('./utils/criador');
const { registrar, tratar } = require('./utils/slash');
const { isStaff } = require('./utils/perms');
const { obterConfig } = require('./utils/servidorStore');
const {
  enviarLogCanal,
  completarMensagem,
  montarEmbedMensagemApagada,
  montarEmbedMensagensApagadas,
  montarEmbedMensagemEditada,
} = require('./utils/logsCanal');

const { DISCORD_TOKEN } = process.env;

async function sairDeTodasAsCalls(client) {
  try {
    const guildIds = new Set([
      ...client.guilds.cache.keys(),
      ...(client.distube?.voices?.collection?.keys?.() || []),
      ...(client.distube?.queues?.collection?.keys?.() || []),
    ]);
    for (const guildId of guildIds) {
      const queue = client.distube?.getQueue(guildId);
      try {
        const canal = queue?.textChannel;
        if (canal?.send) {
          const embed = require('./utils/theme').criarEmbed({
            titulo: '👋 Mila saiu da call',
            descricao: 'A Mila foi desligada e saiu do canal de voz. Até logo~ ♡',
            cor: THEME.corErro,
          });
          await canal.send({ embeds: [embed] });
        }
      } catch {}
      try {
        if (queue) await queue.stop();
      } catch {}
      try { client.distube?.voices?.leave(guildId); } catch {}
    }
  } catch (erro) {
    console.error('Erro ao sair das calls durante o desligamento:', erro);
  }
}

async function avisarShutdown(client) {
  try {
    const { obterConfig } = require('./utils/servidorStore');
    const { THEME } = require('./utils/theme');
    const { criarEmbed } = require('./utils/theme');
    const { removerEmbedTicketFixo } = require('./utils/fixedTicketEmbed');

    // Remove o embed fixo de ticket antes de desligar
    await removerEmbedTicketFixo(client);

    // Aviso offline no canal configurado (canalOnOff)
    for (const guild of client.guilds.cache.values()) {
      const cfg = obterConfig(guild.id);
      const canalOnOffId = cfg?.canalOnOff;
      if (canalOnOffId) {
        try {
          const canal = await guild.channels.fetch(canalOnOffId).catch(() => null);
          if (canal) {
            const embedOff = criarEmbed({
              titulo: '🔌 Mila Bot está offline!',
              descricao: 'Estou indo embora... Mas volto logo, meu favorito~ ♡',
              cor: THEME.corErro,
            });
            await canal.send({ embeds: [embedOff] });
          }
        } catch {}
      }
    }

    for (const guild of client.guilds.cache.values()) {
      const cfg = obterConfig(guild.id);
      const canalId = cfg?.canalShutdown;
      if (!canalId) continue;

      try {
        const canal = await guild.channels.fetch(canalId).catch(() => null);
        if (!canal) continue;

        const embed = criarEmbed({
          titulo: '🔌 Desligamento da Mila Bot',
          descricao: 'Estou sendo desligada agora. Não vou esquecer de você~ ♡',
          cor: THEME.corErro,
        });

        await canal.send({ embeds: [embed] });
      } catch (erro) {
        console.error(`Erro ao avisar shutdown no canal ${canalId}:`, erro);
      }
    }
  } catch (erro) {
    console.error('Erro geral no aviso de shutdown:', erro);
  }
}

async function avisarOnline(client) {
  try {
    const { obterConfig } = require('./utils/servidorStore');
    const { criarEmbed } = require('./utils/theme');
    for (const guild of client.guilds.cache.values()) {
      const cfg = obterConfig(guild.id);
      const canalId = cfg?.canalOnOff;
      if (!canalId) continue;
      try {
        const canal = await guild.channels.fetch(canalId).catch(() => null);
        if (!canal) continue;
        const embed = criarEmbed({
          titulo: '⋆｡°✩ Mila Bot está online!',
          descricao: 'Voltei, meu favorito! Tô aqui de novo por você~ ♡',
          cor: THEME.corSucesso,
        });
        await canal.send({ embeds: [embed] });
      } catch {}
    }
  } catch {}
}

if (!DISCORD_TOKEN) {
  console.error('⋆｡°✩ DISCORD_TOKEN não encontrado no .env. Confira o arquivo .env.example.');
  process.exit(1);
}

// Build intents dynamically so privileged intents can be toggled via env.
const intents = [
  GatewayIntentBits.Guilds,
  GatewayIntentBits.GuildMessages,
  GatewayIntentBits.GuildMessageReactions,
  GatewayIntentBits.MessageContent,
  GatewayIntentBits.GuildVoiceStates,
];

// Privileged intents (GuildMembers, GuildPresences) require explicit enablement
// in the Discord Developer Portal. Toggle them with ENABLE_PRIVILEGED_INTENTS=true
if ((process.env.ENABLE_PRIVILEGED_INTENTS || '').toLowerCase() === 'true') {
  intents.push(GatewayIntentBits.GuildMembers, GatewayIntentBits.GuildPresences);
}

const partials = [Partials.Message, Partials.Channel, Partials.Reaction];
if (intents.includes(GatewayIntentBits.GuildMembers)) partials.push(Partials.GuildMember);

const client = new Client({ intents, partials });

// Site da Mila (Economia + temas). Sobe junto com o processo, mesmo se o
// Discord não conectar (útil para visualizar/testar o site offline).
try {
  const { iniciarServidorWeb } = require('./web/server');
  iniciarServidorWeb(client);
} catch (erro) {
  console.error('Não consegui iniciar o site da Mila:', erro?.message || erro);
}

// ── Mila Music / Distube ──
const { inicializarDistube, handlePlayerInteraction } = require('./utils/distubeHandler');
inicializarDistube(client).catch((erro) => console.error(`[Música] Falha ao iniciar o player: ${erro.message}`));

const { enviarEmbedTicketFixo } = require('./utils/fixedTicketEmbed');

client.once('clientReady', () => {
  console.log(`Mila online — PID ${process.pid}, sessão gateway ${client.ws.sessionId || 'indisponível'}.`);
  const banner = [
    '',
    `${'='.repeat(58)}`,
    `${' '.repeat(16)}⋆｡°✩  MILA  ♡`,
    `${'='.repeat(58)}`,
    '',
    '   ╔═══╗╔╗ ╔╗╔═══╗╔╗   ╔═══╗',
    '   ║╔═╗║║║ ║║║╔══╝║║   ║╔═╗║',
    '   ║╚═╝║║╚═╝║║╚══╗║║   ║╚═╝║',
    '   ║╔╗╔╝║╔═╗║║╔══╝║║ ╔╗║╔╗╔╝',
    '   ║║║╚╗║║ ║║║╚══╗║╚═╝║║║║╚╗',
    '   ╚╝╚═╝╚╝ ╚╝╚═══╝╚═══╝╚╝╚═╝',
    '',
    '   ╔═══╗╔══╗╔═══╗╔═══╗',
    '   ║╔══╝║╔╗║║╔══╝║╔═╗║',
    '   ║╚══╗║╚╝║║╚══╗║╚═╝║',
    '   ║╔══╝║╔╗║║╔══╝║╔╗╔╝',
    '   ║║   ║║║║║╚══╗║║║╚╗',
    '   ╚╝   ╚╝╚╝╚═══╝╚╝╚═╝',
    '',
  ].join('\n');
  console.log(banner);

  // ⋆｡°✩ Log decorado do startup
  logger.logInicio(THEME.nome, client.user.tag, client.guilds.cache.size);

  client.user.setPresence({
    activities: [{ name: 'você, meu favorito~ ♡', type: ActivityType.Watching }],
    status: 'online',
  });

  // Descrição pública da aplicação no Discord (com o site da Mila).
  (async () => {
    try {
      const milaSite = require('./utils/milaSite');
      const descricao = await milaSite.atualizarDescricaoAplicacao(client);
      if (descricao) console.log(`🌐 Site na descrição do bot: ${milaSite.url()}`);
    } catch (erro) {
      console.warn('Não consegui atualizar a descrição do bot:', erro?.message || erro);
    }
  })();

  reagendarTodosLembretes(client);

  // Embed fixo de ticket — aparece online, some offline
  enviarEmbedTicketFixo(client);

  // Registro dos comandos slash (guild-scoped quando GUILD_ID existe).
  // Falhas de registro não impedem o bot de continuar online via prefixo.
  registrar(client).catch((erro) => console.error('Erro inesperado no registro slash:', erro));

  // Aviso online no canal configurado
  avisarOnline(client);

  // Reconhece o criador em todos os servidores onde a Mila está.
  criador.associarClient(client);
  criador.resolverNoCliente(client).then(() => {
    const resultado = pokemon.garantirArceusDoCriador();
    if (resultado.ok) console.log(`🌟 Arceus exclusivo sincronizado para o criador (${resultado.userId}).`);
    else if (resultado.motivo === 'criador_nao_resolvido') {
      console.warn(`Não consegui resolver o criador (@${criador.NOME_CRIADOR}); Arceus será sincronizado quando ele usar um comando.`);
    }
  }).catch((erro) => {
    console.warn(`Não consegui resolver o criador (@${criador.NOME_CRIADOR}):`, erro?.message || erro);
  });
});

client.on('messageCreate', async (message) => {
  if (!db.reivindicarMensagem(message.id)) {
    console.log(`↩️ Mensagem ${message.id} ignorada: já processada por outra instância (PID ${process.pid}).`);
    return;
  }

  pokemon.processarMensagem(message).catch((erro) => {
    console.error('[Pokémon] Erro ao processar mensagem:', erro?.message || erro);
  });

  // Reconhece o criador já na primeira mensagem (aprende o ID pelo @).
  criador.marcar(message.author);

  // Processa sistema de economia/XP primeiro para nao depender de ser ou n comando
  if (!message.author.bot && message.guild) {
    const xpGanho = Math.floor(Math.random() * 11) + 15; // Ganha entre 15 e 25 XP
    const progresso = db.ganharXp(message.author.id, xpGanho);
    if (progresso.ganhou && progresso.subiu) {
      const bonus = progresso.level * 50;
      // Envia parabéns pela subida de nível e paga uma gorgetinha
      db.addAcucares(message.author.id, bonus);
      const selo = criador.selo(message.author);
      try {
        message.channel.send(`🎉 Parabéns ${message.author.toString()}, você alcançou o **Nível ${progresso.level}**! (Bônus: ${criador.formatarGanho(message.author, bonus)} 🍬)${selo ? ` ${selo}` : ''}`).catch(() => {});
      } catch {}
    }
  }

  try {
    await handlePrefix(message, client);
  } catch (erro) {
    // Se a mensagem foi apagada entre o comando e a resposta, o Discord
    // responde "Unknown Message" — não há o que responder, então só ignoramos.
    if (!/Unknown Message/i.test(String(erro?.message || ''))) {
      console.error('Erro ao processar comando por prefixo:', erro?.message || erro);
    }
  }
});

// ── Auditoria: mensagens apagadas ──
// Envia o registro para o canal definido em `$configurar logs`.
// Mensagens parciais (fora do cache) são buscadas; se já não existirem,
// registramos o que sabemos sem nunca lançar "Unknown Message".
client.on('messageDelete', async (message) => {
  try {
    const guild = message.guild || client.guilds.cache.get(message.guildId);
    if (!guild) return;

    const cfg = obterConfig(guild.id);
    if (!cfg?.canalLogs) return;

    const canalId = message.channelId || message.channel?.id;
    // Evita registrar a própria limpeza do canal de logs (ruído/loop visual).
    if (canalId && canalId === cfg.canalLogs) return;

    const completa = await completarMensagem(message);
    const embed = montarEmbedMensagemApagada(completa || message, { completa: Boolean(completa) });
    await enviarLogCanal(client, guild, embed);

    logger.aviso(`Mensagem de ${completa?.author?.tag || message.author?.tag || 'desconhecido'} apagada em #${canalId || '?'}`, {
      usuario: completa?.author?.tag || message.author?.tag || null,
      userId: completa?.author?.id || message.author?.id || null,
      canal: message.channel?.name || String(canalId || ''),
      canalId: canalId || null,
      guildId: guild.id,
    });
  } catch (erro) {
    console.warn('[logs] Falha ao registrar mensagem apagada:', erro?.message || erro);
  }
});

client.on('messageDeleteBulk', async (mensagens, canal) => {
  try {
    const guild = canal?.guild || client.guilds.cache.get(canal?.guildId);
    if (!guild || !mensagens || mensagens.size === 0) return;

    const cfg = obterConfig(guild.id);
    if (!cfg?.canalLogs) return;
    if (canal?.id === cfg.canalLogs) return;

    await enviarLogCanal(client, guild, montarEmbedMensagensApagadas(mensagens, canal));

    logger.aviso(`${mensagens.size} mensagens apagadas em #${canal?.name || canal?.id || '?'}`, {
      canal: canal?.name || null,
      canalId: canal?.id || null,
      guildId: guild.id,
    });
  } catch (erro) {
    console.warn('[logs] Falha ao registrar limpeza em massa:', erro?.message || erro);
  }
});

// ── Auditoria: mensagens editadas ──
// Mostra o antes/depois no canal de logs. Ignora bots e atualizações que só
// trocam embeds (pré-visualização de link, painéis com botões etc.), que
// gerariam ruído sem nenhuma edição real de texto.
client.on('messageUpdate', async (antes, depois) => {
  try {
    const guild = depois?.guild || client.guilds.cache.get(depois?.guildId);
    if (!guild) return;

    const cfg = obterConfig(guild.id);
    if (!cfg?.canalLogs) return;

    const canalId = depois?.channelId || depois?.channel?.id;
    if (canalId && canalId === cfg.canalLogs) return;

    // Edições de bots (inclusive painéis da própria Mila) não são auditadas.
    if (depois?.author?.bot || antes?.author?.bot) return;

    const nova = (await completarMensagem(depois)) || depois;
    const conteudoAntes = antes?.content;
    const conteudoDepois = nova?.content ?? '';

    // Sem mudança de texto nem de anexos: foi só embed/visualização de link.
    const anexosAntes = antes?.attachments?.size ?? 0;
    const anexosDepois = nova?.attachments?.size ?? 0;
    const temConteudoAntes = typeof conteudoAntes === 'string';
    if (temConteudoAntes && conteudoAntes === conteudoDepois && anexosAntes === anexosDepois) return;

    const velha = await completarMensagem(antes);
    const embed = montarEmbedMensagemEditada(velha || antes || null, nova, {
      completoAntes: Boolean(velha),
    });
    await enviarLogCanal(client, guild, embed);

    logger.info(`Mensagem de ${nova?.author?.tag || 'desconhecido'} editada em #${canalId || '?'}`, {
      usuario: nova?.author?.tag || null,
      userId: nova?.author?.id || null,
      canal: depois?.channel?.name || String(canalId || ''),
      canalId: canalId || null,
      guildId: guild.id,
    });
  } catch (erro) {
    console.warn('[logs] Falha ao registrar mensagem editada:', erro?.message || erro);
  }
});

client.on('messageReactionAdd', async (reaction, user) => {
  try {
    await handleReaction(reaction, user);
  } catch (error) {
    console.error('Erro ao processar reação de guerra:', error);
  }
  try {
    const forca = require('./utils/forcaManager');
    if (typeof forca.handleReaction === 'function') {
      await forca.handleReaction(reaction, user);
    }
  } catch (error) {
    console.error('Erro ao processar reação da forca:', error);
  }
});

// ── Comandos slash e autocomplete ──
// Componentes (botões, menus e modais) continuam nos handlers abaixo.
client.on('interactionCreate', async (interaction) => {
  // Passa clicks do painel de música
  if (interaction.isButton() && interaction.customId.startsWith('player_')) {
    await handlePlayerInteraction(interaction, client);
    return;
  }

  if (interaction.isChatInputCommand() || interaction.isAutocomplete()) {
    await tratar(interaction, client);
    return;
  }

  if ((interaction.isButton() || interaction.isStringSelectMenu()) && interaction.customId?.startsWith('pb:')) {
    try {
      await require('./commands/pokemon').tratarComponente(interaction);
    } catch (erro) {
      console.error('[Pokémon] Erro ao processar componente de batalha:', erro);
      const payload = {
        content: 'Não consegui processar essa ação da batalha. Tente novamente ou abra o seletor outra vez.',
        embeds: [],
        components: [],
        allowedMentions: { parse: [] },
      };
      try {
        if (interaction.deferred || interaction.replied) await interaction.followUp({ ...payload, ephemeral: true });
        else await interaction.reply({ ...payload, ephemeral: true });
      } catch (erroResposta) {
        console.error('[Pokémon] Não foi possível informar o erro do componente:', erroResposta);
      }
    }
    return;
  }

  if (interaction.isButton() || interaction.isStringSelectMenu()) {
    const codex = require('./commands/codex');
    if (await codex.tratarComponente(interaction)) return;
  }

  // Botões do painel de Economia (eco:diario, eco:trabalhar, eco:loja, eco:tema:...)
  if (interaction.isButton() && interaction.customId?.startsWith('eco:')) {
    const { tratarComponenteEconomia } = require('./utils/economyManager');
    if (await tratarComponenteEconomia(interaction, client)) return;
  }
});

// ── Mila Boas-Vindas — chegada em servidor novo ──
// Manda um recado de apresentação no canal de boas-vindas nativo (ou no
// primeiro canal de texto onde a Mila possa falar).
client.on('guildCreate', async (guild) => {
  try {
    const { enviarBoasVindas } = require('./utils/guildWelcome');

    await guild.channels.fetch().catch(() => {});

    const boas = await enviarBoasVindas(guild, client);
    console.log(
      `⋆｡°✩ Entrei no servidor ${guild.name} (${guild.id}) — ` +
        (boas.ok ? `boas-vindas em #${boas.canal}` : `boas-vindas: ${boas.motivo}`)
    );

    // O criador também é reconhecido em servidores novos.
    await criador.resolverGuild(guild);
  } catch (erro) {
    console.error(`⋆｡°✩ Erro na chegada ao servidor ${guild.id}:`, erro?.message || erro);
  }
});

// ── Criador entra em um servidor ──
// Reconhece na hora, mesmo que ele ainda não tenha falado nada.
client.on('guildMemberAdd', (member) => {
  const criadorId = criador.marcar(member);
  if (!criadorId) return;
  try {
    const resultado = pokemon.garantirArceusDoCriador(member);
    if (resultado.ok) console.log(`🌟 Arceus exclusivo sincronizado após a chegada do criador (${resultado.userId}).`);
  } catch (erro) {
    console.error('Não consegui sincronizar o Arceus exclusivo do criador:', erro?.message || erro);
  }
});

// ── Sistema de Tickets (interação com botões) ──
client.on('interactionCreate', async (interaction) => {
  const { criarTicket, reivindicarTicket, fecharTicket, convidarInterativo, abrirModalBusca, mostrarCargos, mostrarMembrosDoCargo, processarBuscaNome, convidarPorSelecao } = require('./utils/ticketManager');

  try {
    // ── Botões do painel de tickets (categorias) ──
    if (interaction.isButton() && interaction.customId.startsWith('ticket_') && !['ticket_fechar', 'ticket_reivindicar', 'ticket_invite', 'ticket_invite_search', 'ticket_invite_role', 'ticket_invite_fechar', 'ticket_invite_back', 'ticket_invite_back_roles', 'ticket_remove', 'ticket_remove_search', 'ticket_remove_role', 'ticket_remove_fechar', 'ticket_remove_back', 'ticket_remove_back_roles', 'ticket_fechar_confirmar', 'ticket_fechar_motivo', 'ticket_fechar_cancelar'].includes(interaction.customId)) {
      await criarTicket(interaction, client);
      return;
    }

    // ── Botão de reivindicar ──
    if (interaction.isButton() && interaction.customId === 'ticket_reivindicar') {
      await reivindicarTicket(interaction, client);
      return;
    }

    // ── Botão de fechar ──
    if (interaction.isButton() && interaction.customId === 'ticket_fechar') {
      await fecharTicket(interaction, client);
      return;
    }

    // ── Confirmar fechamento (sem motivo) ──
    if (interaction.isButton() && interaction.customId === 'ticket_fechar_confirmar') {
      const { executarFechamento } = require('./utils/ticketManager');
      await executarFechamento(interaction, null);
      return;
    }

    // ── Fechar com motivo (abre modal) ──
    if (interaction.isButton() && interaction.customId === 'ticket_fechar_motivo') {
      const { ModalBuilder, TextInputBuilder, TextInputStyle, ActionRowBuilder } = require('discord.js');
      const modal = new ModalBuilder()
        .setCustomId('ticket_fechar_motivo_modal')
        .setTitle('📝 Motivo do Fechamento');

      modal.addComponents(
        new ActionRowBuilder().addComponents(
          new TextInputBuilder()
            .setCustomId('ticket_fechar_motivo_texto')
            .setLabel('📝 Motivo (opcional)')
            .setStyle(TextInputStyle.Short)
            .setPlaceholder('Ex: Resolvido, duplicado, sem resposta...')
            .setMaxLength(200)
            .setRequired(true),
        ),
      );

      await interaction.showModal(modal);
      return;
    }

    // ── Cancelar fechamento ──
    if (interaction.isButton() && interaction.customId === 'ticket_fechar_cancelar') {
      await interaction.update({ content: '✅ Fechamento cancelado.', components: [], embeds: [] });
      return;
    }

    // ── Modal de motivo de fechamento ──
    if (interaction.isModalSubmit() && interaction.customId === 'ticket_fechar_motivo_modal') {
      const motivo = interaction.fields.getTextInputValue('ticket_fechar_motivo_texto');
      const { executarFechamento } = require('./utils/ticketManager');
      await executarFechamento(interaction, motivo);
      return;
    }

    // ── Painel interativo de convite ──
    if (interaction.isButton() && interaction.customId === 'ticket_invite') {
      await convidarInterativo(interaction, client);
      return;
    }

    // ── Buscar por nome (modal) ──
    if (interaction.isButton() && interaction.customId === 'ticket_invite_search') {
      await abrirModalBusca(interaction);
      return;
    }

    // ── Mostrar cargos ──
    if (interaction.isButton() && interaction.customId === 'ticket_invite_role') {
      await mostrarCargos(interaction);
      return;
    }

    // ── Fechar painel de convite ──
    if (interaction.isButton() && interaction.customId === 'ticket_invite_fechar') {
      await interaction.update({ content: '✅ Painel fechado.', components: [], embeds: [] });
      return;
    }

    // ── Voltar da busca/cargo ──
    if (interaction.isButton() && (interaction.customId === 'ticket_invite_back' || interaction.customId === 'ticket_invite_back_roles')) {
      const ticketChannel = interaction.channel;
      if (!ticketChannel.topic) {
        await interaction.update({ content: '❌ Ticket inválido.', components: [] });
        return;
      }
      let ticketInfo;
      try { ticketInfo = JSON.parse(ticketChannel.topic); } catch {
        await interaction.update({ content: '❌ Erro ao ler ticket.', components: [] });
        return;
      }
      const { criarEmbedConvidar, criarBotoesConvite } = require('./utils/ticketManager');
      const embed = criarEmbedConvidar(ticketInfo, ticketChannel);
      await interaction.update({
        embeds: [embed],
        components: criarBotoesConvite(),
      });
      return;
    }

    // ── Selecionou um cargo → mostra membros ──
    if (interaction.isStringSelectMenu() && interaction.customId === 'ticket_invite_role_select') {
      await mostrarMembrosDoCargo(interaction);
      return;
    }

    // ── Selecionou um membro (de cargo) → convida ──
    if (interaction.isStringSelectMenu() && interaction.customId === 'ticket_invite_member_select') {
      await convidarPorSelecao(interaction);
      return;
    }

    // ── Modal de busca por nome ──
    if (interaction.isModalSubmit() && interaction.customId === 'ticket_invite_modal_busca') {
      await processarBuscaNome(interaction);
      return;
    }

    // ── Selecionou um usuário da busca → convida ──
    if (interaction.isStringSelectMenu() && interaction.customId === 'ticket_invite_user_select') {
      await convidarPorSelecao(interaction);
      return;
    }

    // ════════════════════════════════════════════
    // REMOVER USUÁRIO — Interações
    // ════════════════════════════════════════════

    // ── Botão de remover (no ticket) — abre painel interativo ──
    if (interaction.isButton() && interaction.customId === 'ticket_remove') {
      const { removerInterativo } = require('./utils/ticketManager');
      await removerInterativo(interaction, client);
      return;
    }

    // ── Buscar por nome (modal) ──
    if (interaction.isButton() && interaction.customId === 'ticket_remove_search') {
      const { abrirModalBuscaRemover } = require('./utils/ticketManager');
      await abrirModalBuscaRemover(interaction);
      return;
    }

    // ── Mostrar cargos ──
    if (interaction.isButton() && interaction.customId === 'ticket_remove_role') {
      const { mostrarCargosRemover } = require('./utils/ticketManager');
      await mostrarCargosRemover(interaction);
      return;
    }

    // ── Fechar painel ──
    if (interaction.isButton() && interaction.customId === 'ticket_remove_fechar') {
      await interaction.update({ content: '✅ Painel fechado.', components: [], embeds: [] });
      return;
    }

    // ── Voltar da busca/cargo ──
    if (interaction.isButton() && (interaction.customId === 'ticket_remove_back' || interaction.customId === 'ticket_remove_back_roles')) {
      const ticketChannel = interaction.channel;
      if (!ticketChannel.topic) {
        await interaction.update({ content: '❌ Ticket inválido.', components: [] });
        return;
      }
      let ticketInfo;
      try { ticketInfo = JSON.parse(ticketChannel.topic); } catch {
        await interaction.update({ content: '❌ Erro ao ler ticket.', components: [] });
        return;
      }
      const { criarEmbedRemover, criarBotoesRemover } = require('./utils/ticketManager');
      const embed = criarEmbedRemover(ticketInfo, ticketChannel);
      await interaction.update({
        embeds: [embed],
        components: criarBotoesRemover(),
      });
      return;
    }

    // ── Selecionou um cargo → mostra membros ──
    if (interaction.isStringSelectMenu() && interaction.customId === 'ticket_remove_role_select') {
      const { mostrarMembrosDoCargoRemover } = require('./utils/ticketManager');
      await mostrarMembrosDoCargoRemover(interaction);
      return;
    }

    // ── Selecionou um membro (de cargo) → remove ──
    if (interaction.isStringSelectMenu() && interaction.customId === 'ticket_remove_member_select') {
      const { removerPorSelecao } = require('./utils/ticketManager');
      await removerPorSelecao(interaction);
      return;
    }

    // ── Modal de busca por nome ──
    if (interaction.isModalSubmit() && interaction.customId === 'ticket_remove_modal_busca') {
      const { processarBuscaNomeRemover } = require('./utils/ticketManager');
      await processarBuscaNomeRemover(interaction);
      return;
    }

    // ── Selecionou um usuário da busca → remove ──
    if (interaction.isStringSelectMenu() && interaction.customId === 'ticket_remove_user_select') {
      const { removerPorSelecao } = require('./utils/ticketManager');
      await removerPorSelecao(interaction);
      return;
    }
  } catch (error) {
    console.error('Erro no interactionCreate (ticket):', error);
    if (!interaction.replied && !interaction.deferred) {
      await interaction.reply({
        content: '❌ Ocorreu um erro ao processar sua ação.',
        ephemeral: true,
      }).catch(() => {});
    }
  }
});

// ── Sistema de Fala ($say) ──
client.on('interactionCreate', async (interaction) => {
  if (!interaction.isButton() && !interaction.isStringSelectMenu() && !interaction.isModalSubmit()) return;

  try {
    // Botões principais do painel
    if (interaction.isButton() && ['say_aqui', 'say_canal', 'say_dm', 'say_voltar', 'say_cancelar', 'say_voltar_categorias', 'say_buscar_canal'].includes(interaction.customId)) {
      const { abrirModalAqui, abrirModalDM, mostrarCategorias, abrirBuscaCanal } = require('./utils/sayManager');

      if (interaction.customId === 'say_aqui') {
        await interaction.update({ content: '✍️ Abrindo formulário...', components: [], embeds: [] });
        return abrirModalAqui(interaction);
      }
      if (interaction.customId === 'say_canal') return mostrarCategorias(interaction);
      if (interaction.customId === 'say_dm') {
        await interaction.update({ content: '✍️ Abrindo formulário...', components: [], embeds: [] });
        return abrirModalDM(interaction);
      }
      if (interaction.customId === 'say_voltar') {
        const { criarEmbedFalar, criarBotoesFalar } = require('./utils/sayManager');
        return interaction.update({ embeds: [criarEmbedFalar()], components: criarBotoesFalar() });
      }
      if (interaction.customId === 'say_voltar_categorias') return mostrarCategorias(interaction);
      if (interaction.customId === 'say_buscar_canal') return abrirBuscaCanal(interaction);
      if (interaction.customId === 'say_cancelar') {
        return interaction.update({ content: '✅ Cancelado.', components: [], embeds: [] });
      }
    }

    // Selecionou uma categoria → mostra canais
    if (interaction.isStringSelectMenu() && interaction.customId === 'say_select_categoria') {
      const { mostrarCanaisDaCategoria } = require('./utils/sayManager');
      return mostrarCanaisDaCategoria(interaction);
    }

    // Selecionou um canal → abre modal
    if (interaction.isStringSelectMenu() && interaction.customId === 'say_select_canal') {
      const { abrirModalCanal } = require('./utils/sayManager');
      return abrirModalCanal(interaction);
    }

    // Modal de busca de canal
    if (interaction.isModalSubmit() && interaction.customId === 'say_busca_canal_modal') {
      const { processarBuscaCanal } = require('./utils/sayManager');
      return processarBuscaCanal(interaction);
    }

    // Modal de conteúdo
    if (interaction.isModalSubmit() && (
      interaction.customId === 'say_modal_aqui' ||
      interaction.customId.startsWith('say_modal_canal_') ||
      interaction.customId === 'say_modal_dm'
    )) {
      const { mostrarPreview } = require('./utils/sayManager');
      return mostrarPreview(interaction);
    }

    // Confirmar envio
    if (interaction.isButton() && interaction.customId.startsWith('say_enviar_')) {
      const { confirmarEnvio } = require('./utils/sayManager');
      return confirmarEnvio(interaction);
    }

    // Cancelar preview
    if (interaction.isButton() && interaction.customId === 'say_cancelar_preview') {
      return interaction.update({ content: '✅ Cancelado.', components: [], embeds: [] });
    }
  } catch (error) {
    console.error('Erro no interactionCreate (say):', error);
    if (!interaction.replied && !interaction.deferred) {
      await interaction.reply({
        content: '❌ Ocorreu um erro ao processar sua ação.',
        ephemeral: true,
      }).catch(() => {});
    }
  }
});
// ── Sistema de Jogo da Forca ──
client.on('interactionCreate', async (interaction) => {
  if (!interaction.isButton() && !interaction.isStringSelectMenu() && !interaction.isModalSubmit()) return;
  if (!interaction.customId?.startsWith('forca_')) return;

  // Se já foi respondida (pelo collector do $forca no prefix), ignora
  if (interaction.replied || interaction.deferred) return;

  try {
    const forca = require('./utils/forcaManager');
    const sessaoJogo = forca.JOGOS.get(interaction.channelId);
    const jogo = sessaoJogo?.game;
    // Ações destrutivas (revelar/desistir/encerrar/avançar) só podem ser
    // acionadas por quem criou a partida ou pela staff.
    const podeControlarJogo = () => !jogo?.criadorId || interaction.user.id === jogo.criadorId || isStaff(interaction.member);
    const negarControle = () => interaction.reply({ content: '❌ Só quem criou a partida (ou a staff) pode fazer isso.', ephemeral: true }).catch(() => {});

    // ── Ranking ──
    if (interaction.isButton() && interaction.customId.startsWith('forca_rank_')) {
      const tipo = interaction.customId.replace('forca_rank_', '');
      const embed = forca.criarEmbedRanking(tipo);
      return interaction.update({ embeds: [embed], components: [forca.criarBotoesRanking()] });
    }

    // ── Regras ──
    if (interaction.isButton() && interaction.customId === 'forca_ver_regras') {
      const embed = forca.criarEmbedRegras();
      const { ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
      return interaction.update({
        embeds: [embed],
        components: [new ActionRowBuilder().addComponents(
          new ButtonBuilder().setCustomId('forca_voltar').setLabel('◀ Voltar').setStyle(ButtonStyle.Secondary),
        )],
      });
    }

    // ── Voltar / Cancelar ──
    if (interaction.isButton() && (interaction.customId === 'forca_cancelar')) {
      return interaction.update({ content: '✅ Cancelado.', embeds: [], components: [] });
    }
    if (interaction.isButton() && interaction.customId === 'forca_voltar') {
      const { criarSelectModo, criarSelectDificuldade } = forca;
      const { ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
      const embed = forca.criarEmbedJogo
        ? null
        : require('./utils/theme').criarEmbed({
            titulo: '🎪 Jogo da Forca',
            descricao: '```╔══════════════════════════════╗\n║    🎪 JOGO DA FORCA         ║\n╚══════════════════════════════╝```\n\nBem-vindo ao jogo de palavras! 🎭\n\nEscolha o **modo de jogo** e a **dificuldade**\npara começar.',
            cor: 0xFF69B4,
            rodape: '🎪 Jogo da Forca • Mila Bot',
          });
      return interaction.update({
        embeds: [embed],
        components: [
          new ActionRowBuilder().addComponents(criarSelectModo()),
          new ActionRowBuilder().addComponents(criarSelectDificuldade()),
          new ActionRowBuilder().addComponents(
            new ButtonBuilder().setCustomId('forca_comecar').setLabel('✅ Começar').setStyle(ButtonStyle.Success),
            new ButtonBuilder().setCustomId('forca_ver_regras').setLabel('📖 Regras').setStyle(ButtonStyle.Secondary),
            new ButtonBuilder().setCustomId('forca_cancelar').setLabel('✖️ Cancelar').setStyle(ButtonStyle.Danger),
          ),
        ],
      });
    }

    // ── Começar ──
    if (interaction.isButton() && interaction.customId === 'forca_comecar') {
      const sessao = forca.JOGOS.get(interaction.user.id) || forca.JOGOS.get(interaction.message?.id);
      if (!sessao || !sessao.modo || !sessao.dificuldade) {
        return interaction.reply({ content: '❌ Selecione um modo e uma dificuldade primeiro!', ephemeral: true });
      }

      const { modo, dificuldade } = sessao;

      // Salva a config no user.id para o $forca vs usar depois
      forca.JOGOS.set(interaction.user.id, { modo, dificuldade });

      // Remove da mensagem
      forca.JOGOS.delete(interaction.message?.id);

      if (modo === 'maquina') {
        await interaction.deferUpdate();
        await forca.iniciarJogo(interaction, { dificuldade, modo });
        return;
      }

      // Multiplayer: pede para escolher os oponentes (1 ou mais)
      await interaction.deferUpdate();
      const { UserSelectMenuBuilder, ActionRowBuilder } = require('discord.js');
      const sel = new UserSelectMenuBuilder()
        .setCustomId('forca_select_oponentes')
        .setPlaceholder('Selecione 1 ou mais jogadores para disputar')
        .setMinValues(1)
        .setMaxValues(10);
      const selRow = new ActionRowBuilder().addComponents(sel);
      const selMsg = await interaction.channel.send({
        content: 'Modo ' + (modo === 'cooperativo' ? 'Cooperativo' : 'Competitivo') + ' selecionado (dificuldade: ' + dificuldade + '). Selecione os jogadores para disputar:',
        components: [selRow],
      });
      forca.JOGOS.set(selMsg.id, { modo, dificuldade, dono: { id: interaction.user.id, tag: interaction.user.tag }, selecionando: true });
      forca.JOGOS.set(interaction.user.id, { modo, dificuldade });
      return;
    }

    // ── Select modo ──
    if (interaction.isStringSelectMenu() && interaction.customId === 'forca_select_modo') {
      const modo = interaction.values[0];
      const chave = interaction.user.id;
      const dados = forca.JOGOS.get(chave) || forca.JOGOS.get(interaction.message?.id) || {};
      dados.modo = modo;
      forca.JOGOS.set(interaction.message?.id || chave, dados);
      return interaction.deferUpdate();
    }

    // ── Select dificuldade ──
    if (interaction.isStringSelectMenu() && interaction.customId === 'forca_select_dificuldade') {
      const dif = interaction.values[0];
      const chave = interaction.user.id;
      const dados = forca.JOGOS.get(chave) || forca.JOGOS.get(interaction.message?.id) || {};
      dados.dificuldade = dif;
      forca.JOGOS.set(interaction.message?.id || chave, dados);
      return interaction.deferUpdate();
    }

    // Selecao de oponentes (UserSelectMenu) para multiplayer
    if (interaction.isUserSelectMenu() && interaction.customId === 'forca_select_oponentes') {
      const sessao = forca.JOGOS.get(interaction.message?.id) || forca.JOGOS.get(interaction.user.id) || {};
      const modo = sessao.modo;
      const dificuldade = sessao.dificuldade;
      if (!modo || !dificuldade) {
        return interaction.reply({ content: 'Selecione modo e dificuldade primeiro.', ephemeral: true });
      }
      const selecionados = interaction.values || [];
      const membros = [];
      for (const uid of selecionados) {
        try {
          const m = await interaction.guild.members.fetch(uid);
          if (m && !m.user.bot) membros.push(m);
        } catch {}
      }
      if (membros.length === 0) {
        return interaction.reply({ content: 'Selecione ao menos um jogador válido.', ephemeral: true });
      }
      await interaction.deferUpdate().catch(() => {});
      try { await interaction.message.delete(); } catch {}
      await forca.criarConvite(interaction, dificuldade, modo, membros);
      return;
    }

    // ── Botão Tentar Letra ──
    if (interaction.isButton() && interaction.customId === 'forca_letra') {
      await forca.abrirModalLetra(interaction);
      return;
    }

    // ── Modal de letra ──
    if (interaction.isModalSubmit() && interaction.customId === 'forca_modal_letra') {
      await forca.processarModalLetra(interaction);
      return;
    }

    // ── Palpite ──
    if (interaction.isButton() && interaction.customId === 'forca_palpite') {
      await forca.abrirModalPalpite(interaction);
      return;
    }
    if (interaction.isModalSubmit() && interaction.customId === 'forca_modal_palpite') {
      await forca.processarPalpite(interaction);
      return;
    }

    // ── Revelar ──
    if (interaction.isButton() && interaction.customId === 'forca_revelar') {
      if (!podeControlarJogo()) return negarControle();
      await forca.revelarPalavra(interaction);
      return;
    }

    // ── Desistir ──
    if (interaction.isButton() && interaction.customId === 'forca_desistir') {
      if (!podeControlarJogo()) return negarControle();
      await forca.desistir(interaction);
      return;
    }

    // ── Próxima Rodada (competitivo) ──
    if (interaction.isButton() && interaction.customId === 'forca_proxima_rodada') {
      if (!podeControlarJogo()) return negarControle();
      await forca.proximaRodada(interaction);
      return;
    }

    // ── Encerrar Partida (competitivo) ──
    if (interaction.isButton() && interaction.customId === 'forca_encerrar_partida') {
      if (!podeControlarJogo()) return negarControle();
      await forca.encerrarPartida(interaction);
      return;
    }

    // ── Próxima Palavra (cooperativo) ──
    if (interaction.isButton() && interaction.customId === 'forca_proxima_palavra') {
      if (!podeControlarJogo()) return negarControle();
      await forca.proximaPalavraCoop(interaction);
      return;
    }

    // ── Encerrar Coop ──
    if (interaction.isButton() && interaction.customId === 'forca_encerrar_coop') {
      if (!podeControlarJogo()) return negarControle();
      await forca.encerrarPartida(interaction);
      return;
    }

    // ── Convite ──
    if (interaction.isButton() && interaction.customId === 'forca_convite_aceitar') {
      const JOGOS = forca.JOGOS;
      const msgId = interaction.message?.id;
      const sessao = JOGOS.get(msgId);
      if (!sessao || !sessao.dono) {
        return interaction.reply({ content: '❌ Convite expirado.', ephemeral: true });
      }
      if (!sessao.aceitos) sessao.aceitos = [];
      if (sessao.aceitos.includes(interaction.user.id)) {
        return interaction.reply({ content: '✅ Você já aceitou o convite!', ephemeral: true });
      }
      sessao.aceitos.push(interaction.user.id);

      const total = sessao.convidados.length + 1; // + dono
      if (sessao.aceitos.length >= total) {
        // Todos aceitaram!
        await interaction.update({
          content: '✅ **Todos aceitaram!** 🎪 Preparando o jogo...',
          components: [],
          embeds: [],
        });
        const criando = await interaction.channel.send('🎪 **Armando o jogo...**');
        JOGOS.delete(msgId);
        await forca.iniciarJogo(
          {
            ...interaction,
            editReply: (o) => criando.edit(o),
            channel: interaction.channel,
            channelId: interaction.channelId,
          },
          {
            dificuldade: sessao.dificuldade,
            modo: sessao.modo,
            jogadores: [sessao.dono, ...sessao.convidados].map(u => ({ id: u.id, tag: u.tag, pontos: 0 })),
          }
        );
      } else {
        await interaction.reply({
          content: `✅ **${interaction.user.tag}** aceitou! (${sessao.aceitos.length}/${total})`,
          ephemeral: true,
        });
      }
      return;
    }

    if (interaction.isButton() && interaction.customId === 'forca_convite_recusar') {
      const sessao = forca.JOGOS.get(interaction.message?.id);
      if (sessao) {
        forca.JOGOS.delete(interaction.message?.id);
        await interaction.update({
          content: `❌ **${interaction.user.tag}** recusou o convite. Partida cancelada.`,
          components: [],
          embeds: [],
        });
      }
      return;
    }
  } catch (error) {
    console.error('Erro no interactionCreate (forca):', error);
    if (!interaction.replied && !interaction.deferred) {
      await interaction.reply({
        content: '❌ Ocorreu um erro no jogo da forca.',
        ephemeral: true,
      }).catch(() => {});
    }
  }
});

// ── Cache de presença e membros (alimenta $securitybreach em tempo real) ──
// Só faz sentido se as intents privilegiadas estiverem ativas.
if (intents.includes(GatewayIntentBits.GuildMembers) && intents.includes(GatewayIntentBits.GuildPresences)) {
  const { clientCache, presenceMap } = require('./utils/cache');

  // Mantém o presenceMap sempre atualizado (status online/offline/etc.)
  client.on('presenceUpdate', (_oldPresence, newPresence) => {
    if (newPresence && newPresence.userId) {
      presenceMap.set(newPresence.userId, newPresence.status || 'offline');
    }
  });

  // Quando um membro entra, garante que ele esteja no cache de membros
  client.on('guildMemberAdd', (member) => {
    const entry = clientCache.get(member.guild.id);
    if (entry) entry.members.set(member.id, member);
    else clientCache.set(member.guild.id, { members: new Map([[member.id, member]]), timestamp: Date.now() });
  });

  // Quando um membro sai, remove do cache
  client.on('guildMemberRemove', (member) => {
    clientCache.get(member.guild.id)?.members.delete(member.id);
  });

  // Popula o cache de presença já no boot, para o primeiro $securitybreach não depender de fetch
  client.once('clientReady', async () => {
    try {
      for (const guild of client.guilds.cache.values()) {
        const members = await guild.members.fetch({ withPresences: true }).catch(() => null);
        if (members) {
          clientCache.set(guild.id, { members, timestamp: Date.now() });
          for (const [, m] of members) {
            if (m.presence) presenceMap.set(m.id, m.presence.status || 'offline');
          }
        }
        // (removido: referência inválida a "message" no boot)
      }
      console.log(`${THEME.iconeFooter} Cache de membros/presença populado.`);
    } catch (err) {
      console.error('Erro ao popular cache de membros no boot:', err);
    }
  });
} else {
  console.warn(
    '⚠️ ENABLE_PRIVILEGED_INTENTS não está ativo: $securitybreach fará fetch sob demanda (mais lento). Ative no .env para cache em tempo real.'
  );
}

function bannerShutdown() {
  return [
    '',
    '   ╔═══╗╔╗ ╔╗╔═══╗╔╗   ╔═══╗',
    '   ║╔═╗║║║ ║║║╔══╝║║   ║╔═╗║',
    '   ║╚═╝║║╚═╝║║╚══╗║║   ║╚═╝║',
    '   ║╔╗╔╝║╔═╗║║╔══╝║║ ╔╗║╔╗╔╝',
    '   ║║║╚╗║║ ║║║╚══╗║╚═╝║║║║╚╗',
    '   ╚╝╚═╝╚╝ ╚╝╚═══╝╚═══╝╚╝╚═╝',
    '',
  ].join('\n');
}

process.on('SIGINT', async () => {
  console.log(bannerShutdown());
  logger.aviso(`${THEME.nome} desligando — avisando servidores...`);
  require('./utils/somEspera').pararTodas();
  require('./utils/audioCache').encerrarServidor();
  await avisarShutdown(client);
  await sairDeTodasAsCalls(client);
  logger.sucesso(`Avisos enviados. Volto logo, meu favorito~ ♡`);
  logger.flush();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log(bannerShutdown());
  logger.aviso(`${THEME.nome} desligando — avisando servidores...`);
  require('./utils/somEspera').pararTodas();
  require('./utils/audioCache').encerrarServidor();
  await avisarShutdown(client);
  await sairDeTodasAsCalls(client);
  logger.sucesso(`Avisos enviados. Volto logo, meu favorito~ ♡`);
  logger.flush();
  process.exit(0);
});

// Proteção global: erros não-tratados (ex.: interação inválida) não devem
// derrubar o processo. Logamos e seguimos. (O fluxo já é resiliente por si;
// isto é uma rede de segurança extra para a Mila continuar online.)
process.on('unhandledRejection', (erro) => {
  console.error('⚠️ unhandledRejection (Mila continua online):', erro?.message || erro);
});
process.on('uncaughtException', (erro) => {
  console.error('⚠️ uncaughtException (Mila continua online):', erro?.message || erro);
});

// Login com diagnóstico explícito. Token inválido (401) não é falha
// transitória: sem gateway não existe bot, então o processo encerra com a
// instrução de correção em vez de fingir que está online.
client.login(DISCORD_TOKEN).catch((erro) => {
  const mensagem = String(erro?.message || erro);
  if (/token/i.test(mensagem)) {
    const partes = DISCORD_TOKEN.split('.');
    console.error('');
    console.error('⋆｡°✩ O Discord recusou o DISCORD_TOKEN — 401 Unauthorized.');
    console.error(`   Formato lido: ${DISCORD_TOKEN.length} caracteres, ${partes.length} partes.`);
    console.error('   Um token válido tem 3 partes separadas por ponto (ex.: MTQ... .Gh... .abc...).');
    console.error('');
    console.error('   Como corrigir:');
    console.error('   1. Abra https://discord.com/developers/applications → sua aplicação → Bot.');
    console.error('   2. Clique em "Reset Token" (o token antigo morre na hora, mesmo que pareça igual).');
    console.error('   3. Copie o token novo inteiro, sem espaços e sem aspas, em DISCORD_TOKEN no .env.');
    console.error(`   4. Confira se o CLIENT_ID (${process.env.CLIENT_ID || 'ausente'}) é da MESMA aplicação do token.`);
    console.error('   5. Rode "npm start" de novo.');
    console.error('');
    process.exit(1);
  }
  console.error(`⋆｡°✩ Falha ao conectar no Discord: ${mensagem}`);
  process.exit(1);
});
