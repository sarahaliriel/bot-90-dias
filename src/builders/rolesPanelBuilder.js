import {
  ActionRowBuilder,
  EmbedBuilder,
  StringSelectMenuBuilder,
  StringSelectMenuOptionBuilder,
} from 'discord.js';
import { roleGroups } from '../config/roles.js';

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

export function buildRolesPanel() {
  const embed = new EmbedBuilder()
    .setColor(0x5865f2)
    .setTitle('Personalize seus cargos')
    .setDescription(
      [
        'Escolha abaixo sua cor, áreas de estudo, tecnologias e os avisos que deseja receber.',
        '',
        'Você pode alterar suas escolhas sempre que quiser.',
        '',
        '*As alterações afetam apenas os cargos disponíveis neste painel.*',
      ].join('\n'),
    );

  const components = ['colors', 'areas', 'technologies', 'pings'].map((groupName) =>
    new ActionRowBuilder().addComponents(buildSelectMenu(groupName)),
  );

  return { embeds: [embed], components };
}
