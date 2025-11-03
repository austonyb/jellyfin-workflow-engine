# Comskip Configuration Examples

This directory contains example Comskip configurations for different channels and shows.

## Usage

Copy these files to your configured `COMSKIP_CONFIG_DIR` (default: `/etc/comskip/`):

```bash
# Create directory structure
sudo mkdir -p /etc/comskip/channels /etc/comskip/shows

# Copy default config
sudo cp default.ini /etc/comskip/default.ini

# Copy channel configs
sudo cp channels/*.ini /etc/comskip/channels/

# Copy show configs (if any)
sudo cp shows/*.ini /etc/comskip/shows/
```

## Configuration Priority

The workflow selects configs in this order:

1. **Channel-specific**: `/etc/comskip/channels/{ChannelName}.ini`
2. **Show-specific**: `/etc/comskip/shows/{ShowName}.ini`
3. **Default**: `/etc/comskip/default.ini`

## Included Configs

### default.ini
General-purpose config suitable for most US broadcast TV with standard commercial patterns.

### channels/HBO.ini
Optimized for HBO programming:
- Less aggressive detection (minimal commercials)
- Shorter commercial blocks (promos)
- Longer content segments
- Keeps content after last commercial

### channels/PBS.ini
Optimized for PBS programming:
- Very conservative detection
- Minimal commercials (sponsor messages, pledge drives)
- Long content segments
- Less sensitive to scene changes

## Tuning Tips

### If missing commercials (false negatives):
- Lower `logo_threshold` (more sensitive)
- Decrease `min_commercial_break`
- Decrease `min_commercial_size`
- Increase `detect_method` value (enable more methods)

### If cutting show content (false positives):
- Raise `logo_threshold` (less sensitive)
- Increase `min_commercial_break`
- Increase `min_show_segment_length`
- Decrease `detect_method` value (use fewer methods)

### Regional Differences

**US Broadcast TV**:
- Commercial breaks: 2-4 minutes
- Frequency: Every 10-15 minutes
- Use default.ini as starting point

**Cable Channels**:
- Varies widely by channel
- Premium (HBO, Showtime): Minimal commercials
- Basic cable: Similar to broadcast

**UK/European TV**:
- Longer commercial blocks
- Less frequent breaks
- Adjust `max_commercial_break` to 600+ seconds

## Creating Custom Configs

1. Start with `default.ini`
2. Record a sample episode of the show/channel
3. Run comskip manually: `comskip --ini=default.ini recording.ts`
4. Check the generated EDL file and video
5. Adjust parameters based on results
6. Iterate until accurate

## Key Parameters

| Parameter | Effect |
|-----------|--------|
| `detect_method` | Which detection methods to use (bitmask) |
| `logo_threshold` | Logo detection sensitivity (0-1, higher = less sensitive) |
| `min_commercial_break` | Minimum length to consider a commercial block |
| `max_commercial_break` | Maximum length for commercial blocks |
| `min_show_segment_length` | Minimum content segment length |
| `min_black_frames` | Black frames needed for scene detection |

## Testing

Test configs before deploying:

```bash
# Run comskip with specific config
comskip --ini=/etc/comskip/channels/HBO.ini /path/to/test-recording.ts

# Check generated EDL file
cat /path/to/test-recording.edl

# Play video with EDL in VLC/MPlayer to verify cuts
```
