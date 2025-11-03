import { exec } from 'child_process';
import { promisify } from 'util';
import { existsSync } from 'fs';
import { join, dirname, basename } from 'path';

const execAsync = promisify(exec);

/**
 * Selects the appropriate Comskip config based on channel or show name.
 * Falls back to default config if no specific config is found.
 */
function selectComskipConfig(channel?: string, showName?: string): string {
  const configDir = process.env.COMSKIP_CONFIG_DIR || '/etc/comskip';
  const defaultConfig = process.env.COMSKIP_CONFIG || join(configDir, 'default.ini');

  // Priority: channel-specific > show-specific > default

  // Check for channel-specific config (e.g., /etc/comskip/channels/HBO.ini)
  if (channel) {
    const channelConfig = join(configDir, 'channels', `${sanitizeFilename(channel)}.ini`);
    if (existsSync(channelConfig)) {
      return channelConfig;
    }
  }

  // Check for show-specific config (e.g., /etc/comskip/shows/Game_of_Thrones.ini)
  if (showName) {
    const showConfig = join(configDir, 'shows', `${sanitizeFilename(showName)}.ini`);
    if (existsSync(showConfig)) {
      return showConfig;
    }
  }

  return defaultConfig;
}

function sanitizeFilename(name: string): string {
  return name.replace(/[<>:"/\\|?*\s]/g, '_');
}

/**
 * Runs Comskip on a video file to detect commercials.
 * Optionally accepts channel and show name for config selection.
 * Returns the path to the generated EDL file.
 */
export async function detectCommercials(
  filePath: string,
  channel?: string,
  showName?: string
): Promise<string> {
  "use step";

  const comskipConfig = selectComskipConfig(channel, showName);
  const dir = dirname(filePath);
  const fileBase = basename(filePath, extname(filePath));
  const edlPath = join(dir, `${fileBase}.edl`);

  console.log(`Using Comskip config: ${comskipConfig}`);

  // Run comskip
  const command = `comskip --ini="${comskipConfig}" "${filePath}"`;

  try {
    await execAsync(command);
  } catch (error: any) {
    // Comskip sometimes returns non-zero even on success
    // Check if EDL file was generated
    if (!existsSync(edlPath)) {
      throw new Error(`Comskip failed: ${error.message}`);
    }
  }

  if (!existsSync(edlPath)) {
    throw new Error(`Comskip did not generate EDL file at ${edlPath}`);
  }

  return edlPath;
}

/**
 * Removes commercials from a video file using FFmpeg and an EDL file.
 * Returns the path to the cleaned video file.
 */
export async function removeCommercials(filePath: string, edlPath: string): Promise<string> {
  "use step";

  const dir = dirname(filePath);
  const ext = extname(filePath);
  const fileBase = basename(filePath, ext);
  const outputPath = join(dir, `${fileBase}.clean${ext}`);

  // Read EDL file to get commercial segments
  const { readFileSync } = await import('fs');
  const edlContent = readFileSync(edlPath, 'utf-8');
  const segments = parseEDL(edlContent);

  if (segments.length === 0) {
    // No commercials detected, just copy the file
    const { copyFileSync } = await import('fs');
    copyFileSync(filePath, outputPath);
    return outputPath;
  }

  // Build FFmpeg filter to cut out commercial segments
  const filterComplex = buildCutFilter(segments);

  const command = `ffmpeg -i "${filePath}" -filter_complex "${filterComplex}" -c:v copy -c:a copy "${outputPath}"`;

  try {
    await execAsync(command);
  } catch (error: any) {
    throw new Error(`FFmpeg commercial removal failed: ${error.message}`);
  }

  return outputPath;
}

function extname(filePath: string): string {
  const match = filePath.match(/\.[^.]+$/);
  return match ? match[0] : '';
}

function parseEDL(edlContent: string): Array<{ start: number; end: number }> {
  const lines = edlContent.trim().split('\n');
  const segments: Array<{ start: number; end: number }> = [];

  for (const line of lines) {
    const parts = line.trim().split(/\s+/);
    if (parts.length >= 3) {
      segments.push({
        start: parseFloat(parts[0]),
        end: parseFloat(parts[1])
      });
    }
  }

  return segments;
}

function buildCutFilter(segments: Array<{ start: number; end: number }>): string {
  // This is a simplified approach - in production you'd want to use select filter
  // For now, we'll use a basic concat approach
  // Note: This is a placeholder - proper implementation would use select/concat filters
  return `select='not(${segments.map(s => `between(t,${s.start},${s.end})`).join('+')})',setpts=N/FRAME_RATE/TB`;
}
