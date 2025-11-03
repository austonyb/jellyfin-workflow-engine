import { exec } from 'child_process';
import { promisify } from 'util';
import { join, dirname, basename } from 'path';

const execAsync = promisify(exec);

/**
 * Transcodes a video file to AV1 using VideoToolbox hardware acceleration on M4 Mac.
 * Returns the path to the transcoded MKV file.
 */
export async function transcodeToAV1(inputPath: string): Promise<string> {
  "use step";

  const dir = dirname(inputPath);
  const fileBase = basename(inputPath, extname(inputPath));
  const outputPath = join(dir, `${fileBase}.av1.mkv`);

  // VideoToolbox AV1 encoding
  // -c:v av1_videotoolbox: Use hardware AV1 encoder
  // -q:v 65: Quality (0-100, higher = better quality, 65 is good balance)
  // -c:a aac: Transcode audio to AAC for compatibility
  // -b:a 192k: Audio bitrate
  // -c:s copy: Copy subtitles if present
  const command = `ffmpeg -i "${inputPath}" \
    -c:v av1_videotoolbox -q:v 65 \
    -c:a aac -b:a 192k \
    -c:s copy \
    "${outputPath}"`;

  try {
    const { stdout, stderr } = await execAsync(command);
    console.log('FFmpeg output:', stdout, stderr);
  } catch (error: any) {
    throw new Error(`FFmpeg AV1 transcoding failed: ${error.message}`);
  }

  return outputPath;
}

function extname(filePath: string): string {
  const match = filePath.match(/\.[^.]+$/);
  return match ? match[0] : '';
}
