import assert from 'node:assert/strict';
import test from 'node:test';
import { PermissionFlagsBits } from 'discord.js';
import {
  buildRolesPanel,
  parsePanelColor,
  roleSelectCustomIds,
} from '../src/builders/rolesPanelBuilder.js';
import { roleGroups } from '../src/config/roles.js';
import {
  formatRoleNames,
  mapSelectedRoles,
  replaceExclusiveRole,
  RoleServiceError,
  RoleServiceErrorCodes,
  syncMultipleRoles,
} from '../src/services/roleService.js';

const colorIds = ['11111111111111111', '22222222222222222'];
const unrelatedRoleId = '99999999999999999';

function createMember(
  initialRoleIds = [],
  { manageable = true, botAboveRoles = true, canManageRoles = true } = {},
) {
  const roleIds = new Set(initialRoleIds);
  const operations = [];
  const rolesCache = new Map([...colorIds, unrelatedRoleId].map((id) => [id, { id }]));
  const botMember = {
    permissions: {
      has: (permission) => canManageRoles && permission === PermissionFlagsBits.ManageRoles,
    },
    roles: {
      highest: {
        comparePositionTo: () => (botAboveRoles ? 1 : -1),
      },
    },
  };
  const guild = {
    ownerId: 'owner',
    members: { me: botMember, fetchMe: async () => botMember },
    roles: { cache: rolesCache, fetch: async () => rolesCache },
  };
  const member = {
    id: 'member',
    guild,
    manageable,
    roles: {
      cache: { has: (id) => roleIds.has(id) },
      remove: async (ids) => {
        ids.forEach((id) => roleIds.delete(id));
        operations.push({ type: 'remove', ids });
      },
      add: async (ids) => {
        const normalizedIds = Array.isArray(ids) ? ids : [ids];
        normalizedIds.forEach((id) => roleIds.add(id));
        operations.push({ type: 'add', ids: normalizedIds });
      },
    },
  };

  return { member, roleIds, operations };
}

test('adiciona uma cor a um membro sem cor e preserva cargos externos', async () => {
  const context = createMember([unrelatedRoleId]);

  await replaceExclusiveRole(context.member, colorIds[0], colorIds);

  assert.deepEqual([...context.roleIds].sort(), [colorIds[0], unrelatedRoleId].sort());
});

test('troca apenas o cargo de cor anterior', async () => {
  const context = createMember([colorIds[0], unrelatedRoleId]);

  const changes = await replaceExclusiveRole(context.member, colorIds[1], colorIds);

  assert.deepEqual([...context.roleIds].sort(), [colorIds[1], unrelatedRoleId].sort());
  assert.deepEqual(changes, { addedRoleIds: [colorIds[1]], removedRoleIds: [colorIds[0]] });
});

test('não altera cargos ao selecionar a mesma cor', async () => {
  const context = createMember([colorIds[0], unrelatedRoleId]);

  await replaceExclusiveRole(context.member, colorIds[0], colorIds);

  assert.deepEqual(context.operations, []);
});

test('remove todas as cores sem tocar em outros cargos', async () => {
  const context = createMember([...colorIds, unrelatedRoleId]);

  await replaceExclusiveRole(context.member, null, colorIds);

  assert.deepEqual([...context.roleIds], [unrelatedRoleId]);
});

test('recusa alterações quando o cargo do bot está abaixo das cores', async () => {
  const context = createMember([], { botAboveRoles: false });

  await assert.rejects(replaceExclusiveRole(context.member, colorIds[0], colorIds), {
    code: RoleServiceErrorCodes.hierarchy,
    userMessage: 'Não consigo gerenciar esse cargo porque ele está acima do meu cargo no servidor.',
  });
  assert.deepEqual(context.operations, []);
});

test('retorna mensagem específica para configuração ausente', async () => {
  const context = createMember();

  await assert.rejects(replaceExclusiveRole(context.member, null, [undefined]), {
    code: RoleServiceErrorCodes.configurationMissing,
    userMessage: 'Existe um cargo sem ID configurado no ambiente.',
  });
});

test('retorna mensagem específica quando um cargo não existe', async () => {
  const context = createMember();
  const nonexistentRoleId = '33333333333333333';

  await assert.rejects(replaceExclusiveRole(context.member, null, [nonexistentRoleId]), {
    code: RoleServiceErrorCodes.roleNotFound,
    userMessage: 'Um dos cargos configurados não foi encontrado no servidor.',
  });
});

test('retorna mensagem específica quando falta a permissão ManageRoles', async () => {
  const context = createMember([], { canManageRoles: false });

  await assert.rejects(replaceExclusiveRole(context.member, colorIds[0], colorIds), {
    code: RoleServiceErrorCodes.permission,
    userMessage: 'O bot não possui a permissão necessária para gerenciar cargos.',
  });
});

