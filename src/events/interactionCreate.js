import { Events, MessageFlags } from 'discord.js';
import { selectMenuHandlers } from '../interactions/selectMenus/index.js';
import { logger } from '../utils/logger.js';

async function handleCommand(interaction) {
  const command = interaction.client.commands.get(interaction.commandName);

  if (!command) {
    logger.error(`Comando não encontrado: ${interaction.commandName}.`);
    return;
  }

  await command.execute(interaction);
}

async function handleSelectMenu(interaction) {
  const handler = selectMenuHandlers.get(interaction.customId);
  if (!handler) return;

  await handler.execute(interaction);
}

export default {
  name: Events.InteractionCreate,
  once: false,

  async execute(interaction) {
    if (!interaction.isChatInputCommand() && !interaction.isStringSelectMenu()) return;

    try {
      if (interaction.isChatInputCommand()) await handleCommand(interaction);
      else await handleSelectMenu(interaction);
    } catch (error) {
      const interactionName = interaction.isChatInputCommand()
        ? `/${interaction.commandName}`
        : interaction.customId;
      logger.error(`Erro ao executar ${interactionName}.`, error);

      const response = {
        content: 'Ocorreu um erro ao executar este comando.',
        flags: MessageFlags.Ephemeral,
      };

      if (interaction.replied || interaction.deferred) {
        await interaction.followUp(response).catch((replyError) => {
          logger.error('Não foi possível enviar a mensagem de erro.', replyError);
        });
      } else {
        await interaction.reply(response).catch((replyError) => {
          logger.error('Não foi possível responder à interação.', replyError);
        });
      }
    }
  },
};
