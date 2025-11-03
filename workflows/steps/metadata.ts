export interface ShowMetadata {
  title: string;
  season: number;
  episode: number;
  tmdbId: number;
  episodeTitle?: string;
}

/**
 * Parses filename to extract show name, season, and episode.
 * Supports formats like:
 * - ShowName.S01E02.mkv
 * - Show Name - S01E02.mp4
 * - Show.Name.1x02.mkv
 */
function parseFilename(filename: string): { showName: string; season: number; episode: number } | null {
  "use step";

  // Remove file extension
  const nameWithoutExt = filename.replace(/\.(mkv|mp4|avi|ts)$/i, '');

  // Try S01E02 format
  const seasonEpisodeMatch = nameWithoutExt.match(/[Ss](\d{1,2})[Ee](\d{1,2})/);
  if (seasonEpisodeMatch) {
    const showName = nameWithoutExt.substring(0, seasonEpisodeMatch.index).replace(/[._-]/g, ' ').trim();
    return {
      showName,
      season: parseInt(seasonEpisodeMatch[1], 10),
      episode: parseInt(seasonEpisodeMatch[2], 10)
    };
  }

  // Try 1x02 format
  const altMatch = nameWithoutExt.match(/(\d{1,2})x(\d{1,2})/);
  if (altMatch) {
    const showName = nameWithoutExt.substring(0, altMatch.index).replace(/[._-]/g, ' ').trim();
    return {
      showName,
      season: parseInt(altMatch[1], 10),
      episode: parseInt(altMatch[2], 10)
    };
  }

  return null;
}

/**
 * Searches TMDB for a TV show by name and returns its ID
 */
async function searchTMDB(showName: string): Promise<{ id: number; name: string } | null> {
  "use step";

  const apiKey = process.env.TMDB_API_KEY;
  if (!apiKey) {
    throw new Error('TMDB_API_KEY not configured');
  }

  const url = `https://api.themoviedb.org/3/search/tv?api_key=${apiKey}&query=${encodeURIComponent(showName)}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`TMDB API error: ${response.statusText}`);
  }

  const data = await response.json();

  if (data.results && data.results.length > 0) {
    return {
      id: data.results[0].id,
      name: data.results[0].name
    };
  }

  return null;
}

/**
 * Gets episode details from TMDB
 */
async function getEpisodeDetails(tmdbId: number, season: number, episode: number): Promise<string | undefined> {
  "use step";

  const apiKey = process.env.TMDB_API_KEY;
  if (!apiKey) {
    throw new Error('TMDB_API_KEY not configured');
  }

  const url = `https://api.themoviedb.org/3/tv/${tmdbId}/season/${season}/episode/${episode}?api_key=${apiKey}`;
  const response = await fetch(url);

  if (!response.ok) {
    return undefined;
  }

  const data = await response.json();
  return data.name;
}

/**
 * Main metadata lookup step.
 * Returns metadata if found, null if unable to identify the show.
 */
export async function getShowMetadata(filename: string): Promise<ShowMetadata | null> {
  "use step";

  const parsed = parseFilename(filename);
  if (!parsed) {
    return null;
  }

  const show = await searchTMDB(parsed.showName);
  if (!show) {
    return null;
  }

  const episodeTitle = await getEpisodeDetails(show.id, parsed.season, parsed.episode);

  return {
    title: show.name,
    season: parsed.season,
    episode: parsed.episode,
    tmdbId: show.id,
    episodeTitle
  };
}
