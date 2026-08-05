import { EmbedBuilder } from 'discord.js';

function channelMention(channelId, fallbackName) {
  return channelId?.trim() ? `<#${channelId}>` : `#${fallbackName}`;
}

export function buildWelcomeMessage(member, config) {
  const rulesChannel = channelMention(config.rulesChannelId, 'regras');
  const registrationChannel = channelMention(config.registrationChannelId, 'registro');
  const introductionChannel = channelMention(config.introductionChannelId, 'apresentação');

  const embed = new EmbedBuilder()
    .setColor(0x9342cf)
    .setTitle(`Bem-vindo, ${member.displayName}! <3`)
    .setDescription(
      [
        `Bem-vindo ${member}! Estamos muito felizes em ter você como novo membro da nossa comunidade!`,
        'Aqui estamos construindo disciplina e evoluindo na programação.',
        '',
        'Para começar, confira os canais abaixo:',
        rulesChannel,
        registrationChannel,
        introductionChannel,
      ].join('\n'),
    )
    .setThumbnail(member.user.displayAvatarURL({ size: 256 }))
    .setFooter({ text: `Agora somos ${member.guild.memberCount} membros!` });

  if (config.imageUrl?.trim()) {
    embed.setImage(config.imageUrl.trim());
  }

  return {
    content: `${member} acabou de entrar no servidor!`,
    embeds: [embed],
    allowedMentions: { users: [member.id] },
  };
}
