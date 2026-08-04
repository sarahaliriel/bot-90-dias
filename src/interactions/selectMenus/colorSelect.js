import { MessageFlags } from 'discord.js';
import { roleGroups } from '../../config/roles.js';
import {
  getAvailableRoleIds,
  mapSelectedRoles,
  replaceExclusiveRole,
  RoleServiceError,
} from '../../services/roleService.js';
import { logRoleChange, logRoleError } from '../../utils/roleLogger.js';

const colorRoles = Object.values(roleGroups.colors);

export default {
  async execute(interaction) {
    if (!interaction.inGuild() || !interaction.member) {
      await interaction.reply({
        content: 'Este painel só pode ser utilizado dentro do servidor.',
        flags: MessageFlags.Ephemeral,
      });
      return;
    }

    await interaction.deferReply({ flags: MessageFlags.Ephemeral });

    try {
      const selectedRoles = mapSelectedRoles(interaction.values, colorRoles, 'color_none');
      const selectedRole = selectedRoles[0] ?? null;
      const availableRoleIds = getAvailableRoleIds(colorRoles);
      const member = await interaction.guild.members.fetch(interaction.user.id);

      const changes = await replaceExclusiveRole(
        member,
        selectedRole?.id ?? null,
        availableRoleIds,
      );

      logRoleChange({ userId: interaction.user.id, category: 'colors', ...changes });

      await interaction.editReply(
        selectedRole
          ? `Sua cor foi atualizada para ${selectedRole.name}.`
          : 'Seu cargo de cor foi removido.',
      );
    } catch (error) {
      logRoleError({ userId: interaction.user.id, category: 'colors', error });
      await interaction.editReply(
        error instanceof RoleServiceError
          ? error.userMessage
          : 'Não consegui atualizar sua cor. Verifique a hierarquia dos cargos do bot.',
      );
    }
  },
};
