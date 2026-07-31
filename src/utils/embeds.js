import { EmbedBuilder } from 'discord.js';
import { config } from '../../config.js';

export function createMusicEmbed(title, description, fields = []) {
    return new EmbedBuilder()
        .setColor(config.embedColor)
        .setTitle(title)
        .setDescription(description)
        .addFields(fields)
        .setTimestamp()
        .setFooter({ text: 'Discord Music Bot' });
}

export function createErrorEmbed(message) {
    return new EmbedBuilder()
        .setColor('#ff0000')
        .setTitle('❌ Error')
        .setDescription(message)
        .setTimestamp();
}
