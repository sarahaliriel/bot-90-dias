import { roleGroups } from '../../config/roles.js';
import { createMultipleRoleSelect } from './createMultipleRoleSelect.js';

export default createMultipleRoleSelect({
  roleEntries: Object.values(roleGroups.pings),
  clearValue: 'ping_none',
  updatedMessage: 'Seus pings foram atualizados',
  clearedMessage: 'Todos os seus cargos de ping foram removidos.',
  errorMessage: 'Não consegui atualizar seus pings. Verifique a hierarquia dos cargos do bot.',
  category: 'pings',
});
