import { createActionRegistry } from '../actions/index.js';
import type { ActionExecutionContext } from '../actions/types.js';
import {
  DROP_VIDEO_PORT_NAME,
  type BackgroundMessage,
  type ContentMessage,
  type PopupStateResponse,
} from '../shared/messages.js';
import { MAX_QR_PAYLOAD_LENGTH } from '../shared/qr-engine.js';
import {
  isExtensionOwnSender,
  isOffscreenSender,
  isPopupSender,
} from '../shared/security.js';
import {
  addRecentColor,
  getRecentColors,
  getRecentJobs,
  getSettings,
  onSettingsChanged,
  resetSettings,
  saveSettings,
} from '../shared/storage.js';
import { cleanTrackingUrl } from '../shared/url-cleaner.js';
import { ImageShelfManager } from './image-shelf-manager.js';
import { GifJobManager } from './job-manager.js';
import { sendToFrameWithInject } from './tab-messaging.js';

const jobManager = new GifJobManager();
const imageShelfManager = new ImageShelfManager();
let settingsWriteQueue: Promise<void> = Promise.resolve();

async function sendToTopFrameWithInject(
  tabId: number,
  message: ContentMessage
): Promise<void> {
  await sendToFrameWithInject(tabId, 0, message, true);
}

async function handleCopyCleanLink(ctx: ActionExecutionContext): Promise<void> {
  const tabId = ctx.tab.id;
  if (tabId === undefined) return;
  const targetUrl = ctx.info.linkUrl || ctx.info.pageUrl || ctx.tab.url;
  if (!targetUrl) return;

  const result = cleanTrackingUrl(targetUrl);
  const label = result.changed
    ? `Copied clean link · removed ${result.removedCount} tracker${result.removedCount === 1 ? '' : 's'}`
    : 'Link already clean · copied';
  const detail = result.changed
    ? `Stripped ${result.removedParams.slice(0, 4).join(', ')}${result.removedParams.length > 4 ? '…' : ''}`
    : result.cleanUrl;

  await sendToTopFrameWithInject(tabId, {
    type: 'COPY_TEXT_TO_CLIPBOARD',
    text: result.cleanUrl,
    label,
    detail,
    category: 'link',
  });
}

async function handlePickColor(ctx: ActionExecutionContext): Promise<void> {
  const tabId = ctx.tab.id;
  if (tabId === undefined) return;
  await sendToTopFrameWithInject(tabId, {
    type: 'OPEN_EYE_DROPPER',
  });
}

async function openQrGeneratorForTab(
  tabId?: number,
  initialData?: string
): Promise<void> {
  const payload = (initialData || '').trim().slice(0, MAX_QR_PAYLOAD_LENGTH);
  const safePayload =
    payload && !/^(chrome|chrome-extension|edge|about):/i.test(payload)
      ? payload
      : '';

  if (tabId !== undefined) {
    try {
      await chrome.scripting.executeScript({
        target: { tabId, frameIds: [0] },
        files: ['qr-overlay.js'],
      });
      await chrome.tabs.sendMessage(
        tabId,
        {
          type: 'OPEN_QR_MODAL',
          initialData: safePayload || 'https://example.com',
        },
        { frameId: 0 }
      );
      return;
    } catch {
      // Restricted page (e.g., chrome:// or Chrome Web Store): fall back to standalone extension page
    }
  }

  const baseUrl = chrome.runtime.getURL('qr/qr.html');
  const targetUrl = safePayload
    ? `${baseUrl}?data=${encodeURIComponent(safePayload)}`
    : baseUrl;
  await chrome.tabs.create({ url: targetUrl });
}

async function handleOpenQrGenerator(ctx: ActionExecutionContext): Promise<void> {
  const initialData =
    ctx.info.selectionText?.trim() ||
    ctx.info.linkUrl ||
    ctx.info.pageUrl ||
    ctx.tab.url ||
    '';
  await openQrGeneratorForTab(ctx.tab.id, initialData);
}

