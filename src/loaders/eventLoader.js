import { readdir } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { logger } from '../utils/logger.js';

export async function loadEvents(client, directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const eventFiles = entries
    .filter((entry) => entry.isFile() && entry.name.endsWith('.js'))
    .map((entry) => path.join(directory, entry.name));

  for (const file of eventFiles) {
    const { default: event } = await import(pathToFileURL(file).href);

    if (!event?.name || typeof event.execute !== 'function') {
      throw new Error(`Evento inválido em ${file}: exporte "name", "once" e "execute".`);
    }

    const listener = (...args) => event.execute(...args);
    client[event.once ? 'once' : 'on'](event.name, listener);
  }

  logger.info(`${eventFiles.length} evento(s) carregado(s).`);
}
