import assert from 'node:assert/strict';
import test from 'node:test';
import { buildWelcomeMessage } from '../src/builders/welcomeBuilder.js';

const member = {
  id: '123456789012345678',
  displayName: 'Novo Membro',
  toString: () => '<@123456789012345678>',
  user: { displayAvatarURL: () => 'https://cdn.discordapp.com/avatar.png' },
  guild: { memberCount: 42 },
};

test('monta a mensagem de boas-vindas com usuário e canais mencionados', () => {
  const message = buildWelcomeMessage(member, {
    rulesChannelId: '111111111111111111',
    registrationChannelId: '222222222222222222',
    introductionChannelId: '333333333333333333',
  });
  const embed = message.embeds[0].toJSON();

  assert.equal(message.content, '<@123456789012345678> acabou de entrar no servidor!');
  assert.deepEqual(message.allowedMentions, { users: ['123456789012345678'] });
  assert.match(embed.description, /<#111111111111111111>/);
  assert.match(embed.description, /<#222222222222222222>/);
  assert.match(embed.description, /<#333333333333333333>/);
  assert.equal(embed.image, undefined);
});

test('adiciona imagem opcional ao embed', () => {
  const message = buildWelcomeMessage(member, {
    imageUrl: 'https://example.com/welcome.png',
  });

  assert.equal(message.embeds[0].toJSON().image.url, 'https://example.com/welcome.png');
});
