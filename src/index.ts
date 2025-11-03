import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { start } from "workflow/api";
import { processTvRecording, metadataCorrectionHook } from "../workflows/process-tv-recording.js";
import type { ShowMetadata } from "../workflows/steps/metadata.js";

const app = new Hono();

app.get("/", (c) => {
  return c.text("Workflow Engine - TV Recording Processor");
});

// Jellyfin webhook endpoint - triggers the workflow
app.post("/api/jellyfin/webhook", async (c) => {
  const body = await c.req.json();
  const filePath = body.filePath || body.path;
  const filename = body.filename || body.name;
  const channel = body.channel; // Optional: for channel-specific comskip config

  if (!filePath || !filename) {
    return c.json({ error: "Missing filePath or filename" }, 400);
  }

  // Start the workflow
  await start(processTvRecording, [filePath, filename, channel]);

  return c.json({ status: "processing started", filePath, filename, channel });
});

// Discord metadata correction webhook - resumes paused workflows
app.post("/api/metadata/correct", async (c) => {
  const body = await c.req.json();
  const { token, title, season, episode, tmdbId, episodeTitle } = body;

  if (!token || !title || season === undefined || episode === undefined || !tmdbId) {
    return c.json({
      error: "Missing required fields: token, title, season, episode, tmdbId"
    }, 400);
  }

  const metadata: ShowMetadata = {
    title,
    season: Number(season),
    episode: Number(episode),
    tmdbId: Number(tmdbId),
    episodeTitle,
  };

  // Resume the paused workflow
  await metadataCorrectionHook.resume(token, metadata);

  return c.json({ status: "workflow resumed", metadata });
});

export default app;
