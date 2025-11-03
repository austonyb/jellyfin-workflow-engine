/**
 * Triggers a Jellyfin library scan to pick up new files.
 */
export async function triggerJellyfinScan(): Promise<void> {
  "use step";

  const jellyfinUrl = process.env.JELLYFIN_URL;
  const apiKey = process.env.JELLYFIN_API_KEY;
  const libraryId = process.env.JELLYFIN_LIBRARY_ID;

  if (!jellyfinUrl || !apiKey) {
    throw new Error('JELLYFIN_URL and JELLYFIN_API_KEY must be configured');
  }

  // Trigger library refresh
  // If libraryId is provided, scan that specific library, otherwise scan all
  const endpoint = libraryId
    ? `/Library/Refresh?id=${libraryId}`
    : '/Library/Refresh';

  const url = `${jellyfinUrl}${endpoint}`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'X-Emby-Token': apiKey,
    },
  });

  if (!response.ok) {
    throw new Error(`Jellyfin library scan failed: ${response.statusText}`);
  }
}
