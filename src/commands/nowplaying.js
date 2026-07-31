import { SlashCommandBuilder } from 'discord.js';
import { useQueue } from 'discord-player';
import { createMusicEmbed, createErrorEmbed } from '../utils/embeds.js';

export const data = new SlashCommandBuilder()
    .setName('nowplaying')
    .setDescription('Show information about the current song');

export async function execute(interaction) {
    const queue = useQueue(interaction.guild.id);
    if (!queue || !queue.isPlaying()) {
        return interaction.reply({ embeds: [createErrorEmbed('No music is currently playing!')], ephemeral: true });
    }

    const track = queue.currentTrack;
    const progress = queue.node.createProgressBar();

    return interaction.reply({
        embeds: [createMusicEmbed('Now Playing', `**[${track.title}](${track.url})**\nBy ${track.author}\n\n${progress}`)]
    });
}
