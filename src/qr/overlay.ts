import type { ContentMessage } from '../shared/messages.js';
import { isBackgroundSender } from '../shared/security.js';
import { QrGeneratorUI } from './qr-ui.js';

const QR_HOST_ID = 'extools-qr-modal-host';
const INIT_FLAG = '__extoolsQrOverlayInitialized';

let activeHost: HTMLDivElement | null = null;
let activeUi: QrGeneratorUI | null = null;

function closeExistingModal(): void {
  if (activeUi) {
    activeUi.dispose();
    activeUi = null;
  }
  if (activeHost) {
    activeHost.remove();
    activeHost = null;
  }
  const stale = document.getElementById(QR_HOST_ID);
  if (stale) stale.remove();
}

function openQrModal(initialData: string): void {
  closeExistingModal();

  const host = document.createElement('div');
  host.id = QR_HOST_ID;
  host.style.cssText = 'all:initial;position:fixed;inset:0;z-index:2147483647;';
  const shadow = host.attachShadow({ mode: 'closed' });

  const ui = new QrGeneratorUI({
    container: shadow,
    initialData,
    standalone: false,
    onClose: () => {
      closeExistingModal();
    },
    onSendToDock: (pngBase64, filename) => {
      try {
        void chrome.runtime.sendMessage({
          type: 'IMAGE_COPIED_BASE64',
          mimeType: 'image/png',
          base64Data: pngBase64,
          suggestedFilename: filename,
        });
      } catch {
        // Ignore invalidated context
      }
    },
  });

  (document.documentElement || document.body).appendChild(host);
  activeHost = host;
  activeUi = ui;
}

const win = window as unknown as Record<string, unknown>;
if (!win[INIT_FLAG]) {
  win[INIT_FLAG] = true;

  window.addEventListener('pagehide', closeExistingModal);

  chrome.runtime.onMessage.addListener(
    (
      rawMessage: ContentMessage,
      sender: chrome.runtime.MessageSender,
      sendResponse: (response?: unknown) => void
    ) => {
      if (!rawMessage || typeof rawMessage !== 'object') return false;
      try {
        if (!isBackgroundSender(sender, chrome.runtime.id, chrome.runtime.getURL(''))) {
          return false;
        }
      } catch {
        return false;
      }

      if (rawMessage.type === 'OPEN_QR_MODAL') {
        openQrModal(rawMessage.initialData || window.location.href);
        sendResponse({ ok: true });
        return false;
      }
      return false;
    }
  );
}
