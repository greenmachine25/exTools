import { blobToBase64, hexToRgbString } from '../shared/binary.js';
import type { BackgroundMessage, PopupStateResponse } from '../shared/messages.js';
import { formatBytes } from '../shared/storage.js';
import type {
  ActionDescriptor,
  ExtensionSettings,
  RecentColorRecord,
  RecentJobRecord,
} from '../shared/types.js';

const actionsListEl = document.getElementById('actionsList') as HTMLDivElement;
const recentListEl = document.getElementById('recentList') as HTMLDivElement;
const colorSwatchesEl = document.getElementById('colorSwatches') as HTMLDivElement;
const pastePngBtn = document.getElementById('pastePngBtn') as HTMLButtonElement;
const pasteFallbackHintEl = document.getElementById('pasteFallbackHint') as HTMLDivElement;
const openQrBtn = document.getElementById('openQrBtn') as HTMLButtonElement;
const pickColorBtn = document.getElementById('pickColorBtn') as HTMLButtonElement;
const saveStatusEl = document.getElementById('saveStatus') as HTMLSpanElement;
const resetBtn = document.getElementById('resetBtn') as HTMLButtonElement;

const imageShelfEnabledEl = document.getElementById('imageShelfEnabled') as HTMLInputElement;
const imageCompressCapMbEl = document.getElementById('imageCompressCapMb') as HTMLInputElement;
const sizeCapMbEl = document.getElementById('sizeCapMb') as HTMLInputElement;
const defaultFpsEl = document.getElementById('defaultFps') as HTMLSelectElement;
const defaultMaxWidthEl = document.getElementById('defaultMaxWidth') as HTMLSelectElement;
const defaultMaxColorsEl = document.getElementById('defaultMaxColors') as HTMLSelectElement;
const defaultMaxDurationEl = document.getElementById('defaultMaxDuration') as HTMLSelectElement;
const defaultDitherEl = document.getElementById('defaultDither') as HTMLInputElement;
const detectOverlayVideosEl = document.getElementById('detectOverlayVideos') as HTMLInputElement;
const enableVideoDropZoneEl = document.getElementById('enableVideoDropZone') as HTMLInputElement;
const enableCtrlRightClickEl = document.getElementById('enableCtrlRightClick') as HTMLInputElement;

let currentSettings: ExtensionSettings | null = null;
let statusTimer: number | null = null;
let popupCloseTimer: number | null = null;
let resetting = false;
let pasteInFlight = false;

interface PasteToPngResponse {
  ok: boolean;
  shownOnTab?: boolean;
  filename?: string;
  width?: number;
  height?: number;
  bytes?: number;
  error?: string;
}

interface EyeDropperCtor {
  new (): { open(): Promise<{ sRGBHex: string }> };
}

function flashStatus(text: string): void {
  saveStatusEl.textContent = text;
  if (statusTimer !== null) window.clearTimeout(statusTimer);
  statusTimer = window.setTimeout(() => {
    statusTimer = null;
    saveStatusEl.textContent = 'Ready';
  }, 1800);
}

async function sendBg<T>(msg: BackgroundMessage): Promise<T> {
  return (await chrome.runtime.sendMessage(msg)) as T;
}

function renderColorSwatches(colors: RecentColorRecord[]): void {
  colorSwatchesEl.textContent = '';
  if (colors.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-note';
    empty.textContent = 'Sample any pixel on screen to copy its hex code.';
    colorSwatchesEl.appendChild(empty);
    return;
  }

  for (const item of colors) {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'swatch-chip';
    chip.title = `${item.hex}${item.rgb ? ` · ${item.rgb}` : ''} (click to copy)`;

    const dot = document.createElement('span');
    dot.className = 'swatch-dot';
    dot.style.background = item.hex;

    const text = document.createElement('span');
    text.textContent = item.hex;

    chip.appendChild(dot);
    chip.appendChild(text);
    chip.addEventListener('click', () => {
      void navigator.clipboard
        ?.writeText(item.hex)
        .then(() => flashStatus(`Copied ${item.hex}`))
        .catch(() => flashStatus('Clipboard unavailable'));
    });
    colorSwatchesEl.appendChild(chip);
  }
}

