import { PermissionFlagsBits } from 'discord.js';

const snowflakePattern = /^\d{17,20}$/;

export const RoleServiceErrorCodes = {
  configurationMissing: 'CONFIGURATION_MISSING',
  configurationInvalid: 'CONFIGURATION_INVALID',
  roleNotFound: 'ROLE_NOT_FOUND',
  hierarchy: 'HIERARCHY',
  permission: 'PERMISSION',
  memberUnmanageable: 'MEMBER_UNMANAGEABLE',
  invalidSelection: 'INVALID_SELECTION',
};

export class RoleServiceError extends Error {
  constructor(code, message, userMessage = 'Não consegui atualizar seus cargos.') {
    super(message);
    this.name = 'RoleServiceError';
    this.code = code;
    this.userMessage = userMessage;
  }
}

export function getAvailableRoleIds(roleEntries) {
  return roleEntries.map((role) => role.id);
}

export function mapSelectedRoles(selectedValues, roleEntries, clearValue) {
  if (selectedValues.includes(clearValue)) return [];

  const rolesByValue = new Map(roleEntries.map((role) => [role.value, role]));
  const hasUnknownValue = selectedValues.some((value) => !rolesByValue.has(value));

  if (hasUnknownValue) {
    throw new RoleServiceError(
      RoleServiceErrorCodes.invalidSelection,
      'A interação contém uma opção de cargo desconhecida.',
    );
  }

  return selectedValues.map((value) => rolesByValue.get(value));
}

export function formatRoleNames(roleEntries) {
  const names = roleEntries.map((role) => role.name);

  if (names.length < 2) return names.join('');
  return `${names.slice(0, -1).join(', ')} e ${names.at(-1)}`;
}

export function canManageMember(member, guild) {
  return member.id !== guild.ownerId && member.manageable;
}

export function roleExists(guild, roleId) {
  return guild.roles.cache.has(roleId);
}

export function isRoleBelowBot(guild, roleId) {
  const role = guild.roles.cache.get(roleId);
  const botMember = guild.members.me;
  return Boolean(role && botMember && botMember.roles.highest.comparePositionTo(role) > 0);
}

async function validateRoleOperation(member, availableRoleIds) {
  const { guild } = member;
  const botMember = guild.members.me ?? (await guild.members.fetchMe());

  if (!botMember.permissions.has(PermissionFlagsBits.ManageRoles)) {
    throw new RoleServiceError(
      RoleServiceErrorCodes.permission,
      'O bot não possui a permissão ManageRoles.',
      'O bot não possui a permissão necessária para gerenciar cargos.',
    );
  }

  if (!canManageMember(member, guild)) {
    throw new RoleServiceError(
      RoleServiceErrorCodes.memberUnmanageable,
      'O membro não pode ser gerenciado pelo bot.',
      'Não consigo alterar os cargos deste membro devido à hierarquia do servidor.',
    );
  }

  const missingRoleIds = availableRoleIds.filter((roleId) => !roleId?.trim());
  if (missingRoleIds.length > 0) {
    throw new RoleServiceError(
      RoleServiceErrorCodes.configurationMissing,
      `${missingRoleIds.length} cargo(s) sem ID na configuração.`,
      'Existe um cargo sem ID configurado no ambiente.',
    );
  }

  const invalidRoleIds = availableRoleIds.filter((roleId) => !snowflakePattern.test(roleId));
  if (invalidRoleIds.length > 0) {
    throw new RoleServiceError(
      RoleServiceErrorCodes.configurationInvalid,
      'Há IDs de cargo inválidos na configuração.',
      'Existe um cargo com ID inválido configurado no ambiente.',
    );
  }

  await guild.roles.fetch();

  const nonexistentRoleIds = availableRoleIds.filter((roleId) => !roleExists(guild, roleId));
  if (nonexistentRoleIds.length > 0) {
    throw new RoleServiceError(
      RoleServiceErrorCodes.roleNotFound,
      'Há cargos configurados que não existem no servidor.',
      'Um dos cargos configurados não foi encontrado no servidor.',
    );
  }

  const unreachableRoleIds = availableRoleIds.filter((roleId) => !isRoleBelowBot(guild, roleId));
  if (unreachableRoleIds.length > 0) {
    throw new RoleServiceError(
      RoleServiceErrorCodes.hierarchy,
      'Há cargos configurados acima do cargo mais alto do bot.',
      'Não consigo gerenciar esse cargo porque ele está acima do meu cargo no servidor.',
    );
  }
}

export async function replaceExclusiveRole(member, selectedRoleId, availableRoleIds) {
  if (selectedRoleId !== null && !availableRoleIds.includes(selectedRoleId)) {
    throw new RoleServiceError(
      RoleServiceErrorCodes.invalidSelection,
      'O cargo exclusivo selecionado não pertence à categoria recebida.',
    );
  }

  await validateRoleOperation(member, availableRoleIds);

  const rolesToRemove = availableRoleIds.filter(
    (roleId) => roleId !== selectedRoleId && member.roles.cache.has(roleId),
  );
  const rolesToAdd =
    selectedRoleId && !member.roles.cache.has(selectedRoleId) ? [selectedRoleId] : [];

  if (rolesToRemove.length > 0) await member.roles.remove(rolesToRemove);
  if (rolesToAdd.length > 0) await member.roles.add(rolesToAdd);

  return { addedRoleIds: rolesToAdd, removedRoleIds: rolesToRemove };
}

export async function syncMultipleRoles(member, selectedRoleIds, availableRoleIds) {
  if (selectedRoleIds.some((roleId) => !availableRoleIds.includes(roleId))) {
    throw new RoleServiceError(
      RoleServiceErrorCodes.invalidSelection,
      'Um cargo selecionado não pertence à categoria recebida.',
    );
  }

  await validateRoleOperation(member, availableRoleIds);

  const selectedIds = new Set(selectedRoleIds);
  const rolesToRemove = availableRoleIds.filter(
    (roleId) => member.roles.cache.has(roleId) && !selectedIds.has(roleId),
  );
  const rolesToAdd = selectedRoleIds.filter((roleId) => !member.roles.cache.has(roleId));

  if (rolesToRemove.length > 0) await member.roles.remove(rolesToRemove);
  if (rolesToAdd.length > 0) await member.roles.add(rolesToAdd);

  return { addedRoleIds: rolesToAdd, removedRoleIds: rolesToRemove };
}
