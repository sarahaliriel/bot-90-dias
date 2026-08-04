import { roleGroups } from '../../config/roles.js';
import { createMultipleRoleSelect } from './createMultipleRoleSelect.js';

export default createMultipleRoleSelect({
  roleEntries: Object.values(roleGroups.technologies),
  clearValue: 'tech_none',
  updatedMessage: 'Suas tecnologias foram atualizadas',
  clearedMessage: 'Todos os seus cargos de tecnologia foram removidos.',
  errorMessage:
    'Não consegui atualizar suas tecnologias. Verifique a hierarquia dos cargos do bot.',
  category: 'technologies',
});
