# Professional Discord Music Bot

A high-quality, stable, and feature-rich Discord music bot built with Node.js 22+, discord.js v14, and discord-player.

## Features

- **Slash Commands**: Modern interaction using `/` commands.
- **Music Controls**: Play, skip, stop, pause, resume, loop, shuffle, and volume.
- **Queue System**: View and manage the current song queue.
- **Interactive Buttons**: Control playback directly from the now-playing message.
- **High Quality**: Uses FFmpeg and yt-dlp for the best audio experience.
- **Search & Play**: Search by song name or provide direct YouTube URLs/playlists.

## Requirements

- Node.js 22 or higher
- FFmpeg installed on your system
- A Discord Bot Token and Client ID

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd discord-music-bot
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Set up environment variables:
   Copy `.env.example` to `.env` and fill in your details.
   ```bash
   cp .env.example .env
   ```

4. Deploy slash commands:
   ```bash
   node deploy-commands.js
   ```

5. Start the bot:
   ```bash
   node index.js
   ```

## Commands

- `/play <song name or URL>`: Play a song or playlist.
- `/skip`: Skip the current song.
- `/stop`: Stop playback and clear the queue.
- `/pause`: Pause the current song.
- `/resume`: Resume playback.
- `/queue`: View the current queue.
- `/loop <mode>`: Set loop mode (Off, Track, Queue, Autoplay).
- `/shuffle`: Shuffle the queue.
- `/volume <amount>`: Set volume (0-100).
- `/nowplaying`: Show info about the current song.
- `/disconnect`: Disconnect from the voice channel.
- `/help`: List all commands.
- `/ping`: Check bot latency.

## License

ISC
