import { Client, Collection, GatewayIntentBits } from 'discord.js';
import { fileURLToPath } from 'node:url';
import { loadClientCommands } from './loaders/commandLoader.js';
import { loadEvents } from './loaders/eventLoader.js';

const commandsDirectory = fileURLToPath(new URL('./commands', import.meta.url));
const eventsDirectory = fileURLToPath(new URL('./events', import.meta.url));

export function createClient() {
  const client = new Client({
    intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers],
  });
  client.commands = new Collection();

  return client;
}

export async function prepareClient(client) {
  await loadClientCommands(client, commandsDirectory);
  await loadEvents(client, eventsDirectory);
}
