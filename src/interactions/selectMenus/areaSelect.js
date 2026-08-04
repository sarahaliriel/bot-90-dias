import { roleGroups } from '../../config/roles.js';
import { createMultipleRoleSelect } from './createMultipleRoleSelect.js';

export default createMultipleRoleSelect({
  roleEntries: Object.values(roleGroups.areas),
  clearValue: 'area_none',
  updatedMessage: 'Suas áreas foram atualizadas',
  clearedMessage: 'Todos os seus cargos de área foram removidos.',
  errorMessage: 'Não consegui atualizar suas áreas. Verifique a hierarquia dos cargos do bot.',
  category: 'areas',
});
