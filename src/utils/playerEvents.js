import { createMusicEmbed } from './embeds.js';
import { ActionRowBuilder, ButtonBuilder, ButtonStyle } from 'discord.js';

export function setupPlayerEvents(player) {
    player.events.on('playerStart', (queue, track) => {
        const embed = createMusicEmbed(
            'Now Playing',
            `**[${track.title}](${track.url})**\nBy ${track.author}`
        );

        const row = new ActionRowBuilder()
            .addComponents(
                new ButtonBuilder()
                    .setCustomId('pause_resume')
                    .setLabel('Pause/Resume')
                    .setStyle(ButtonStyle.Primary),
                new ButtonBuilder()
                    .setCustomId('skip')
                    .setLabel('Skip')
                    .setStyle(ButtonStyle.Secondary),
                new ButtonBuilder()
                    .setCustomId('stop')
                    .setLabel('Stop')
                    .setStyle(ButtonStyle.Danger)
            );

        queue.metadata.channel.send({
            embeds: [embed],
            components: [row]
        });
    });

    player.events.on('addTrack', (queue, track) => {
        queue.metadata.channel.send({
            embeds: [createMusicEmbed('Added to Queue', `**[${track.title}](${track.url})**`)]
        });
    });

    player.events.on('error', (queue, error) => {
        console.error(`[Error] ${error.message}`);
    });

    player.events.on('playerError', (queue, error) => {
        console.error(`[Player Error] ${error.message}`);
    });
}
