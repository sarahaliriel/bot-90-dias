import { REST, Routes } from 'discord.js';
import { fileURLToPath } from 'node:url';
import { environment, validateEnvironment } from '../src/config/environment.js';
import { loadCommands } from '../src/loaders/commandLoader.js';
import { logger } from '../src/utils/logger.js';

const commandsDirectory = fileURLToPath(new URL('../src/commands', import.meta.url));

async function deployCommands() {
  validateEnvironment();

  const commands = await loadCommands(commandsDirectory);
  const commandData = commands.map((command) => command.data.toJSON());
  const rest = new REST().setToken(environment.discordToken);

  logger.info(`Registrando ${commandData.length} comando(s) no servidor configurado...`);

  await rest.put(Routes.applicationGuildCommands(environment.clientId, environment.guildId), {
    body: commandData,
  });

  logger.info(`${commandData.length} comando(s) registrado(s) com sucesso.`);
}

deployCommands().catch((error) => {
  logger.error('Não foi possível registrar os comandos.', error);
  process.exitCode = 1;
});