test('sincroniza uma ou várias seleções sem tocar em cargos externos', async () => {
  const context = createMember([colorIds[0], unrelatedRoleId]);

  await syncMultipleRoles(context.member, colorIds, colorIds);

  assert.deepEqual([...context.roleIds].sort(), [...colorIds, unrelatedRoleId].sort());
});

test('remove uma seleção mantendo outra', async () => {
  const context = createMember([...colorIds, unrelatedRoleId]);

  const changes = await syncMultipleRoles(context.member, [colorIds[1]], colorIds);

  assert.deepEqual([...context.roleIds].sort(), [colorIds[1], unrelatedRoleId].sort());
  assert.deepEqual(changes, { addedRoleIds: [], removedRoleIds: [colorIds[0]] });
});

test('limpa toda a categoria e aceita repetir a mesma combinação', async () => {
  const context = createMember([...colorIds, unrelatedRoleId]);

  await syncMultipleRoles(context.member, colorIds, colorIds);
  assert.deepEqual(context.operations, []);

  await syncMultipleRoles(context.member, [], colorIds);
  assert.deepEqual([...context.roleIds], [unrelatedRoleId]);
});

test('menu de tecnologias comporta as 14 opções e a opção de limpeza', () => {
  const panel = buildRolesPanel();
  const technologyMenu = panel.components
    .map((row) => row.components[0])
    .find((menu) => menu.data.custom_id === roleSelectCustomIds.technologies);

  assert.equal(technologyMenu.data.max_values, 14);
  assert.equal(technologyMenu.options.length, 15);
  assert.ok(technologyMenu.options.length <= 25);
});

test('painel aceita cor hexadecimal e imagem ou GIF configurável', () => {
  const panel = buildRolesPanel({
    color: '#12ABEF',
    imageUrl: 'https://example.com/cargos.gif',
  });
  const embed = panel.embeds[0].toJSON();

  assert.equal(embed.color, 0x12abef);
  assert.equal(embed.image.url, 'https://example.com/cargos.gif');
  assert.equal(parsePanelColor('cor-invalida'), 0x9342cf);
});

test('mapeia e formata corretamente tecnologias com nomes especiais', () => {
  const technologies = Object.values(roleGroups.technologies);
  const selected = mapSelectedRoles(
    ['tech_csharp', 'tech_cpp', 'tech_nextjs', 'tech_nodejs'],
    technologies,
    'tech_none',
  );

  assert.equal(formatRoleNames(selected), 'c#, c/c++, next.js e node.js');
});

test('não aceita values desconhecidos enviados pela interação', () => {
  assert.throws(
    () =>
      mapSelectedRoles(['12345678901234567'], Object.values(roleGroups.technologies), 'tech_none'),
    RoleServiceError,
  );
});

test('menu de pings contém descrições claras e opção de limpeza', () => {
  const panel = buildRolesPanel();
  const pingMenu = panel.components
    .map((row) => row.components[0])
    .find((menu) => menu.data.custom_id === roleSelectCustomIds.pings);
  const descriptions = Object.fromEntries(
    pingMenu.options.map((option) => [option.data.value, option.data.description]),
  );

  assert.equal(pingMenu.data.max_values, 3);
  assert.match(descriptions.ping_study_calls, /call/);
  assert.match(descriptions.ping_questions, /ajuda/);
  assert.match(descriptions.ping_news, /atualizações/);
  assert.ok(descriptions.ping_none);
});

test('todos os IDs internos e custom IDs apontam para os grupos esperados', () => {
  const expectedValues = {
    colors: [
      'color_green',
      'color_orange',
      'color_yellow',
      'color_purple',
      'color_blue',
      'color_pink',
      'color_red',
      'color_black',
      'color_white',
    ],
    areas: [
      'area_programming',
      'area_cybersecurity',
      'area_school',
      'area_languages',
      'area_design',
      'area_other',
    ],
    technologies: [
      'tech_java',
      'tech_csharp',
      'tech_cpp',
      'tech_php',
      'tech_nextjs',
      'tech_javascript',
      'tech_react',
      'tech_nodejs',
      'tech_typescript',
      'tech_go',
      'tech_rust',
      'tech_python',
      'tech_linux',
      'tech_figma',
    ],
    pings: ['ping_study_calls', 'ping_questions', 'ping_news'],
  };

  for (const [groupName, values] of Object.entries(expectedValues)) {
    assert.deepEqual(
      Object.values(roleGroups[groupName]).map((role) => role.value),
      values,
    );
  }

  assert.deepEqual(roleSelectCustomIds, {
    colors: 'roles_color_select',
    areas: 'roles_area_select',
    technologies: 'roles_technology_select',
    pings: 'roles_ping_select',
  });
});
