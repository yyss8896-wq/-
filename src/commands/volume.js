import { SlashCommandBuilder } from 'discord.js';
import { useQueue } from 'discord-player';
import { createMusicEmbed, createErrorEmbed } from '../utils/embeds.js';

export const data = new SlashCommandBuilder()
    .setName('volume')
    .setDescription('Adjust the volume')
    .addIntegerOption(option =>
        option.setName('amount')
            .setDescription('Volume amount (0-100)')
            .setRequired(true)
            .setMinValue(0)
            .setMaxValue(100));

export async function execute(interaction) {
    const queue = useQueue(interaction.guild.id);
    if (!queue || !queue.isPlaying()) {
        return interaction.reply({ embeds: [createErrorEmbed('No music is currently playing!')], ephemeral: true });
    }

    const volume = interaction.options.getInteger('amount');
    queue.node.setVolume(volume);

    return interaction.reply({ embeds: [createMusicEmbed('Volume', `Volume set to **${volume}%**.`)] });
}
