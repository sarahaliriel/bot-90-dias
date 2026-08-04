import { createClient, prepareClient } from './client.js';
import { environment, validateEnvironment } from './config/environment.js';
import { logger } from './utils/logger.js';

async function start() {
  validateEnvironment();

  const client = createClient();
  await prepareClient(client);
  await client.login(environment.discordToken);
}

start().catch((error) => {
  logger.error('Não foi possível iniciar o bot.', error);
  process.exitCode = 1;
});
