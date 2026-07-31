import { SlashCommandBuilder } from 'discord.js';
import { createMusicEmbed } from '../utils/embeds.js';

export const data = new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Check the bot\'s latency');

export async function execute(interaction) {
    const latency = Math.round(interaction.client.ws.ping);
    return interaction.reply({
        embeds: [createMusicEmbed('Pong! 🏓', `Latency: **${latency}ms**`)]
    });
}