function renderActions(actions: ActionDescriptor[], settings: ExtensionSettings): void {
  actionsListEl.textContent = '';

  if (actions.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-note';
    empty.textContent = 'No actions registered.';
    actionsListEl.appendChild(empty);
    return;
  }

  for (const action of actions) {
    const row = document.createElement('label');
    row.className = 'action-item';

    const info = document.createElement('div');
    const title = document.createElement('div');
    title.className = 'action-title';
    title.textContent = action.title;

    const desc = document.createElement('div');
    desc.className = 'action-desc';
    desc.textContent = action.description;

    info.appendChild(title);
    info.appendChild(desc);

    const toggle = document.createElement('input');
    toggle.type = 'checkbox';
    toggle.checked = settings.enabledActions[action.id] ?? action.defaultEnabled;
    toggle.addEventListener('change', () => {
      void updateSettings({
        enabledActions: {
          ...(currentSettings?.enabledActions ?? {}),
          [action.id]: toggle.checked,
        },
      });
    });

    row.appendChild(info);
    row.appendChild(toggle);
    actionsListEl.appendChild(row);
  }
}

function renderSettingsControls(settings: ExtensionSettings): void {
  imageShelfEnabledEl.checked = settings.imageShelf.enabled;
  imageCompressCapMbEl.value = String(settings.imageShelf.compressCapMb);
  sizeCapMbEl.value = String(settings.gifDefaults.sizeCapMb);
  defaultFpsEl.value = String(settings.gifDefaults.fps);
  defaultMaxWidthEl.value = String(settings.gifDefaults.maxWidth);
  defaultMaxColorsEl.value = String(settings.gifDefaults.maxColors);
  defaultMaxDurationEl.value = String(settings.gifDefaults.maxDurationSec);
  defaultDitherEl.checked = settings.gifDefaults.dither;
  detectOverlayVideosEl.checked = settings.detectOverlayVideos;
  enableVideoDropZoneEl.checked = settings.enableVideoDropZone;
  enableCtrlRightClickEl.checked = settings.enableCtrlRightClick;
}

function renderRecentJobs(jobs: RecentJobRecord[]): void {
  recentListEl.textContent = '';
  if (jobs.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-note';
    empty.textContent = 'Right-click any video on a webpage to convert it to a gif.';
    recentListEl.appendChild(empty);
    return;
  }

  for (const job of jobs) {
    const row = document.createElement('div');
    row.className = 'recent-item';

    const left = document.createElement('div');
    left.style.minWidth = '0';

    const name = document.createElement('div');
    name.className = 'recent-name';
    name.textContent = job.filename;
    name.title = job.filename;

    const meta = document.createElement('div');
    meta.className = 'recent-meta';
    const capText = job.cappedToMb ? ` · <${job.cappedToMb}mb` : '';
    meta.textContent = `${job.width}×${job.height} · ${job.fps} fps · ${job.frames}f${capText}`;

    left.appendChild(name);
    left.appendChild(meta);

    const size = document.createElement('div');
    size.className = 'recent-size';
    size.textContent = formatBytes(job.bytes);

    row.appendChild(left);
    row.appendChild(size);
    recentListEl.appendChild(row);
  }
}

async function updateSettings(patch: Partial<ExtensionSettings>): Promise<void> {
  const res = await sendBg<{
    settings: ExtensionSettings;
    actions: ActionDescriptor[];
  }>({
    type: 'UPDATE_SETTINGS',
    patch,
  });
  currentSettings = res.settings;
  renderActions(res.actions, res.settings);
  renderSettingsControls(res.settings);
  flashStatus('Saved');
}

function extractImageSrcFromHtml(html: string): string | null {
  if (!html || typeof DOMParser === 'undefined') return null;
  try {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const img = doc.querySelector('img[src]');
    const src = img?.getAttribute('src')?.trim() || '';
    if (src.startsWith('data:image/') || /^https?:\/\//i.test(src)) {
      return src;
    }
  } catch {
    // Ignore malformed HTML
  }
  return null;
}

function extractImageUrlFromText(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed || /\s/.test(trimmed)) return null;
  if (trimmed.startsWith('data:image/') || /^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  return null;
}

async function submitPastedImage(payload: {
  imageUrl?: string;
  mimeType?: string;
  base64Data?: string;
  suggestedFilename?: string;
}): Promise<void> {
  if (pasteInFlight) return;
  pasteInFlight = true;
  pastePngBtn.disabled = true;
  flashStatus('Converting to png...');
  try {
    const res = await sendBg<PasteToPngResponse>({
      type: 'PASTE_CLIPBOARD_TO_PNG',
      ...payload,
    });
    if (!res?.ok) {
      flashStatus(res?.error || 'Could not convert clipboard image');
      return;
    }
    pasteFallbackHintEl.hidden = true;
    if (res.shownOnTab) {
      flashStatus('Ready in png dock');
      if (popupCloseTimer !== null) window.clearTimeout(popupCloseTimer);
      popupCloseTimer = window.setTimeout(() => {
        popupCloseTimer = null;
        window.close();
      }, 280);
    } else {
      flashStatus('Saved to dock · open a webpage tab');
    }
  } catch {
    flashStatus('Could not convert clipboard image');
  } finally {
    pasteInFlight = false;
    pastePngBtn.disabled = false;
  }
}

