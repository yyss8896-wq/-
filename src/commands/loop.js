import { SlashCommandBuilder } from 'discord.js';
import { useQueue, QueueRepeatMode } from 'discord-player';
import { createMusicEmbed, createErrorEmbed } from '../utils/embeds.js';

export const data = new SlashCommandBuilder()
    .setName('loop')
    .setDescription('Set loop mode')
    .addIntegerOption(option =>
        option.setName('mode')
            .setDescription('Loop mode')
            .setRequired(true)
            .addChoices(
                { name: 'Off', value: QueueRepeatMode.OFF },
                { name: 'Track', value: QueueRepeatMode.TRACK },
                { name: 'Queue', value: QueueRepeatMode.QUEUE },
                { name: 'Autoplay', value: QueueRepeatMode.AUTOPLAY }
            ));

export async function execute(interaction) {
    const queue = useQueue(interaction.guild.id);
    if (!queue || !queue.isPlaying()) {
        return interaction.reply({ embeds: [createErrorEmbed('No music is currently playing!')], ephemeral: true });
    }

    const mode = interaction.options.getInteger('mode');
    queue.setRepeatMode(mode);

    const modeName = mode === QueueRepeatMode.OFF ? 'Off' : mode === QueueRepeatMode.TRACK ? 'Track' : mode === QueueRepeatMode.QUEUE ? 'Queue' : 'Autoplay';
    return interaction.reply({ embeds: [createMusicEmbed('Loop Mode', `Loop mode set to **${modeName}**.`)] });
}
