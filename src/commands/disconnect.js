import { SlashCommandBuilder } from 'discord.js';
import { useQueue } from 'discord-player';
import { createMusicEmbed, createErrorEmbed } from '../utils/embeds.js';

export const data = new SlashCommandBuilder()
    .setName('disconnect')
    .setDescription('Disconnect the bot from the voice channel');

export async function execute(interaction) {
    const queue = useQueue(interaction.guild.id);
    if (!queue) {
        return interaction.reply({ embeds: [createErrorEmbed('The bot is not in a voice channel!')], ephemeral: true });
    }

    queue.delete();
    return interaction.reply({ embeds: [createMusicEmbed('Disconnected', 'Disconnected from the voice channel.')] });
}
