import { SlashCommandBuilder } from 'discord.js';
import { useQueue } from 'discord-player';
import { createMusicEmbed, createErrorEmbed } from '../utils/embeds.js';

export const data = new SlashCommandBuilder()
    .setName('resume')
    .setDescription('Resume the current song');

export async function execute(interaction) {
    const queue = useQueue(interaction.guild.id);
    if (!queue || !queue.isPaused()) {
        return interaction.reply({ embeds: [createErrorEmbed('Music is not paused!')], ephemeral: true });
    }
    queue.node.setPaused(false);
    return interaction.reply({ embeds: [createMusicEmbed('Resumed', 'Resumed the current song.')] });
}
