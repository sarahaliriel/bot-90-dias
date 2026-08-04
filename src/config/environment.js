import 'dotenv/config';

const requiredVariables = ['DISCORD_TOKEN', 'CLIENT_ID', 'GUILD_ID'];

export function validateEnvironment(variableNames = requiredVariables) {
  const missingVariables = variableNames.filter((name) => !process.env[name]?.trim());

  if (missingVariables.length > 0) {
    throw new Error(`Variáveis de ambiente obrigatórias ausentes: ${missingVariables.join(', ')}`);
  }
}

export const environment = {
  discordToken: process.env.DISCORD_TOKEN,
  clientId: process.env.CLIENT_ID,
  guildId: process.env.GUILD_ID,
};
