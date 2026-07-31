import { Events } from 'discord.js';
import { createErrorEmbed } from '../utils/embeds.js';
import { useQueue } from 'discord-player';

export const name = Events.InteractionCreate;

export async function execute(interaction) {
    if (interaction.isButton()) {
        const queue = useQueue(interaction.guild.id);
        if (!queue) return interaction.reply({ content: 'No music is playing.', ephemeral: true });

        switch (interaction.customId) {
            case 'pause_resume':
                queue.node.setPaused(!queue.node.isPaused());
                await interaction.reply({ content: `Music ${queue.node.isPaused() ? 'paused' : 'resumed'}!`, ephemeral: true });
                break;
            case 'skip':
                queue.node.skip();
                await interaction.reply({ content: 'Skipped!', ephemeral: true });
                break;
            case 'stop':
                queue.delete();
                await interaction.reply({ content: 'Stopped!', ephemeral: true });
                break;
        }
        return;
    }

    if (!interaction.isChatInputCommand()) return;

    const command = interaction.client.commands.get(interaction.commandName);

    if (!command) {
        console.error(`No command matching ${interaction.commandName} was found.`);
        return;
    }

    try {
        await command.execute(interaction);
    } catch (error) {
        console.error(error);
        const errorEmbed = createErrorEmbed('There was an error while executing this command!');
        if (interaction.replied || interaction.deferred) {
            await interaction.followUp({ embeds: [errorEmbed], ephemeral: true });
        } else {
            await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
        }
    }
}
