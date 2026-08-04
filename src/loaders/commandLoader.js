import { readdir } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { logger } from '../utils/logger.js';

async function findJavaScriptFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(
    entries.map(async (entry) => {
      const entryPath = path.join(directory, entry.name);
      return entry.isDirectory() ? findJavaScriptFiles(entryPath) : entryPath;
    }),
  );

  return files.flat().filter((file) => file.endsWith('.js'));
}

export async function loadCommands(directory) {
  const commandFiles = await findJavaScriptFiles(directory);
  const commands = [];

  for (const file of commandFiles) {
    const { default: command } = await import(pathToFileURL(file).href);

    if (!command?.data || typeof command.execute !== 'function') {
      throw new Error(`Comando inválido em ${file}: exporte "data" e "execute".`);
    }

    commands.push(command);
  }

  return commands;
}

export async function loadClientCommands(client, directory) {
  const commands = await loadCommands(directory);

  for (const command of commands) {
    client.commands.set(command.data.name, command);
  }

  logger.info(`${commands.length} comando(s) carregado(s).`);
}
