import { RoleServiceError, RoleServiceErrorCodes } from '../services/roleService.js';
import { logger } from './logger.js';

const loggedErrorNames = {
  [RoleServiceErrorCodes.permission]: 'permission',
  [RoleServiceErrorCodes.configurationMissing]: 'configuration_missing',
  [RoleServiceErrorCodes.configurationInvalid]: 'configuration_invalid',
  [RoleServiceErrorCodes.roleNotFound]: 'role_not_found',
  [RoleServiceErrorCodes.hierarchy]: 'hierarchy',
  [RoleServiceErrorCodes.memberUnmanageable]: 'member_unmanageable',
  [RoleServiceErrorCodes.invalidSelection]: 'invalid_selection',
};

export function logRoleChange({ userId, category, addedRoleIds, removedRoleIds }) {
  logger.info(
    `[ROLES] user=${userId} category=${category} added=${addedRoleIds.length} removed=${removedRoleIds.length}`,
  );
}

export function logRoleError({ userId, category, error }) {
  const errorName =
    error instanceof RoleServiceError ? loggedErrorNames[error.code] : 'unexpected_error';
  logger.error(`[ROLES] user=${userId} category=${category} error=${errorName}`, error);
}