const registry = createActionRegistry({
  videoToGif: {
    startInstantConversion: (ctx, mode) =>
      jobManager.startInstantConversion(ctx, mode),
    openCustomModal: (ctx) => jobManager.openCustomModal(ctx),
    grabVideoFrame: (ctx) => imageShelfManager.grabVideoFrameFromContextMenu(ctx),
  },
  imageShelf: {
    copyImageAsPng: (ctx) => imageShelfManager.copyImageAsPngFromContextMenu(ctx),
    saveImageAsFormat: (ctx, format) =>
      imageShelfManager.saveImageAsFormatFromContextMenu(ctx, format),
  },
  utilities: {
    copyCleanLink: handleCopyCleanLink,
    pickColor: handlePickColor,
    openQrGenerator: handleOpenQrGenerator,
  },
});

async function syncMenusFromStorage(): Promise<void> {
  const settings = await getSettings();
  await registry.rebuildContextMenus(settings);
}

chrome.runtime.onInstalled.addListener(() => {
  void syncMenusFromStorage();
});

chrome.runtime.onStartup.addListener(() => {
  void syncMenusFromStorage();
});

onSettingsChanged((nextSettings) => {
  void registry.rebuildContextMenus(nextSettings);
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  void (async () => {
    const settings = await getSettings();
    await registry.handleMenuClick(info, tab, settings);
  })();
});

// Keep the active PNG shelf visible as the user switches between tabs or navigates
chrome.tabs.onActivated.addListener(({ tabId }) => {
  void (async () => {
    try {
      const tab = await chrome.tabs.get(tabId);
      await imageShelfManager.syncShelfToTab(tabId, tab.url);
    } catch {
      // Tab may have closed
    }
  })();
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.active) {
    void imageShelfManager.syncShelfToTab(tabId, tab.url);
  }
});

chrome.tabs.onRemoved.addListener((tabId) => {
  imageShelfManager.handleTabRemoved(tabId);
  jobManager.handleTabRemoved(tabId);
});

chrome.runtime.onConnect.addListener((port) => {
  if (port.name !== DROP_VIDEO_PORT_NAME) return;
  if (!port.sender || !isExtensionOwnSender(port.sender, chrome.runtime.id)) {
    port.disconnect();
    return;
  }
  jobManager.handleDroppedVideoPort(port);
});

