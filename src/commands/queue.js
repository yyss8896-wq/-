import { SlashCommandBuilder } from 'discord.js';
import { useQueue } from 'discord-player';
import { createMusicEmbed, createErrorEmbed } from '../utils/embeds.js';

export const data = new SlashCommandBuilder()
    .setName('queue')
    .setDescription('Show the current music queue');

export async function execute(interaction) {
    const queue = useQueue(interaction.guild.id);
    if (!queue || !queue.isPlaying()) {
        return interaction.reply({ embeds: [createErrorEmbed('No music is currently playing!')], ephemeral: true });
    }

    const tracks = queue.tracks.toArray();
    const currentTrack = queue.currentTrack;

    let queueString = `**Now Playing:** [${currentTrack.title}](${currentTrack.url})\n\n`;

    if (tracks.length > 0) {
        queueString += `**Up Next:**\n` + tracks.slice(0, 10).map((track, i) => {
            return `${i + 1}. [${track.title}](${track.url}) - ${track.author}`;
        }).join('\n');

        if (tracks.length > 10) {
            queueString += `\n...and ${tracks.length - 10} more songs.`;
        }
    } else {
        queueString += 'No more songs in queue.';
    }

    return interaction.reply({
        embeds: [createMusicEmbed('Queue', queueString)]
    });
}
