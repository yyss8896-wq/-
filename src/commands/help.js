import { SlashCommandBuilder } from 'discord.js';
import { createMusicEmbed } from '../utils/embeds.js';

export const data = new SlashCommandBuilder()
    .setName('help')
    .setDescription('Show all available commands');

export async function execute(interaction) {
    const commands = interaction.client.commands;
    const helpString = commands.map(cmd => `**/${cmd.data.name}**: ${cmd.data.description}`).join('\n');

    return interaction.reply({
        embeds: [createMusicEmbed('Help - Commands', helpString)]
    });
}