chrome.runtime.onMessage.addListener(
  (
    rawMessage: BackgroundMessage,
    sender: chrome.runtime.MessageSender,
    sendResponse: (response?: unknown) => void
  ) => {
    if (!rawMessage || typeof rawMessage !== 'object') return false;

    const runtimeId = chrome.runtime.id;
    if (!isExtensionOwnSender(sender, runtimeId)) {
      return false;
    }

    const popupPrefix = chrome.runtime.getURL('popup/');
    const offscreenUrl = chrome.runtime.getURL('offscreen/offscreen.html');

    switch (rawMessage.type) {
      case 'CONTEXT_TARGET_HINT': {
        if (sender.tab?.id === undefined) return false;
        void registry.setOverlayVideoMenuVisible(Boolean(rawMessage.hasOverlayVideo));
        return false;
      }

      case 'START_CUSTOM_GIF_JOB': {
        const tabId = sender.tab?.id;
        const frameId = sender.frameId ?? 0;
        if (tabId === undefined) {
          sendResponse({ ok: false, error: 'Invalid sender' });
          return false;
        }
        void jobManager
          .startCustomJob(tabId, frameId, rawMessage.modalToken, rawMessage.options)
          .then((ok) => sendResponse({ ok }));
        return true;
      }

      case 'CANCEL_JOB': {
        const tabId = sender.tab?.id;
        if (tabId === undefined) {
          sendResponse({ ok: false });
          return false;
        }
        const ok = jobManager.cancelJob(rawMessage.jobId, tabId);
        sendResponse({ ok });
        return false;
      }

      case 'IMAGE_COPIED_BY_URL': {
        const tabId = sender.tab?.id;
        if (tabId === undefined) return false;
        const pageUrl = sender.url ?? sender.tab?.url ?? '';
        void imageShelfManager.handleCopiedImageUrl(
          tabId,
          pageUrl,
          rawMessage.imageUrl,
          rawMessage.suggestedFilename
        );
        return false;
      }

      case 'IMAGE_COPIED_BASE64': {
        const tabId = sender.tab?.id;
        if (tabId === undefined) return false;
        void imageShelfManager.handleCopiedImageBase64(
          tabId,
          rawMessage.mimeType,
          rawMessage.base64Data,
          rawMessage.suggestedFilename,
          false
        );
        return false;
      }

      case 'QUICK_COPY_IMAGE': {
        const tabId = sender.tab?.id;
        if (tabId === undefined) {
          sendResponse({ ok: false, error: 'Invalid sender' });
          return false;
        }
        const pageUrl = sender.url ?? sender.tab?.url ?? '';
        void imageShelfManager
          .quickCopyImage(tabId, pageUrl, {
            imageUrl: rawMessage.imageUrl,
            mimeType: rawMessage.mimeType,
            base64Data: rawMessage.base64Data,
            suggestedFilename: rawMessage.suggestedFilename,
          })
          .then((result) => sendResponse(result));
        return true;
      }

      case 'QUICK_VIDEO_ACTION': {
        const tabId = sender.tab?.id;
        if (tabId === undefined) return false;
        const frameId = sender.frameId ?? 0;
        const pageUrl = sender.url ?? sender.tab?.url ?? '';
        const mode = rawMessage.mode === 'capped' ? 'capped' : 'standard';
        void getSettings().then((settings) => {
          if (!settings.enableCtrlRightClick) return;
          return jobManager.startInstantConversionFromTab(
            tabId,
            frameId,
            pageUrl,
            settings,
            mode
          );
        });
        return false;
      }

      case 'DROP_IMAGE_BASE64': {
        const tabId = sender.tab?.id;
        if (tabId === undefined) return false;
        void imageShelfManager.handleDroppedImage(
          tabId,
          rawMessage.mode,
          rawMessage.mimeType,
          rawMessage.base64Data,
          rawMessage.filename
        );
        return false;
      }

      case 'GET_CONTENT_BOOTSTRAP': {
        if (sender.tab?.id === undefined) {
          sendResponse({
            state: { items: [], activeToken: null },
            dropZoneEnabled: false,
            imageCompressCapMb: 10,
            ctrlRightClickEnabled: true,
            gifSizeCapMb: 50,
          });
          return false;
        }
        const isTopFrame = (sender.frameId ?? 0) === 0;
        void Promise.all([
          isTopFrame
            ? imageShelfManager.getActiveShelfState()
            : Promise.resolve({ items: [], activeToken: null }),
          getSettings(),
        ]).then(([state, settings]) =>
          sendResponse({
            state,
            dropZoneEnabled: isTopFrame && settings.enableVideoDropZone,
            imageCompressCapMb: settings.imageShelf.compressCapMb,
            ctrlRightClickEnabled: settings.enableCtrlRightClick,
            gifSizeCapMb: settings.gifDefaults.sizeCapMb,
          })
        );
        return true;
      }

      case 'DOWNLOAD_SHELF_PNG': {
        if (sender.tab?.id === undefined) {
          sendResponse({ ok: false });
          return false;
        }
        void imageShelfManager
          .downloadShelfPng(rawMessage.shelfToken)
          .then((ok) => sendResponse({ ok }));
        return true;
      }

      case 'SELECT_SHELF_ITEM': {
        if (sender.tab?.id !== undefined) {
          void imageShelfManager.selectShelfItem(rawMessage.shelfToken);
        }
        return false;
      }

      case 'DISMISS_IMAGE_SHELF': {
        if (sender.tab?.id !== undefined) {
          void imageShelfManager.dismissShelf(rawMessage.shelfToken);
        }
        return false;
      }

      case 'CLEAR_ALL_IMAGE_SHELF': {
        if (sender.tab?.id !== undefined) {
          void imageShelfManager.clearAllShelf();
        }
        return false;
      }

      case 'COLOR_PICKED': {
        const isAllowed =
          sender.tab?.id !== undefined || isPopupSender(sender, runtimeId, popupPrefix);
        if (!isAllowed) {
          sendResponse({ ok: false });
          return false;
        }
        void addRecentColor({
          hex: rawMessage.hex,
          rgb: rawMessage.rgb,
          createdAt: Date.now(),
        }).then((recentColors) => sendResponse({ ok: true, recentColors }));
        return true;
      }

      case 'OPEN_QR_GENERATOR': {
        if (!isPopupSender(sender, runtimeId, popupPrefix)) {
          sendResponse({ ok: false });
          return false;
        }
        void (async () => {
          const [activeTab] = await chrome.tabs.query({
            active: true,
            currentWindow: true,
          });
          await openQrGeneratorForTab(
            activeTab?.id,
            rawMessage.initialData || activeTab?.url || ''
          );
          sendResponse({ ok: true });
        })();
        return true;
      }

      case 'PASTE_CLIPBOARD_TO_PNG': {
        if (!isPopupSender(sender, runtimeId, popupPrefix)) {
          sendResponse({ ok: false, error: 'Invalid sender' });
          return false;
        }
        void imageShelfManager
          .pasteImageFromPopup({
            imageUrl: rawMessage.imageUrl,
            mimeType: rawMessage.mimeType,
            base64Data: rawMessage.base64Data,
            suggestedFilename: rawMessage.suggestedFilename,
          })
          .then((result) => sendResponse(result));
        return true;
      }

      case 'GET_POPUP_STATE': {
        if (!isPopupSender(sender, runtimeId, popupPrefix)) {
          return false;
        }
        void (async () => {
          const [settings, recentJobs, recentColors] = await Promise.all([
            getSettings(),
            getRecentJobs(),
            getRecentColors(),
          ]);
          const response: PopupStateResponse = {
            settings,
            actions: registry.getDescriptors(settings),
            recentJobs,
            recentColors,
          };
          sendResponse(response);
        })();
        return true;
      }

      case 'UPDATE_SETTINGS': {
        if (!isPopupSender(sender, runtimeId, popupPrefix)) {
          return false;
        }
        settingsWriteQueue = settingsWriteQueue
          .catch(() => {})
          .then(async () => {
            const updated = await saveSettings(rawMessage.patch);
            await registry.rebuildContextMenus(updated);
            sendResponse({
              settings: updated,
              actions: registry.getDescriptors(updated),
            });
          });
        return true;
      }

      case 'RESET_SETTINGS': {
        if (!isPopupSender(sender, runtimeId, popupPrefix)) {
          return false;
        }
        settingsWriteQueue = settingsWriteQueue
          .catch(() => {})
          .then(async () => {
            const fresh = await resetSettings();
            await registry.rebuildContextMenus(fresh);
            sendResponse({
              settings: fresh,
              actions: registry.getDescriptors(fresh),
            });
          });
        return true;
      }

      case 'OFFSCREEN_JOB_PROGRESS': {
        if (!isOffscreenSender(sender, runtimeId, offscreenUrl)) {
          return false;
        }
        jobManager.handleOffscreenProgress(rawMessage.update);
        return false;
      }

      case 'OFFSCREEN_JOB_COMPLETE': {
        if (!isOffscreenSender(sender, runtimeId, offscreenUrl)) {
          return false;
        }
        void jobManager.handleOffscreenComplete(rawMessage);
        return false;
      }

      case 'OFFSCREEN_JOB_ERROR': {
        if (!isOffscreenSender(sender, runtimeId, offscreenUrl)) {
          return false;
        }
        void jobManager.handleOffscreenError(rawMessage.jobId, rawMessage.error);
        return false;
      }

      case 'OFFSCREEN_IMAGE_RESULT': {
        if (!isOffscreenSender(sender, runtimeId, offscreenUrl)) {
          return false;
        }
        imageShelfManager.handleOffscreenImageResult(rawMessage);
        return false;
      }

      default:
        return false;
    }
  }
);
