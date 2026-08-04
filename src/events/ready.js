import { Events } from 'discord.js';
import { logger } from '../utils/logger.js';

export default {
  name: Events.ClientReady,
  once: true,

  execute(client) {
    logger.info(`Bot online como ${client.user.tag}.`);
  },
};
