import { defineHook } from "workflow";
import { getShowMetadata, type ShowMetadata } from "./steps/metadata.js";
import { sendDiscordMessage } from "./steps/discord.js";
import { detectCommercials, removeCommercials } from "./steps/comskip.js";
import { transcodeToAV1 } from "./steps/transcode.js";
import { moveToLibrary, deleteOriginalFiles } from "./steps/file-operations.js";
import { triggerJellyfinScan } from "./steps/jellyfin.js";

// Hook for receiving metadata corrections from Discord
export const metadataCorrectionHook = defineHook<ShowMetadata>();

export async function processTvRecording(
  filePath: string,
  filename: string,
  channel?: string
) {
  "use workflow";

  // Step 1: Get metadata first (needed for show-specific comskip config)
  let metadata = await getShowMetadata(filename);

  // Step 2: Handle metadata lookup failure with Discord HIL
  let finalMetadata = metadata;
  if (!finalMetadata) {
    // Create unique token for this workflow instance
    const token = `tv-${Date.now()}-${filename}`;

    // Send Discord message asking for help
    await sendDiscordMessage(
      `❌ Could not identify TV show from filename: **${filename}**\n\n` +
      `Please reply with the correct show information by posting to the metadata webhook with token: \`${token}\``
    );

    // Create listener and wait for Discord response
    const listener = metadataCorrectionHook.create({ token });
    finalMetadata = await listener; // Workflow pauses here until user responds

    await sendDiscordMessage(`✅ Received metadata for **${finalMetadata.title}** - continuing processing...`);
  }

  // Step 3: Run commercial detection with channel/show-specific config
  const edlPath = await detectCommercials(filePath, channel, finalMetadata.title);

  // Step 4: Remove commercials
  const cleanFilePath = await removeCommercials(filePath, edlPath);

  // Step 5: Transcode to AV1
  const transcodedPath = await transcodeToAV1(cleanFilePath);

  // Step 6: Move to library with proper naming
  const finalPath = await moveToLibrary(transcodedPath, finalMetadata);

  // Step 7: Trigger Jellyfin library scan
  await triggerJellyfinScan();

  // Step 8: Clean up original files
  await deleteOriginalFiles([filePath, cleanFilePath, edlPath, transcodedPath]);

  await sendDiscordMessage(
    `✅ **${finalMetadata.title}** S${finalMetadata.season.toString().padStart(2, '0')}E${finalMetadata.episode.toString().padStart(2, '0')} processed successfully!\n` +
    `📁 Saved to: \`${finalPath}\``
  );

  return { success: true, finalPath };
}