async function handlePasteButtonClick(): Promise<void> {
  if (pasteInFlight) return;

  // Request optional clipboardRead only on this explicit click (never in the background)
  if (typeof chrome !== 'undefined' && chrome.permissions) {
    try {
      const hasPerm = await chrome.permissions.contains({
        permissions: ['clipboardRead'],
      });
      if (!hasPerm) {
        const granted = await chrome.permissions.request({
          permissions: ['clipboardRead'],
        });
        if (!granted) {
          pasteFallbackHintEl.hidden = false;
          flashStatus('Press Ctrl+V (or Cmd+V) to paste');
          return;
        }
      }
    } catch {
      // Fall through and try navigator.clipboard.read() or Ctrl+V fallback
    }
  }

  if (!navigator.clipboard || typeof navigator.clipboard.read !== 'function') {
    pasteFallbackHintEl.hidden = false;
    flashStatus('Press Ctrl+V (or Cmd+V) to paste');
    return;
  }

  try {
    const items = await navigator.clipboard.read();
    let fallbackImageUrl: string | null = null;

    for (const item of items) {
      // Prefer direct raster image types first, then SVG
      const imageTypes = item.types.filter((t) => t.startsWith('image/'));
      const preferredType =
        imageTypes.find((t) => t !== 'image/svg+xml') ?? imageTypes[0];

      if (preferredType) {
        const blob = await item.getType(preferredType);
        if (blob.size > 0) {
          const base64Data = await blobToBase64(blob);
          await submitPastedImage({
            mimeType: blob.type || preferredType,
            base64Data,
          });
          return;
        }
      }

      if (!fallbackImageUrl && item.types.includes('text/html')) {
        const htmlBlob = await item.getType('text/html');
        fallbackImageUrl = extractImageSrcFromHtml(await htmlBlob.text());
      }
      if (!fallbackImageUrl && item.types.includes('text/plain')) {
        const textBlob = await item.getType('text/plain');
        fallbackImageUrl = extractImageUrlFromText(await textBlob.text());
      }
    }

    if (fallbackImageUrl) {
      await submitPastedImage({ imageUrl: fallbackImageUrl });
      return;
    }

    flashStatus('No image found in clipboard');
  } catch (err) {
    if (err instanceof DOMException && err.name === 'NotAllowedError') {
      pasteFallbackHintEl.hidden = false;
      flashStatus('Press Ctrl+V (or Cmd+V) to paste');
      return;
    }
    flashStatus('No image found in clipboard');
  }
}

function handleDocumentPaste(event: ClipboardEvent): void {
  const active = document.activeElement;
  const typingInField =
    active instanceof HTMLInputElement ||
    active instanceof HTMLTextAreaElement ||
    active instanceof HTMLSelectElement;
  if (typingInField && pasteFallbackHintEl.hidden) {
    return;
  }

  const dt = event.clipboardData;
  if (!dt) return;

  const items = dt.items;
  if (items) {
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      if (item.type.startsWith('image/')) {
        const file = item.getAsFile();
        if (file && file.size > 0) {
          event.preventDefault();
          void blobToBase64(file)
            .then((base64Data) =>
              submitPastedImage({
                mimeType: file.type || item.type || 'image/png',
                base64Data,
                suggestedFilename: file.name || undefined,
              })
            )
            .catch(() => flashStatus('Could not read pasted image'));
          return;
        }
      }
    }
  }

  const html = dt.getData('text/html');
  const fromHtml = html ? extractImageSrcFromHtml(html) : null;
  if (fromHtml) {
    event.preventDefault();
    void submitPastedImage({ imageUrl: fromHtml });
    return;
  }

  const text = dt.getData('text/plain');
  const fromText = text ? extractImageUrlFromText(text) : null;
  if (fromText) {
    event.preventDefault();
    void submitPastedImage({ imageUrl: fromText });
    return;
  }

  if (!pasteFallbackHintEl.hidden) {
    flashStatus('No image found in clipboard');
  }
}

