# Workflow Engine - TV Recording Processor

Automated TV recording processing using Vercel Workflow DevKit. Handles commercial removal, AV1 transcoding, metadata lookup, and Jellyfin library organization with human-in-the-loop Discord notifications.

## Features

- **Commercial Detection & Removal**: Uses Comskip to detect and remove commercials
- **Hardware AV1 Encoding**: Leverages VideoToolbox on M4 Mac for fast, high-quality transcoding
- **Metadata Lookup**: Automatic TV show identification via TMDB API
- **Human-in-the-Loop**: Discord notifications when metadata lookup fails, workflow pauses until user provides correction
- **Jellyfin Integration**: Automatic library scanning after processing
- **Durable Workflows**: Survives crashes, deployments, can pause for days/months

## Setup

### Install Dependencies

```bash
pnpm install
```

### Configure Environment

Copy `.env.example` to `.env` and fill in your configuration:

```bash
cp .env.example .env
```

Required variables:
- `TMDB_API_KEY` - Get from https://www.themoviedb.org/settings/api
- `DISCORD_WEBHOOK_URL` - Create in Discord Server Settings > Integrations
- `JELLYFIN_URL` - Your Jellyfin server URL
- `JELLYFIN_API_KEY` - From Jellyfin Dashboard > API Keys
- `JELLYFIN_LIBRARY_ID` - ID of your TV shows library
- `TV_LIBRARY_PATH` - Path to Jellyfin TV library directory
- `COMSKIP_CONFIG` - Path to comskip.ini configuration

### Run Development Server

```bash
pnpm dev
```

Server runs at `http://localhost:3000`

### Monitor Workflows

```bash
npx workflow inspect runs --web
```

## Usage

### Jellyfin Webhook

Configure Jellyfin to send webhooks when recordings complete:

**Endpoint**: `POST http://localhost:3000/api/jellyfin/webhook`

**Payload**:
```json
{
  "filePath": "/path/to/recording.ts",
  "filename": "ShowName.S01E02.ts",
  "channel": "HBO"  // Optional: for channel-specific comskip config
}
```

### Metadata Correction (Human-in-the-Loop)

When metadata lookup fails, you'll receive a Discord notification with a token. Submit corrections to:

**Endpoint**: `POST http://localhost:3000/api/metadata/correct`

**Payload**:
```json
{
  "token": "tv-1234567890-filename.ts",
  "title": "Show Name",
  "season": 1,
  "episode": 2,
  "tmdbId": 12345,
  "episodeTitle": "Episode Title"
}
```

## Workflow Process

1. **Metadata Lookup**: Identifies show from filename via TMDB
2. **HIL Check**: If metadata fails, Discord notification sent, workflow pauses
3. **Commercial Detection**: Runs Comskip with channel/show-specific config (if available)
4. **Commercial Removal**: FFmpeg cuts detected commercials using EDL
5. **AV1 Transcoding**: VideoToolbox hardware encoding to AV1/MKV
6. **Library Organization**: Moves to `ShowName/Season XX/ShowName - S01E01.mkv`
7. **Jellyfin Scan**: Triggers library refresh
8. **Cleanup**: Deletes original files after successful completion

## Comskip Configuration

The workflow supports **per-channel** and **per-show** Comskip configurations with automatic fallback:

### Configuration Priority
1. **Channel-specific** (e.g., `/etc/comskip/channels/HBO.ini`)
2. **Show-specific** (e.g., `/etc/comskip/shows/The_Sopranos.ini`)
3. **Default** (`/etc/comskip/default.ini`)

### Directory Structure
```
/etc/comskip/
├── default.ini                  # Fallback config
├── channels/
│   ├── HBO.ini                  # HBO shows (aggressive detection)
│   ├── NBC.ini                  # Network TV (standard detection)
│   └── PBS.ini                  # Public TV (minimal/no commercials)
└── shows/
    ├── Game_of_Thrones.ini      # Show-specific tuning
    └── The_Office.ini
```

### Example Use Cases
- **HBO**: Longer commercial breaks, different patterns than network TV
- **PBS**: Minimal commercial detection (pledge drives only)
- **Sports**: Tuned for sports broadcast patterns
- **Specific shows**: Fine-tuned for shows with unique characteristics

## Architecture

See `CLAUDE.md` for detailed architecture and `claude.md` for Workflow DevKit concepts.
