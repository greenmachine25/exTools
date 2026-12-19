import type { ContentMessage, OffscreenMessage } from '../shared/messages.js';

const DOWNLOAD_CLEANUP_FALLBACK_MS = 60_000;

/**
 * Sends a message to a specific frame in a tab, lazily injecting content.js if needed.
 */
export async function sendToFrameWithInject(
  tabId: number,
  frameId: number,
  message: ContentMessage,
  allowInject = true
): Promise<unknown> {
  try {
    return await chrome.tabs.sendMessage(tabId, message, { frameId });
  } catch {
    if (!allowInject) return null;
    try {
      await chrome.scripting.executeScript({
        target: { tabId, frameIds: [frameId] },
        files: ['content.js'],
      });
      return await chrome.tabs.sendMessage(tabId, message, { frameId });
    } catch {
      return null;
    }
  }
}

/**
 * Starts a Chrome download for an extension-owned offscreen blob URL and guarantees
 * the blob URL is revoked and the offscreen lease is released once complete, interrupted,
 * or after the safety fallback timeout.
 */
export async function downloadExtensionBlobWithCleanup(params: {
  blobUrl: string;
  filename: string;
  releaseLease: () => void;
}): Promise<number> {
  const { blobUrl, filename, releaseLease } = params;
  const downloadId = await chrome.downloads.download({
    url: blobUrl,
    filename,
    saveAs: false,
  });

  let cleaned = false;
  let fallbackTimer: ReturnType<typeof setTimeout> | null = null;

  const cleanup = () => {
    if (cleaned) return;
    cleaned = true;
    if (fallbackTimer !== null) {
      clearTimeout(fallbackTimer);
      fallbackTimer = null;
    }
    chrome.downloads.onChanged.removeListener(onChanged);
    void chrome.runtime
      .sendMessage({
        type: 'OFFSCREEN_REVOKE_URL',
        url: blobUrl,
      } satisfies OffscreenMessage)
      .catch(() => {})
      .finally(() => releaseLease());
  };

  const onChanged = (delta: chrome.downloads.DownloadDelta) => {
    if (
      delta.id === downloadId &&
      delta.state &&
      (delta.state.current === 'complete' || delta.state.current === 'interrupted')
    ) {
      cleanup();
    }
  };

  chrome.downloads.onChanged.addListener(onChanged);
  fallbackTimer = setTimeout(cleanup, DOWNLOAD_CLEANUP_FALLBACK_MS);
  return downloadId;
}
