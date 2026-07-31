import { Client, GatewayIntentBits } from 'discord.js';
import { Player } from 'discord-player';
import { DefaultExtractors } from '@discord-player/extractor';
import { config } from './config.js';
import { loadCommands, loadEvents } from './src/utils/loader.js';
import { setupPlayerEvents } from './src/utils/playerEvents.js';

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildVoiceStates,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
    ],
});

// Create the player
const player = new Player(client, config.playerOptions);

// Load all extractors
await player.extractors.loadMulti(DefaultExtractors);

// Make player accessible globally via client
client.player = player;

// Setup player events
setupPlayerEvents(player);

// Load commands and events
await loadCommands(client);
await loadEvents(client);

// Error handling
process.on('unhandledRejection', (error) => {
    console.error('Unhandled promise rejection:', error);
});

client.login(config.token).catch((err) => {
    console.error('Failed to login to Discord:', err.message);
    if (!config.token) {
        console.warn('DISCORD_TOKEN is missing in .env file.');
    }
});
