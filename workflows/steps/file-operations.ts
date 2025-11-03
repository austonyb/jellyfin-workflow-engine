import { mkdir, rename, unlink } from 'fs/promises';
import { join, dirname } from 'path';
import { existsSync } from 'fs';
import type { ShowMetadata } from './metadata.js';

/**
 * Moves a transcoded file to the Jellyfin library with proper naming convention.
 * Creates directory structure: ShowName/Season XX/ShowName - S01E01.mkv
 * Returns the final file path.
 */
export async function moveToLibrary(filePath: string, metadata: ShowMetadata): Promise<string> {
  "use step";

  const libraryPath = process.env.TV_LIBRARY_PATH;
  if (!libraryPath) {
    throw new Error('TV_LIBRARY_PATH not configured');
  }

  // Create directory structure: ShowName/Season 01/
  const showDir = join(libraryPath, sanitizeFilename(metadata.title));
  const seasonDir = join(showDir, `Season ${metadata.season.toString().padStart(2, '0')}`);

  // Create directories if they don't exist
  await mkdir(seasonDir, { recursive: true });

  // Build filename: ShowName - S01E01.mkv
  const seasonStr = metadata.season.toString().padStart(2, '0');
  const episodeStr = metadata.episode.toString().padStart(2, '0');
  const filename = `${sanitizeFilename(metadata.title)} - S${seasonStr}E${episodeStr}.mkv`;
  const finalPath = join(seasonDir, filename);

  // Move the file
  await rename(filePath, finalPath);

  return finalPath;
}

/**
 * Deletes a list of files.
 * Used to clean up original recordings and intermediate files.
 */
export async function deleteOriginalFiles(paths: string[]): Promise<void> {
  "use step";

  for (const path of paths) {
    try {
      if (existsSync(path)) {
        await unlink(path);
      }
    } catch (error: any) {
      console.error(`Failed to delete ${path}:`, error.message);
      // Continue deleting other files even if one fails
    }
  }
}

/**
 * Sanitizes a filename by removing invalid characters
 */
function sanitizeFilename(name: string): string {
  return name.replace(/[<>:"/\\|?*]/g, '').replace(/\s+/g, ' ').trim();
}
