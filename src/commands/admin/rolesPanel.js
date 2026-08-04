import { MessageFlags, PermissionFlagsBits, SlashCommandBuilder } from 'discord.js';
import { buildRolesPanel } from '../../builders/rolesPanelBuilder.js';
import { logger } from '../../utils/logger.js';

export default {
  data: new SlashCommandBuilder()
    .setName('painel-cargos')
    .setDescription('Publica o painel de seleção de cargos neste canal.')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),

  async execute(interaction) {
    if (
      !interaction.inGuild() ||
      !interaction.memberPermissions?.has(PermissionFlagsBits.ManageGuild)
    ) {
      await interaction.reply({
        content: 'Você precisa da permissão Gerenciar Servidor para publicar este painel.',
        flags: MessageFlags.Ephemeral,
      });
      return;
    }

    if (!interaction.channel?.isSendable()) {
      await interaction.reply({
        content: 'Não consigo enviar o painel neste canal.',
        flags: MessageFlags.Ephemeral,
      });
      return;
    }

    await interaction.deferReply({ flags: MessageFlags.Ephemeral });

    try {
      await interaction.channel.send(buildRolesPanel());
      logger.info(
        `[ROLES] panel_published guild=${interaction.guildId} channel=${interaction.channelId} user=${interaction.user.id}`,
      );
      await interaction.editReply('Painel de cargos publicado com sucesso.');
    } catch (error) {
      logger.error(
        `[ROLES] panel_publish_failed guild=${interaction.guildId} channel=${interaction.channelId}`,
        error,
      );
      await interaction.editReply(
        'Não consegui publicar o painel. Verifique minhas permissões para ver e enviar mensagens neste canal.',
      );
    }
  },
};