function bindEvents(): void {
  pastePngBtn.addEventListener('click', () => {
    void handlePasteButtonClick();
  });

  document.addEventListener('paste', handleDocumentPaste);

  openQrBtn.addEventListener('click', () => {
    void sendBg({ type: 'OPEN_QR_GENERATOR' })
      .then(() => {
        window.close();
      })
      .catch(() => {
        flashStatus('Could not open QR generator');
      });
  });

  pickColorBtn.addEventListener('click', () => {
    const Ctor = (window as unknown as { EyeDropper?: EyeDropperCtor }).EyeDropper;
    if (typeof Ctor !== 'function') {
      flashStatus('Color picker unsupported');
      return;
    }
    void (async () => {
      try {
        const res = await new Ctor().open();
        const hex = res.sRGBHex.trim().toLowerCase();
        const rgb = hexToRgbString(hex);
        await navigator.clipboard?.writeText(hex).catch(() => {});
        const saved = await sendBg<{ ok: boolean; recentColors?: RecentColorRecord[] }>({
          type: 'COLOR_PICKED',
          hex,
          rgb,
        });
        if (saved?.recentColors) {
          renderColorSwatches(saved.recentColors);
        }
        flashStatus(`Copied ${hex}`);
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        flashStatus('Picker cancelled');
      }
    })();
  });

  const syncAllSettings = () => {
    if (!currentSettings || resetting) return;
    const cap = Math.max(1, Math.min(500, Math.round(Number(sizeCapMbEl.value) || 50)));
    const imgCap = Math.max(
      1,
      Math.min(50, Math.round(Number(imageCompressCapMbEl.value) || 10))
    );
    void updateSettings({
      gifDefaults: {
        ...currentSettings.gifDefaults,
        sizeCapMb: cap,
        fps: Number(defaultFpsEl.value) || 15,
        maxWidth: Number(defaultMaxWidthEl.value),
        maxColors: Number(defaultMaxColorsEl.value) || 256,
        maxDurationSec: Number(defaultMaxDurationEl.value),
        dither: defaultDitherEl.checked,
      },
      imageShelf: {
        enabled: imageShelfEnabledEl.checked,
        compressCapMb: imgCap,
      },
      detectOverlayVideos: detectOverlayVideosEl.checked,
      enableVideoDropZone: enableVideoDropZoneEl.checked,
      enableCtrlRightClick: enableCtrlRightClickEl.checked,
    });
  };

  imageShelfEnabledEl.addEventListener('change', syncAllSettings);
  imageCompressCapMbEl.addEventListener('change', syncAllSettings);
  sizeCapMbEl.addEventListener('change', syncAllSettings);
  defaultFpsEl.addEventListener('change', syncAllSettings);
  defaultMaxWidthEl.addEventListener('change', syncAllSettings);
  defaultMaxColorsEl.addEventListener('change', syncAllSettings);
  defaultMaxDurationEl.addEventListener('change', syncAllSettings);
  defaultDitherEl.addEventListener('change', syncAllSettings);
  detectOverlayVideosEl.addEventListener('change', syncAllSettings);
  enableVideoDropZoneEl.addEventListener('change', syncAllSettings);
  enableCtrlRightClickEl.addEventListener('change', syncAllSettings);

  let resetClicked = false;
  resetBtn.addEventListener('mousedown', () => {
    resetting = true;
    resetClicked = false;
  });
  const releaseResetLock = () => {
    if (!resetClicked) {
      resetting = false;
    }
  };
  resetBtn.addEventListener('mouseleave', releaseResetLock);
  resetBtn.addEventListener('blur', releaseResetLock);

  resetBtn.addEventListener('click', () => {
    resetClicked = true;
    resetting = true;
    void (async () => {
      try {
        const res = await sendBg<{
          settings: ExtensionSettings;
          actions: ActionDescriptor[];
        }>({ type: 'RESET_SETTINGS' });
        currentSettings = res.settings;
        renderActions(res.actions, res.settings);
        renderSettingsControls(res.settings);
        flashStatus('Reset to defaults');
      } finally {
        resetting = false;
        resetClicked = false;
      }
    })();
  });

  window.addEventListener(
    'pagehide',
    () => {
      document.removeEventListener('paste', handleDocumentPaste);
      if (statusTimer !== null) {
        window.clearTimeout(statusTimer);
        statusTimer = null;
      }
      if (popupCloseTimer !== null) {
        window.clearTimeout(popupCloseTimer);
        popupCloseTimer = null;
      }
    },
    { once: true }
  );
}

async function init(): Promise<void> {
  bindEvents();
  const state = await sendBg<PopupStateResponse>({ type: 'GET_POPUP_STATE' });
  currentSettings = state.settings;
  renderColorSwatches(state.recentColors ?? []);
  renderActions(state.actions, state.settings);
  renderSettingsControls(state.settings);
  renderRecentJobs(state.recentJobs);
}

void init();
