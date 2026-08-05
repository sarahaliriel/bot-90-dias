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
  welcome: {
    channelId: process.env.WELCOME_CHANNEL_ID,
    memberRoleId: process.env.MEMBER_ROLE_ID,
    rulesChannelId: process.env.RULES_CHANNEL_ID,
    registrationChannelId: process.env.REGISTRATION_CHANNEL_ID,
    introductionChannelId: process.env.INTRODUCTION_CHANNEL_ID,
    imageUrl: process.env.WELCOME_IMAGE_URL,
  },
  rolesPanel: {
    color: process.env.ROLES_PANEL_COLOR,
    imageUrl: process.env.ROLES_PANEL_IMAGE_URL,
  },
};
