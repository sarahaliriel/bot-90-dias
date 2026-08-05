import {
  ActionRowBuilder,
  EmbedBuilder,
  StringSelectMenuBuilder,
  StringSelectMenuOptionBuilder,
} from 'discord.js';
import { environment } from '../config/environment.js';
import { roleGroups } from '../config/roles.js';

const defaultPanelColor = 0x9342cf;

export function parsePanelColor(value) {
  const normalized = value?.trim().replace(/^#/, '');

  if (!normalized || !/^[0-9a-f]{6}$/i.test(normalized)) return defaultPanelColor;

  return Number.parseInt(normalized, 16);
}

export const roleSelectCustomIds = {
  colors: 'roles_color_select',
  areas: 'roles_area_select',
  technologies: 'roles_technology_select',
  pings: 'roles_ping_select',
};

const clearOptions = {
  colors: {
    label: 'Remover minha cor',
    value: 'color_none',
    description: 'Remove seu cargo de cor.',
  },
  areas: {
    label: 'Remover todas as áreas',
    value: 'area_none',
    description: 'Remove todos os seus cargos de área.',
  },
  technologies: {
    label: 'Remover todas as tecnologias',
    value: 'tech_none',
    description: 'Remove todos os seus cargos de tecnologia.',
  },
  pings: {
    label: 'Remover todos os pings',
    value: 'ping_none',
    description: 'Remove todos os seus cargos de aviso.',
  },
};

const menuSettings = {
  colors: { placeholder: 'Escolha a cor do seu nome', maxValues: 1 },
  areas: { placeholder: 'Escolha suas áreas de estudo' },
  technologies: { placeholder: 'Escolha suas tecnologias' },
  pings: { placeholder: 'Escolha os avisos que deseja receber' },
};

const pingDescriptions = {
  ping_study_calls: 'Receba avisos quando alguém organizar uma call.',
  ping_questions: 'Receba marcações em pedidos de ajuda.',
  ping_news: 'Receba atualizações importantes do desafio.',
};

function buildSelectMenu(groupName) {
  const roles = Object.values(roleGroups[groupName]);
  const settings = menuSettings[groupName];
  const options = roles.map((role) =>
    new StringSelectMenuOptionBuilder()
      .setLabel(role.name)
      .setValue(role.value)
      .setDescription(pingDescriptions[role.value] ?? `Selecionar ${role.name}.`),
  );

  options.push(new StringSelectMenuOptionBuilder(clearOptions[groupName]));

  return new StringSelectMenuBuilder()
    .setCustomId(roleSelectCustomIds[groupName])
    .setPlaceholder(settings.placeholder)
    .setMinValues(1)
    .setMaxValues(settings.maxValues ?? roles.length)
    .addOptions(options);
}

export function buildRolesPanel(config = environment.rolesPanel) {
  const embed = new EmbedBuilder()
    .setColor(parsePanelColor(config?.color))
    .setTitle('✨ Personalize seu perfil')
    .setDescription(
      [
        'Deixe seu perfil com a sua cara escolhendo os cargos nos menus abaixo.',
        '',
        '**Cor** — escolha uma cor para o seu nome.',
        '**Área de estudo** — mostre o que você está estudando.',
        '**Tecnologias** — selecione as ferramentas que você usa ou aprende.',
        '**Notificações** — escolha quais avisos deseja receber.',
        '',
        'Você pode voltar e alterar suas escolhas quando quiser.',
      ].join('\n'),
    )
    .setFooter({ text: 'Use os quatro menus abaixo para configurar seus cargos.' });

  if (config?.imageUrl?.trim()) {
    embed.setImage(config.imageUrl.trim());
  }

  const components = ['colors', 'areas', 'technologies', 'pings'].map((groupName) =>
    new ActionRowBuilder().addComponents(buildSelectMenu(groupName)),
  );

  return { embeds: [embed], components };
}
