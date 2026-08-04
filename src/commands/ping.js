import { MessageFlags, SlashCommandBuilder } from 'discord.js';

export default {
  data: new SlashCommandBuilder().setName('ping').setDescription('Verifica se o bot está online.'),

  async execute(interaction) {
    const responseTime = Date.now() - interaction.createdTimestamp;
    const websocketLatency = Math.round(interaction.client.ws.ping);

    await interaction.reply({
      content: [
        'Bot Desafio 90 Dias está online.',
        '',
        `WebSocket: ${websocketLatency}ms`,
        `Resposta: ${responseTime}ms`,
      ].join('\n'),
      flags: MessageFlags.Ephemeral,
    });
  },
};
