import { SlashCommandBuilder } from 'discord.js';
import { useQueue } from 'discord-player';
import { createMusicEmbed, createErrorEmbed } from '../utils/embeds.js';

export const data = new SlashCommandBuilder()
    .setName('stop')
    .setDescription('Stop the player and clear the queue');

export async function execute(interaction) {
    const queue = useQueue(interaction.guild.id);
    if (!queue) {
        return interaction.reply({ embeds: [createErrorEmbed('No music is currently playing!')], ephemeral: true });
    }
    queue.delete();
    return interaction.reply({ embeds: [createMusicEmbed('Stopped', 'Stopped the player and cleared the queue.')] });
}
