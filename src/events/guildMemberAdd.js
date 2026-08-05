import { Events } from 'discord.js';
import { buildWelcomeMessage } from '../builders/welcomeBuilder.js';
import { environment } from '../config/environment.js';
import { logger } from '../utils/logger.js';

export default {
  name: Events.GuildMemberAdd,
  once: false,

  async execute(member) {
    if (member.user.bot || member.guild.id !== environment.guildId) return;

    const config = environment.welcome;

    if (config.memberRoleId?.trim()) {
      try {
        await member.roles.add(config.memberRoleId.trim(), 'Cargo automático de novo membro');
        logger.info(`[WELCOME] Cargo de membro atribuído a user=${member.id}.`);
      } catch (error) {
        logger.error(`[WELCOME] Não foi possível atribuir o cargo a user=${member.id}.`, error);
      }
    } else {
      logger.error('[WELCOME] MEMBER_ROLE_ID não está configurado.');
    }

    if (!config.channelId?.trim()) {
      logger.error('[WELCOME] WELCOME_CHANNEL_ID não está configurado.');
      return;
    }

    try {
      const channel = await member.guild.channels.fetch(config.channelId.trim());

      if (!channel?.isTextBased() || !channel.isSendable()) {
        logger.error('[WELCOME] O canal configurado não aceita mensagens.');
        return;
      }

      await channel.send(buildWelcomeMessage(member, config));
      logger.info(`[WELCOME] Mensagem enviada para user=${member.id}.`);
    } catch (error) {
      logger.error(`[WELCOME] Não foi possível enviar a mensagem para user=${member.id}.`, error);
    }
  },
};
