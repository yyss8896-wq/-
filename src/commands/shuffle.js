import { SlashCommandBuilder } from 'discord.js';
import { useQueue } from 'discord-player';
import { createMusicEmbed, createErrorEmbed } from '../utils/embeds.js';

export const data = new SlashCommandBuilder()
    .setName('shuffle')
    .setDescription('Shuffle the queue');

export async function execute(interaction) {
    const queue = useQueue(interaction.guild.id);
    if (!queue || queue.tracks.size < 2) {
        return interaction.reply({ embeds: [createErrorEmbed('Not enough songs in the queue to shuffle!')], ephemeral: true });
    }

    queue.tracks.shuffle();
    return interaction.reply({ embeds: [createMusicEmbed('Shuffled', 'Shuffled the queue.')] });
}
