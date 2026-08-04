import { MessageFlags } from 'discord.js';
import {
  formatRoleNames,
  getAvailableRoleIds,
  mapSelectedRoles,
  RoleServiceError,
  syncMultipleRoles,
} from '../../services/roleService.js';
import { logRoleChange, logRoleError } from '../../utils/roleLogger.js';

export function createMultipleRoleSelect({
  roleEntries,
  clearValue,
  updatedMessage,
  clearedMessage,
  errorMessage,
  category,
}) {
  return {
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
        const selectedRoles = mapSelectedRoles(interaction.values, roleEntries, clearValue);
        const member = await interaction.guild.members.fetch(interaction.user.id);

        const changes = await syncMultipleRoles(
          member,
          selectedRoles.map((role) => role.id),
          getAvailableRoleIds(roleEntries),
        );

        logRoleChange({ userId: interaction.user.id, category, ...changes });

        const response =
          selectedRoles.length > 0
            ? `${updatedMessage}: ${formatRoleNames(selectedRoles)}.`
            : clearedMessage;
        await interaction.editReply(response);
      } catch (error) {
        logRoleError({ userId: interaction.user.id, category, error });
        await interaction.editReply(
          error instanceof RoleServiceError ? error.userMessage : errorMessage,
        );
      }
    },
  };
}
