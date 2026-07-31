import { SlashCommandBuilder } from 'discord.js';
import { useMainPlayer } from 'discord-player';
import { createMusicEmbed, createErrorEmbed } from '../utils/embeds.js';

export const data = new SlashCommandBuilder()
    .setName('play')
    .setDescription('Play a song from YouTube')
    .addStringOption(option =>
        option.setName('query')
            .setDescription('The song name or URL')
            .setRequired(true));

export async function execute(interaction) {
    const player = useMainPlayer();
    const query = interaction.options.getString('query');
    const channel = interaction.member.voice.channel;

    if (!channel) {
        return interaction.reply({
            embeds: [createErrorEmbed('You must be in a voice channel to play music!')],
            ephemeral: true
        });
    }

    await interaction.deferReply();

    try {
        const { track } = await player.play(channel, query, {
            nodeOptions: {
                metadata: interaction
            }
        });

        return interaction.followUp({
            embeds: [createMusicEmbed('Added to Queue', `**[${track.title}](${track.url})** has been added to the queue.`)]
        });
    } catch (e) {
        console.error(e);
        return interaction.followUp({
            embeds: [createErrorEmbed(`Something went wrong: ${e.message}`)]
        });
    }
}
