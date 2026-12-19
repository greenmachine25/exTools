import QRCodeStyling, { type ErrorCorrectionLevel } from 'qr-code-styling';
import { blobToBase64 } from '../shared/binary.js';
import {
  buildQrStylingOptions,
  loadQrPresets,
  MAX_QR_PAYLOAD_LENGTH,
  MAX_QR_PRESETS,
  processQrLogo,
  sanitizeUploadedSvg,
  saveQrPresets,
  type QrDotStyle,
  type QrLogoShape,
  type QrPreset,
} from '../shared/qr-engine.js';
import { createGradientSvgShell, createSvgEl } from '../shared/svg.js';
import { SYSTEM_FONT_FAMILY } from '../shared/theme.js';
import { cleanTrackingUrl } from '../shared/url-cleaner.js';

const MAX_LOGO_FILE_BYTES = 10 * 1024 * 1024;
const ALLOWED_LOGO_EXT_RE = /\.(svg|png|jpe?g|webp|ico|gif|bmp)$/i;

const DOT_OPTIONS: { label: string; value: QrDotStyle }[] = [
  { label: 'Rounded', value: 'rounded' },
  { label: 'Dots', value: 'dots' },
  { label: 'Classy', value: 'classy-rounded' },
  { label: 'Square', value: 'square' },
  { label: 'Extra round', value: 'extra-rounded' },
];

const LOGO_SHAPE_OPTIONS: { label: string; value: QrLogoShape }[] = [
  { label: 'Auto (match QR)', value: 'auto' },
  { label: 'Circle', value: 'circle' },
  { label: 'Rounded', value: 'rounded' },
  { label: 'Square', value: 'square' },
];

const LOGO_BG_OPTIONS: { label: string; color: string }[] = [
  { label: 'White', color: '#ffffff' },
  { label: 'Dark', color: '#090d16' },
  { label: 'Transparent', color: 'transparent' },
];

const LOGO_SIZE_PRESETS = [0.2, 0.26, 0.34, 0.4, 0.5];

const EC_LABELS: Record<ErrorCorrectionLevel, string> = {
  H: 'High (30% recovery)',
  Q: 'Quartile (25% recovery)',
  M: 'Medium (15% recovery)',
  L: 'Low (7% recovery)',
};

export const QR_UI_STYLES = `
  * {
    box-sizing: border-box;
    font-family: ${SYSTEM_FONT_FAMILY};
    box-shadow: none !important;
  }

  .qr-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.62);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 18px;
    animation: extools-qr-fade 0.16s ease-out;
  }

  .qr-backdrop.standalone {
    position: static;
    min-height: 100vh;
    background:
      radial-gradient(640px 420px at 84% 4%, rgba(45, 212, 191, 0.08), transparent 72%),
      radial-gradient(520px 380px at 14% 76%, rgba(168, 85, 247, 0.06), transparent 72%),
      #050506;
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
    padding: 28px 18px;
    animation: none;
  }

  @keyframes extools-qr-fade {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  .qr-shell {
    width: 100%;
    max-width: 820px;
    max-height: 92vh;
    background: rgba(0, 0, 0, 0.9);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    color: #ffffff;
    border: 1px solid rgba(255, 255, 255, 0.14);
    border-radius: 18px;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    animation: extools-qr-in 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .qr-backdrop.standalone .qr-shell {
    max-height: none;
    animation: none;
  }

  @keyframes extools-qr-in {
    from {
      opacity: 0;
      transform: translateY(8px) scale(0.98);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  .qr-topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 15px 18px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.09);
    flex-shrink: 0;
  }

  .qr-title-group {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }

  .qr-logo-badge {
    width: 30px;
    height: 30px;
    border-radius: 9px;
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(163, 230, 53, 0.32);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .qr-logo-badge svg {
    width: 16px;
    height: 16px;
    display: block;
  }

  .qr-title {
    margin: 0;
    font-size: 15.5px;
    font-weight: 650;
    letter-spacing: -0.015em;
    color: #ffffff;
  }

  .qr-subtitle {
    font-size: 11.5px;
    color: rgba(255, 255, 255, 0.56);
    margin-top: 1px;
  }

  .qr-top-actions {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
  }

  .qr-close-btn {
    width: 28px;
    height: 28px;
    border-radius: 8px;
    border: 1px solid rgba(255, 255, 255, 0.12);
    background: rgba(255, 255, 255, 0.04);
    color: rgba(255, 255, 255, 0.72);
    font-size: 16px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.14s ease, border-color 0.14s ease, color 0.14s ease;
  }

  .qr-close-btn:hover {
    background: rgba(255, 255, 255, 0.12);
    border-color: rgba(163, 230, 53, 0.45);
    color: #ffffff;
  }

  .qr-body {
    display: grid;
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
    gap: 0;
    overflow-y: auto;
    min-height: 0;
  }

  .qr-body::-webkit-scrollbar,
  .qr-controls::-webkit-scrollbar {
    width: 6px;
  }

  .qr-body::-webkit-scrollbar-track,
  .qr-controls::-webkit-scrollbar-track {
    background: transparent;
    margin: 8px 0;
  }

  .qr-body::-webkit-scrollbar-thumb,
  .qr-controls::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.18);
    border-radius: 999px;
  }

  .qr-body::-webkit-scrollbar-thumb:hover,
  .qr-controls::-webkit-scrollbar-thumb:hover {
    background: rgba(45, 212, 191, 0.55);
  }

  .qr-controls {
    padding: 16px 18px 20px;
    border-right: 1px solid rgba(255, 255, 255, 0.08);
    display: flex;
    flex-direction: column;
    gap: 14px;
    overflow-y: auto;
    max-height: calc(92vh - 66px);
  }

  .qr-backdrop.standalone .qr-controls {
    max-height: none;
    overflow-y: visible;
  }

  .qr-preview-col {
    padding: 18px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    gap: 14px;
    background: rgba(255, 255, 255, 0.015);
  }

  .qr-sec {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .qr-sec-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .qr-label {
    font-size: 12px;
    font-weight: 550;
    color: rgba(255, 255, 255, 0.86);
  }

  .qr-hint {
    font-size: 11px;
    color: rgba(255, 255, 255, 0.54);
    font-variant-numeric: tabular-nums;
  }

  .qr-hint-teal {
    color: #2dd4bf;
    font-weight: 600;
  }

  .qr-hint-warn {
    color: #facc15;
  }

  .qr-input,
  .qr-select {
    width: 100%;
    background: rgba(0, 0, 0, 0.55);
    border: 1px solid rgba(255, 255, 255, 0.14);
    border-radius: 9px;
    padding: 8px 10px;
    color: #ffffff;
    font-size: 12.5px;
    outline: none;
    transition: border-color 0.15s ease;
  }

  .qr-select option {
    background: #0d1014;
    color: #ffffff;
  }

  .qr-input:focus,
  .qr-select:focus {
    border-color: #2dd4bf;
  }

  .qr-inline-link {
    border: none;
    background: transparent;
    color: #2dd4bf;
    font-size: 11px;
    font-weight: 550;
    cursor: pointer;
    padding: 0;
  }

  .qr-inline-link:hover {
    text-decoration: underline;
  }

  .qr-card-sub {
    padding: 11px 12px;
    border-radius: 12px;
    background: rgba(255, 255, 255, 0.035);
    border: 1px solid rgba(255, 255, 255, 0.09);
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .qr-dropzone {
    border: 1.5px dashed rgba(255, 255, 255, 0.2);
    border-radius: 10px;
    padding: 14px 12px;
    text-align: center;
    cursor: pointer;
    background: rgba(0, 0, 0, 0.35);
    transition: border-color 0.15s ease, background 0.15s ease;
  }

  .qr-dropzone:hover,
  .qr-dropzone.dragging {
    border-color: #2dd4bf;
    background: rgba(45, 212, 191, 0.07);
  }

  .qr-dropzone-title {
    font-size: 12px;
    font-weight: 550;
    color: #ffffff;
  }

  .qr-dropzone-sub {
    font-size: 11px;
    color: rgba(255, 255, 255, 0.54);
    margin-top: 2px;
  }

  .qr-logo-row {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 7px 9px;
    border-radius: 9px;
    background: rgba(0, 0, 0, 0.45);
    border: 1px solid rgba(255, 255, 255, 0.09);
  }

  .qr-logo-thumb {
    width: 36px;
    height: 36px;
    object-fit: contain;
    background: #ffffff;
    border-radius: 7px;
    padding: 2px;
    border: 1px solid rgba(255, 255, 255, 0.14);
    flex-shrink: 0;
  }

  .qr-logo-thumb.round {
    border-radius: 50%;
  }

  .qr-logo-meta {
    flex: 1;
    min-width: 0;
  }

  .qr-logo-name {
    font-size: 12px;
    font-weight: 550;
    color: #ffffff;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .qr-logo-status {
    font-size: 10.5px;
    color: #2dd4bf;
    margin-top: 1px;
  }

  .qr-chip-row {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .qr-chip {
    border: 1px solid rgba(255, 255, 255, 0.14);
    background: rgba(255, 255, 255, 0.04);
    color: rgba(255, 255, 255, 0.82);
    border-radius: 8px;
    padding: 5px 9px;
    font-size: 11.5px;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    cursor: pointer;
    transition: border-color 0.14s ease, background 0.14s ease, color 0.14s ease, transform 0.1s ease;
  }

  .qr-chip:hover {
    background: rgba(255, 255, 255, 0.09);
    border-color: rgba(255, 255, 255, 0.28);
    color: #ffffff;
  }

  .qr-chip:active {
    transform: scale(0.97);
  }

  .qr-chip.active {
    background: linear-gradient(135deg, #a3e635 0%, #2dd4bf 100%);
    border-color: transparent;
    color: #080a0c;
    font-weight: 650;
  }

  .qr-color-row {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .qr-color-box {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 5px 8px;
    border-radius: 9px;
    background: rgba(0, 0, 0, 0.5);
    border: 1px solid rgba(255, 255, 255, 0.13);
  }

  .qr-color-input {
    width: 28px;
    height: 24px;
    border: none;
    background: transparent;
    padding: 0;
    cursor: pointer;
    flex-shrink: 0;
  }

  .qr-color-hex {
    font-size: 11.5px;
    font-variant-numeric: tabular-nums;
    color: rgba(255, 255, 255, 0.8);
  }

  .qr-range {
    width: 100%;
    accent-color: #2dd4bf;
    cursor: pointer;
    margin: 2px 0;
  }

  .qr-check-row {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    font-size: 12px;
    color: rgba(255, 255, 255, 0.82);
    cursor: pointer;
    user-select: none;
  }

  .qr-check-row input[type="checkbox"] {
    accent-color: #2dd4bf;
    cursor: pointer;
    margin: 0;
  }

  .qr-presets-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .qr-preset-item {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 4px 6px 4px 5px;
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.11);
  }

  .qr-preset-swatch {
    width: 26px;
    height: 26px;
    border: 1px solid rgba(255, 255, 255, 0.22);
    cursor: pointer;
    padding: 0;
    transition: transform 0.12s ease;
  }

  .qr-preset-swatch:hover {
    transform: scale(1.06);
  }

  .qr-preset-del {
    border: none;
    background: transparent;
    color: rgba(255, 255, 255, 0.45);
    font-size: 13px;
    line-height: 1;
    cursor: pointer;
    padding: 2px 3px;
    border-radius: 5px;
    transition: color 0.14s ease, background 0.14s ease;
  }

  .qr-preset-del:hover {
    color: #fca5a5;
    background: rgba(255, 255, 255, 0.08);
  }

  /* Preview Stage */
  .qr-preview-box {
    width: 100%;
    aspect-ratio: 1 / 1;
    max-width: 280px;
    border-radius: 14px;
    border: 1px solid rgba(255, 255, 255, 0.12);
    padding: 16px;
    background-color: #090c10;
    background-image:
      linear-gradient(45deg, rgba(255, 255, 255, 0.05) 25%, transparent 25%),
      linear-gradient(-45deg, rgba(255, 255, 255, 0.05) 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, rgba(255, 255, 255, 0.05) 75%),
      linear-gradient(-45deg, transparent 75%, rgba(255, 255, 255, 0.05) 75%);
    background-size: 16px 16px;
    background-position: 0 0, 0 8px, 8px -8px, -8px 0;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }

  .qr-canvas-mount {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .qr-canvas-mount canvas,
  .qr-canvas-mount svg {
    max-width: 100% !important;
    max-height: 100% !important;
    width: auto !important;
    height: auto !important;
    display: block;
  }

  .qr-preview-meta {
    font-size: 11.5px;
    color: rgba(255, 255, 255, 0.62);
    text-align: center;
    font-variant-numeric: tabular-nums;
  }

  .qr-preview-meta strong {
    color: #2dd4bf;
    font-weight: 600;
  }

  .qr-export-grid {
    width: 100%;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }

  .qr-btn {
    border: 1px solid rgba(255, 255, 255, 0.14);
    background: rgba(255, 255, 255, 0.05);
    color: #ffffff;
    font-size: 12px;
    font-weight: 550;
    padding: 8px 11px;
    border-radius: 10px;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    transition: background 0.14s ease, border-color 0.14s ease, transform 0.1s ease;
  }

  .qr-btn:hover {
    background: rgba(255, 255, 255, 0.11);
    border-color: rgba(45, 212, 191, 0.45);
  }

  .qr-btn:active {
    transform: scale(0.97);
  }

  .qr-btn-sm {
    font-size: 11.5px;
    padding: 5px 10px;
    border-radius: 8px;
  }

  .qr-btn-primary {
    border: none;
    background: linear-gradient(135deg, #a3e635 0%, #2dd4bf 100%);
    color: #080a0c;
    font-weight: 650;
  }

  .qr-btn-primary:hover {
    filter: brightness(1.06);
  }

  .qr-btn-full {
    grid-column: 1 / -1;
  }

  .qr-status-toast {
    min-height: 18px;
    font-size: 11.5px;
    color: #a3e635;
    text-align: center;
  }

  .qr-accent-line {
    height: 2px;
    width: 100%;
    background: linear-gradient(90deg, #a3e635 0%, #2dd4bf 52%, #a855f7 100%);
    flex-shrink: 0;
  }

  .qr-hidden-input {
    display: none;
  }

  @media (max-width: 720px) {
    .qr-body {
      grid-template-columns: 1fr;
    }

    .qr-controls {
      border-right: none;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      max-height: none;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    * {
      animation: none !important;
      transition: none !important;
    }
  }
`;

function createQrHeaderIconSvg(): SVGSVGElement {
  const { svg, strokeUrl } = createGradientSvgShell('extools-qr-hgrad');

  const rects: [string, string, string, string, string][] = [
    ['3', '3', '5.5', '5.5', '1.2'],
    ['11.5', '3', '5.5', '5.5', '1.2'],
    ['3', '11.5', '5.5', '5.5', '1.2'],
  ];
  for (const [x, y, width, height, rx] of rects) {
    svg.appendChild(
      createSvgEl('rect', { x, y, width, height, rx, stroke: strokeUrl, 'stroke-width': '1.6' })
    );
  }

  const dots: [string, string][] = [
    ['12.2', '12.2'],
    ['15.5', '12.2'],
    ['12.2', '15.5'],
    ['15.5', '15.5'],
  ];
  for (const [cx, cy] of dots) {
    svg.appendChild(createSvgEl('circle', { cx, cy, r: '1.1', fill: strokeUrl }));
  }

  return svg;
}

function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => {
    try {
      URL.revokeObjectURL(url);
    } catch {
      // Ignore
    }
  }, 5000);
}

export interface QrGeneratorMountOptions {
  container: ShadowRoot | HTMLElement;
  initialData: string;
  standalone?: boolean;
  onClose?: () => void;
  onSendToDock?: (pngBase64: string, filename: string) => void;
}

export class QrGeneratorUI {
  private data: string;
  private size = 320;
  private isGradient = true;
  private singleColor = '#ffffff';
  private color1 = '#a3e635';
  private color2 = '#2dd4bf';
  private isRounded = true;
  private dotType: QrDotStyle = 'rounded';
  private errorCorrection: ErrorCorrectionLevel = 'H';

  private rawLogoUrl = '';
  private processedLogoUrl = '';
  private logoFileName = '';
  private logoSize = 0.26;
  private logoMargin = 4;
  private logoShape: QrLogoShape = 'auto';
  private logoBgColor = '#ffffff';
  private readonly logoBgPadding = 10;
  private hideDotsBehindLogo = true;

  private presets: QrPreset[] = [];
  private qrInstance: QRCodeStyling | null = null;
  private logoProcessSeq = 0;
  private logoUploadSeq = 0;
  private statusTimer: number | null = null;
  private copyTimer: number | null = null;
  private updateRafId: number | null = null;
  private onKeyDownBound: ((e: KeyboardEvent) => void) | null = null;
  private disposed = false;

  // Dynamic UI refs
  private qrMountEl!: HTMLDivElement;
  private previewMetaEl!: HTMLDivElement;
  private statusEl!: HTMLDivElement;
  private cleanLinkBtn!: HTMLButtonElement;
  private payloadInput!: HTMLInputElement;
  private ecSelect!: HTMLSelectElement;
  private ecReadout!: HTMLSpanElement;
  private gradCheckbox!: HTMLInputElement;
  private colorWrap!: HTMLDivElement;
  private dotButtons = new Map<QrDotStyle, HTMLButtonElement>();
  private sizeSlider!: HTMLInputElement;
  private sizeReadout!: HTMLSpanElement;
  private logoAreaEl!: HTMLDivElement;
  private presetsWrapEl!: HTMLDivElement;
  private presetsSectionEl!: HTMLDivElement;
  private copyBtn!: HTMLButtonElement;

  constructor(private readonly opts: QrGeneratorMountOptions) {
    this.data = opts.initialData.trim().slice(0, MAX_QR_PAYLOAD_LENGTH) || 'https://example.com';
    this.mount();
  }

  private mount(): void {
    const style = document.createElement('style');
    style.textContent = QR_UI_STYLES;
    this.opts.container.appendChild(style);

    const backdrop = document.createElement('div');
    backdrop.className = `qr-backdrop${this.opts.standalone ? ' standalone' : ''}`;
    if (!this.opts.standalone) {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) this.close();
      });
    }

    const shell = document.createElement('div');
    shell.className = 'qr-shell';
    shell.setAttribute('role', 'dialog');
    shell.setAttribute('aria-label', 'QR code generator');

    // Top bar
    const topBar = document.createElement('div');
    topBar.className = 'qr-topbar';

    const titleGroup = document.createElement('div');
    titleGroup.className = 'qr-title-group';
    const badge = document.createElement('div');
    badge.className = 'qr-logo-badge';
    badge.appendChild(createQrHeaderIconSvg());

    const titleTextWrap = document.createElement('div');
    const h2 = document.createElement('h2');
    h2.className = 'qr-title';
    h2.textContent = 'QR code generator';
    const sub = document.createElement('div');
    sub.className = 'qr-subtitle';
    sub.textContent = 'Custom logos, gradients, patterns, presets, and PNG or SVG export';
    titleTextWrap.appendChild(h2);
    titleTextWrap.appendChild(sub);
    titleGroup.appendChild(badge);
    titleGroup.appendChild(titleTextWrap);

    const topActions = document.createElement('div');
    topActions.className = 'qr-top-actions';
    const savePresetBtn = document.createElement('button');
    savePresetBtn.type = 'button';
    savePresetBtn.className = 'qr-btn qr-btn-sm';
    savePresetBtn.textContent = 'Save preset';
    savePresetBtn.addEventListener('click', () => {
      void this.handleSavePreset();
    });
    topActions.appendChild(savePresetBtn);

    if (!this.opts.standalone) {
      const closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.className = 'qr-close-btn';
      closeBtn.setAttribute('aria-label', 'Close');
      closeBtn.textContent = '×';
      closeBtn.addEventListener('click', () => this.close());
      topActions.appendChild(closeBtn);
    }

    topBar.appendChild(titleGroup);
    topBar.appendChild(topActions);
    shell.appendChild(topBar);

    // Body 2-column grid
    const body = document.createElement('div');
    body.className = 'qr-body';

    const controlsCol = document.createElement('div');
    controlsCol.className = 'qr-controls';

    // 1) Payload section
    const payloadSec = document.createElement('div');
    payloadSec.className = 'qr-sec';
    const payloadHead = document.createElement('div');
    payloadHead.className = 'qr-sec-head';
    const payloadLabel = document.createElement('label');
    payloadLabel.className = 'qr-label';
    payloadLabel.textContent = 'Payload (URL or text)';
    this.cleanLinkBtn = document.createElement('button');
    this.cleanLinkBtn.type = 'button';
    this.cleanLinkBtn.className = 'qr-inline-link';
    this.cleanLinkBtn.textContent = 'Strip tracking params';
    this.cleanLinkBtn.addEventListener('click', () => {
      const cleaned = cleanTrackingUrl(this.data);
      if (cleaned.changed) {
        this.data = cleaned.cleanUrl;
        this.payloadInput.value = this.data;
        this.updateCleanLinkHint();
        this.updateQr();
        this.flashStatus(`Removed ${cleaned.removedCount} tracker${cleaned.removedCount === 1 ? '' : 's'}`);
      }
    });
    payloadHead.appendChild(payloadLabel);
    payloadHead.appendChild(this.cleanLinkBtn);

    this.payloadInput = document.createElement('input');
    this.payloadInput.type = 'text';
    this.payloadInput.className = 'qr-input';
    this.payloadInput.maxLength = MAX_QR_PAYLOAD_LENGTH;
    this.payloadInput.value = this.data;
    this.payloadInput.placeholder = 'https://example.com';
    this.payloadInput.addEventListener('input', () => {
      this.data = this.payloadInput.value.slice(0, MAX_QR_PAYLOAD_LENGTH);
      this.updateCleanLinkHint();
      this.updateQr();
    });
    payloadSec.appendChild(payloadHead);
    payloadSec.appendChild(this.payloadInput);
    controlsCol.appendChild(payloadSec);

    // 2) Center Logo / SVG section
    const logoSec = document.createElement('div');
    logoSec.className = 'qr-sec';
    const logoHead = document.createElement('div');
    logoHead.className = 'qr-sec-head';
    const logoLabel = document.createElement('span');
    logoLabel.className = 'qr-label';
    logoLabel.textContent = 'Center logo / SVG';
    logoHead.appendChild(logoLabel);
    logoSec.appendChild(logoHead);

    this.logoAreaEl = document.createElement('div');
    this.logoAreaEl.className = 'qr-card-sub';
    logoSec.appendChild(this.logoAreaEl);
    controlsCol.appendChild(logoSec);

    // 3) Error Correction Level
    const ecSec = document.createElement('div');
    ecSec.className = 'qr-sec';
    const ecHead = document.createElement('div');
    ecHead.className = 'qr-sec-head';
    const ecLabel = document.createElement('label');
    ecLabel.className = 'qr-label';
    ecLabel.textContent = 'Error correction level';
    this.ecReadout = document.createElement('span');
    this.ecReadout.className = 'qr-hint qr-hint-teal';
    this.ecReadout.textContent = EC_LABELS[this.errorCorrection];
    ecHead.appendChild(ecLabel);
    ecHead.appendChild(this.ecReadout);

    this.ecSelect = document.createElement('select');
    this.ecSelect.className = 'qr-select';
    const ecOpts: [ErrorCorrectionLevel, string][] = [
      ['H', 'High (H - 30% recovery, best for logos)'],
      ['Q', 'Quartile (Q - 25% recovery)'],
      ['M', 'Medium (M - 15% recovery)'],
      ['L', 'Low (L - 7% recovery, no logo)'],
    ];
    for (const [val, text] of ecOpts) {
      const opt = document.createElement('option');
      opt.value = val;
      opt.textContent = text;
      this.ecSelect.appendChild(opt);
    }
    this.ecSelect.value = this.errorCorrection;
    this.ecSelect.addEventListener('change', () => {
      this.errorCorrection = this.ecSelect.value as ErrorCorrectionLevel;
      this.ecReadout.textContent = EC_LABELS[this.errorCorrection];
      this.updateQr();
    });
    ecSec.appendChild(ecHead);
    ecSec.appendChild(this.ecSelect);
    controlsCol.appendChild(ecSec);

    // 4) QR Pattern Colors
    const colorSec = document.createElement('div');
    colorSec.className = 'qr-sec';
    const colorHead = document.createElement('div');
    colorHead.className = 'qr-sec-head';
    const colorLabel = document.createElement('span');
    colorLabel.className = 'qr-label';
    colorLabel.textContent = 'QR pattern colors';

    const gradToggleLabel = document.createElement('label');
    gradToggleLabel.className = 'qr-check-row';
    this.gradCheckbox = document.createElement('input');
    this.gradCheckbox.type = 'checkbox';
    this.gradCheckbox.checked = this.isGradient;
    this.gradCheckbox.addEventListener('change', () => {
      this.isGradient = this.gradCheckbox.checked;
      this.renderColorPickers();
      this.updateQr();
    });
    const gradSpan = document.createElement('span');
    gradSpan.textContent = 'Use gradient';
    gradToggleLabel.appendChild(this.gradCheckbox);
    gradToggleLabel.appendChild(gradSpan);
    colorHead.appendChild(colorLabel);
    colorHead.appendChild(gradToggleLabel);

    this.colorWrap = document.createElement('div');
    this.colorWrap.className = 'qr-color-row';
    colorSec.appendChild(colorHead);
    colorSec.appendChild(this.colorWrap);
    controlsCol.appendChild(colorSec);

    // 5) Dot Pattern Style
    const dotSec = document.createElement('div');
    dotSec.className = 'qr-sec';
    const dotLabel = document.createElement('span');
    dotLabel.className = 'qr-label';
    dotLabel.textContent = 'Dot pattern style';
    const dotRow = document.createElement('div');
    dotRow.className = 'qr-chip-row';
    for (const opt of DOT_OPTIONS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `qr-chip${opt.value === this.dotType ? ' active' : ''}`;
      btn.textContent = opt.label;
      btn.addEventListener('click', () => {
        this.dotType = opt.value;
        this.isRounded = opt.value !== 'square';
        this.syncDotButtons();
        void this.reprocessLogoAndUpdate();
      });
      this.dotButtons.set(opt.value, btn);
      dotRow.appendChild(btn);
    }
    dotSec.appendChild(dotLabel);
    dotSec.appendChild(dotRow);
    controlsCol.appendChild(dotSec);

    // 6) Export Resolution
    const sizeSec = document.createElement('div');
    sizeSec.className = 'qr-sec';
    const sizeHead = document.createElement('div');
    sizeHead.className = 'qr-sec-head';
    const sizeLabel = document.createElement('label');
    sizeLabel.className = 'qr-label';
    sizeLabel.textContent = 'Export resolution';
    this.sizeReadout = document.createElement('span');
    this.sizeReadout.className = 'qr-hint qr-hint-teal';
    this.sizeReadout.textContent = `${this.size} × ${this.size} px`;
    sizeHead.appendChild(sizeLabel);
    sizeHead.appendChild(this.sizeReadout);

    this.sizeSlider = document.createElement('input');
    this.sizeSlider.type = 'range';
    this.sizeSlider.className = 'qr-range';
    this.sizeSlider.min = '200';
    this.sizeSlider.max = '2000';
    this.sizeSlider.step = '40';
    this.sizeSlider.value = String(this.size);
    this.sizeSlider.addEventListener('input', () => {
      this.size = Number(this.sizeSlider.value) || 320;
      this.sizeReadout.textContent = `${this.size} × ${this.size} px`;
    });
    this.sizeSlider.addEventListener('change', () => {
      this.updateQr();
    });
    sizeSec.appendChild(sizeHead);
    sizeSec.appendChild(this.sizeSlider);
    controlsCol.appendChild(sizeSec);

    // 7) Saved Presets
    this.presetsSectionEl = document.createElement('div');
    this.presetsSectionEl.className = 'qr-sec';
    const presetsLabel = document.createElement('span');
    presetsLabel.className = 'qr-label';
    presetsLabel.textContent = 'Saved presets';
    this.presetsWrapEl = document.createElement('div');
    this.presetsWrapEl.className = 'qr-presets-grid';
    this.presetsSectionEl.appendChild(presetsLabel);
    this.presetsSectionEl.appendChild(this.presetsWrapEl);
    controlsCol.appendChild(this.presetsSectionEl);

    // Right Column: Live Preview & Export
    const previewCol = document.createElement('div');
    previewCol.className = 'qr-preview-col';

    const previewBox = document.createElement('div');
    previewBox.className = 'qr-preview-box';
    this.qrMountEl = document.createElement('div');
    this.qrMountEl.className = 'qr-canvas-mount';
    previewBox.appendChild(this.qrMountEl);

    this.previewMetaEl = document.createElement('div');
    this.previewMetaEl.className = 'qr-preview-meta';

    const exportGrid = document.createElement('div');
    exportGrid.className = 'qr-export-grid';

    const dlPngBtn = document.createElement('button');
    dlPngBtn.type = 'button';
    dlPngBtn.className = 'qr-btn qr-btn-primary';
    dlPngBtn.textContent = 'Download PNG';
    dlPngBtn.addEventListener('click', () => void this.handleDownload('png'));

    const dlSvgBtn = document.createElement('button');
    dlSvgBtn.type = 'button';
    dlSvgBtn.className = 'qr-btn';
    dlSvgBtn.textContent = 'Download SVG';
    dlSvgBtn.addEventListener('click', () => void this.handleDownload('svg'));

    this.copyBtn = document.createElement('button');
    this.copyBtn.type = 'button';
    this.copyBtn.className = 'qr-btn';
    this.copyBtn.textContent = 'Copy PNG';
    this.copyBtn.addEventListener('click', () => void this.handleCopyPng());

    exportGrid.appendChild(dlPngBtn);
    exportGrid.appendChild(dlSvgBtn);
    exportGrid.appendChild(this.copyBtn);

    if (this.opts.onSendToDock) {
      const dockBtn = document.createElement('button');
      dockBtn.type = 'button';
      dockBtn.className = 'qr-btn';
      dockBtn.textContent = 'Add to PNG dock';
      dockBtn.addEventListener('click', () => void this.handleSendToDock());
      exportGrid.appendChild(dockBtn);
    } else {
      this.copyBtn.classList.add('qr-btn-full');
    }

    this.statusEl = document.createElement('div');
    this.statusEl.className = 'qr-status-toast';
    this.statusEl.setAttribute('aria-live', 'polite');

    previewCol.appendChild(previewBox);
    previewCol.appendChild(this.previewMetaEl);
    previewCol.appendChild(exportGrid);
    previewCol.appendChild(this.statusEl);

    body.appendChild(controlsCol);
    body.appendChild(previewCol);
    shell.appendChild(body);

    const hairline = document.createElement('div');
    hairline.className = 'qr-accent-line';
    shell.appendChild(hairline);

    backdrop.appendChild(shell);
    this.opts.container.appendChild(backdrop);

    // Initial renders
    this.updateCleanLinkHint();
    this.renderColorPickers();
    this.renderLogoControls();
    this.initQrInstance();
    void loadQrPresets().then((loaded) => {
      if (this.disposed) return;
      this.presets = loaded;
      this.renderPresets();
    });

    if (!this.opts.standalone) {
      this.onKeyDownBound = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          this.close();
        }
      };
      window.addEventListener('keydown', this.onKeyDownBound, true);
    }
  }

  private updateCleanLinkHint(): void {
    const cleaned = cleanTrackingUrl(this.data);
    this.cleanLinkBtn.style.display = cleaned.changed ? 'inline-block' : 'none';
  }

  private syncDotButtons(): void {
    for (const [val, btn] of this.dotButtons) {
      btn.classList.toggle('active', val === this.dotType);
    }
  }

  private renderColorPickers(): void {
    this.colorWrap.textContent = '';

    const createColorBox = (
      initial: string,
      title: string,
      onChange: (hex: string) => void
    ): HTMLDivElement => {
      const box = document.createElement('div');
      box.className = 'qr-color-box';
      const input = document.createElement('input');
      input.type = 'color';
      input.className = 'qr-color-input';
      input.value = initial;
      input.title = title;
      const hexSpan = document.createElement('span');
      hexSpan.className = 'qr-color-hex';
      hexSpan.textContent = initial.toLowerCase();
      input.addEventListener('input', () => {
        hexSpan.textContent = input.value.toLowerCase();
        onChange(input.value);
      });
      box.appendChild(input);
      box.appendChild(hexSpan);
      return box;
    };

    if (this.isGradient) {
      this.colorWrap.appendChild(
        createColorBox(this.color1, 'Gradient start color', (hex) => {
          this.color1 = hex;
          this.updateQr();
        })
      );
      this.colorWrap.appendChild(
        createColorBox(this.color2, 'Gradient end color', (hex) => {
          this.color2 = hex;
          this.updateQr();
        })
      );
    } else {
      this.colorWrap.appendChild(
        createColorBox(this.singleColor, 'Pattern color', (hex) => {
          this.singleColor = hex;
          this.updateQr();
        })
      );
    }
  }

  private renderLogoControls(): void {
    this.logoAreaEl.textContent = '';

    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = '.svg,.png,.jpg,.jpeg,.webp,.ico';
    fileInput.className = 'qr-hidden-input';
    fileInput.addEventListener('change', () => {
      const file = fileInput.files?.[0];
      if (file) this.handleLogoFile(file);
      fileInput.value = '';
    });
    this.logoAreaEl.appendChild(fileInput);

    if (!this.rawLogoUrl) {
      const drop = document.createElement('div');
      drop.className = 'qr-dropzone';
      drop.tabIndex = 0;
      drop.setAttribute('role', 'button');

      const t = document.createElement('div');
      t.className = 'qr-dropzone-title';
      t.textContent = 'Click or drop an SVG or image logo';
      const s = document.createElement('div');
      s.className = 'qr-dropzone-sub';
      s.textContent = 'Supports .svg, .png, .jpg, .webp (sanitized locally)';
      drop.appendChild(t);
      drop.appendChild(s);

      drop.addEventListener('click', () => fileInput.click());
      drop.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          fileInput.click();
        }
      });
      drop.addEventListener('dragover', (e) => {
        e.preventDefault();
        drop.classList.add('dragging');
      });
      drop.addEventListener('dragleave', () => {
        drop.classList.remove('dragging');
      });
      drop.addEventListener('drop', (e) => {
        e.preventDefault();
        drop.classList.remove('dragging');
        const file = e.dataTransfer?.files?.[0];
        if (file) this.handleLogoFile(file);
      });
      this.logoAreaEl.appendChild(drop);
      return;
    }

    // Active logo header row
    const row = document.createElement('div');
    row.className = 'qr-logo-row';

    const thumb = document.createElement('img');
    thumb.className = `qr-logo-thumb${
      this.logoShape === 'circle' || (this.logoShape === 'auto' && this.dotType === 'dots')
        ? ' round'
        : ''
    }`;
    thumb.src = this.processedLogoUrl || this.rawLogoUrl;
    thumb.alt = 'Center logo preview';

    const meta = document.createElement('div');
    meta.className = 'qr-logo-meta';
    const nameEl = document.createElement('div');
    nameEl.className = 'qr-logo-name';
    nameEl.textContent = this.logoFileName || 'Custom logo';
    const statEl = document.createElement('div');
    statEl.className = 'qr-logo-status';
    statEl.textContent = 'Auto-shaped to QR roundness';
    meta.appendChild(nameEl);
    meta.appendChild(statEl);

    const changeBtn = document.createElement('button');
    changeBtn.type = 'button';
    changeBtn.className = 'qr-btn qr-btn-sm';
    changeBtn.textContent = 'Change';
    changeBtn.addEventListener('click', () => fileInput.click());

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'qr-btn qr-btn-sm';
    removeBtn.textContent = 'Remove';
    removeBtn.addEventListener('click', () => this.removeLogo());

    row.appendChild(thumb);
    row.appendChild(meta);
    row.appendChild(changeBtn);
    row.appendChild(removeBtn);
    this.logoAreaEl.appendChild(row);

    // Logo corner roundness
    const shapeSec = document.createElement('div');
    shapeSec.className = 'qr-sec';
    const shapeLbl = document.createElement('span');
    shapeLbl.className = 'qr-hint';
    shapeLbl.textContent = 'Logo corner roundness';
    const shapeRow = document.createElement('div');
    shapeRow.className = 'qr-chip-row';
    for (const opt of LOGO_SHAPE_OPTIONS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `qr-chip${opt.value === this.logoShape ? ' active' : ''}`;
      btn.textContent = opt.label;
      btn.addEventListener('click', () => {
        this.logoShape = opt.value;
        void this.reprocessLogoAndUpdate(true);
      });
      shapeRow.appendChild(btn);
    }
    shapeSec.appendChild(shapeLbl);
    shapeSec.appendChild(shapeRow);
    this.logoAreaEl.appendChild(shapeSec);

    // Logo background badge
    const bgSec = document.createElement('div');
    bgSec.className = 'qr-sec';
    const bgLbl = document.createElement('span');
    bgLbl.className = 'qr-hint';
    bgLbl.textContent = 'Logo background badge';
    const bgRow = document.createElement('div');
    bgRow.className = 'qr-chip-row';
    for (const opt of LOGO_BG_OPTIONS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `qr-chip${this.logoBgColor === opt.color ? ' active' : ''}`;
      btn.textContent = opt.label;
      btn.addEventListener('click', () => {
        this.logoBgColor = opt.color;
        void this.reprocessLogoAndUpdate(true);
      });
      bgRow.appendChild(btn);
    }
    if (this.logoBgColor !== 'transparent') {
      const customBg = document.createElement('input');
      customBg.type = 'color';
      customBg.className = 'qr-color-input';
      customBg.value = this.logoBgColor.startsWith('#') ? this.logoBgColor : '#ffffff';
      customBg.title = 'Custom badge color';
      customBg.addEventListener('input', () => {
        this.logoBgColor = customBg.value;
        void this.reprocessLogoAndUpdate(false);
      });
      bgRow.appendChild(customBg);
    }
    bgSec.appendChild(bgLbl);
    bgSec.appendChild(bgRow);
    this.logoAreaEl.appendChild(bgSec);

    // Logo size slider + quick chips
    const lSizeSec = document.createElement('div');
    lSizeSec.className = 'qr-sec';
    const lSizeHead = document.createElement('div');
    lSizeHead.className = 'qr-sec-head';
    const lSizeLbl = document.createElement('span');
    lSizeLbl.className = 'qr-hint';
    lSizeLbl.textContent = 'Logo size';
    const lSizeVal = document.createElement('span');
    lSizeVal.className = 'qr-hint qr-hint-teal';
    lSizeVal.textContent = `${Math.round(this.logoSize * 100)}%`;
    lSizeHead.appendChild(lSizeLbl);
    lSizeHead.appendChild(lSizeVal);

    const lSizeRange = document.createElement('input');
    lSizeRange.type = 'range';
    lSizeRange.className = 'qr-range';
    lSizeRange.min = '0.10';
    lSizeRange.max = '0.55';
    lSizeRange.step = '0.01';
    lSizeRange.value = String(this.logoSize);

    const lSizeNote = document.createElement('div');
    const updateSizeNote = () => {
      lSizeVal.textContent = `${Math.round(this.logoSize * 100)}%`;
      lSizeNote.className = `qr-hint${this.logoSize > 0.35 ? ' qr-hint-warn' : ''}`;
      lSizeNote.textContent =
        this.logoSize > 0.35
          ? 'Large logo (>35%): keep payload short for reliable scanning.'
          : 'Standard range (20 to 34%): optimal for instant camera scanning.';
    };

    const lSizePresetsRow = document.createElement('div');
    lSizePresetsRow.className = 'qr-chip-row';
    const sizeChipBtns: HTMLButtonElement[] = [];
    const syncSizeChips = () => {
      LOGO_SIZE_PRESETS.forEach((s, idx) => {
        sizeChipBtns[idx]?.classList.toggle('active', Math.abs(this.logoSize - s) < 0.01);
      });
    };
    for (const s of LOGO_SIZE_PRESETS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'qr-chip';
      btn.textContent = `${Math.round(s * 100)}%`;
      btn.addEventListener('click', () => {
        this.logoSize = s;
        lSizeRange.value = String(s);
        updateSizeNote();
        syncSizeChips();
        this.updateQr();
      });
      sizeChipBtns.push(btn);
      lSizePresetsRow.appendChild(btn);
    }

    lSizeRange.addEventListener('input', () => {
      this.logoSize = parseFloat(lSizeRange.value) || 0.26;
      updateSizeNote();
      syncSizeChips();
      this.updateQr();
    });
    updateSizeNote();
    syncSizeChips();

    lSizeSec.appendChild(lSizeHead);
    lSizeSec.appendChild(lSizeRange);
    lSizeSec.appendChild(lSizePresetsRow);
    lSizeSec.appendChild(lSizeNote);
    this.logoAreaEl.appendChild(lSizeSec);

    // Logo safe margin
    const marginSec = document.createElement('div');
    marginSec.className = 'qr-sec';
    const marginHead = document.createElement('div');
    marginHead.className = 'qr-sec-head';
    const marginLbl = document.createElement('span');
    marginLbl.className = 'qr-hint';
    marginLbl.textContent = 'Logo safe margin';
    const marginVal = document.createElement('span');
    marginVal.className = 'qr-hint qr-hint-teal';
    marginVal.textContent = `${this.logoMargin}px`;
    marginHead.appendChild(marginLbl);
    marginHead.appendChild(marginVal);

    const marginRange = document.createElement('input');
    marginRange.type = 'range';
    marginRange.className = 'qr-range';
    marginRange.min = '0';
    marginRange.max = '16';
    marginRange.step = '1';
    marginRange.value = String(this.logoMargin);
    marginRange.addEventListener('input', () => {
      this.logoMargin = parseInt(marginRange.value, 10) || 0;
      marginVal.textContent = `${this.logoMargin}px`;
      this.updateQr();
    });
    marginSec.appendChild(marginHead);
    marginSec.appendChild(marginRange);
    this.logoAreaEl.appendChild(marginSec);

    // Hide background dots
    const hideLabel = document.createElement('label');
    hideLabel.className = 'qr-check-row';
    const hideCheck = document.createElement('input');
    hideCheck.type = 'checkbox';
    hideCheck.checked = this.hideDotsBehindLogo;
    hideCheck.addEventListener('change', () => {
      this.hideDotsBehindLogo = hideCheck.checked;
      this.updateQr();
    });
    const hideSpan = document.createElement('span');
    hideSpan.textContent = 'Clear QR dots behind logo (recommended)';
    hideLabel.appendChild(hideCheck);
    hideLabel.appendChild(hideSpan);
    this.logoAreaEl.appendChild(hideLabel);
  }

  private handleLogoFile(file: File): void {
    if (file.size === 0 || file.size > MAX_LOGO_FILE_BYTES) {
      this.flashStatus('Logo file must be under 10 mb');
      return;
    }

    const isSvg =
      file.type === 'image/svg+xml' || file.name.toLowerCase().endsWith('.svg');
    const isImage =
      isSvg || file.type.startsWith('image/') || ALLOWED_LOGO_EXT_RE.test(file.name);
    if (!isImage) {
      this.flashStatus('Unsupported logo format');
      return;
    }

    const uploadSeq = ++this.logoUploadSeq;
    this.revokeRawLogoUrl();
    this.logoFileName = file.name || 'custom_logo';

    if (isSvg) {
      const reader = new FileReader();
      reader.onload = () => {
        if (this.disposed || uploadSeq !== this.logoUploadSeq) return;
        const sanitized = sanitizeUploadedSvg(String(reader.result || ''));
        if (!sanitized) {
          this.flashStatus('Could not parse SVG file');
          return;
        }
        this.revokeRawLogoUrl();
        const blob = new Blob([sanitized], { type: 'image/svg+xml' });
        this.rawLogoUrl = URL.createObjectURL(blob);
        this.errorCorrection = 'H';
        this.ecSelect.value = 'H';
        this.ecReadout.textContent = EC_LABELS.H;
        void this.reprocessLogoAndUpdate(true);
      };
      reader.onerror = () => {
        if (this.disposed || uploadSeq !== this.logoUploadSeq) return;
        this.flashStatus('Could not read SVG file');
      };
      reader.readAsText(file);
      return;
    }

    this.rawLogoUrl = URL.createObjectURL(file);
    this.errorCorrection = 'H';
    this.ecSelect.value = 'H';
    this.ecReadout.textContent = EC_LABELS.H;
    void this.reprocessLogoAndUpdate(true);
  }

  private removeLogo(): void {
    this.logoUploadSeq++;
    this.revokeRawLogoUrl();
    this.processedLogoUrl = '';
    this.logoFileName = '';
    this.renderLogoControls();
    this.updateQr();
  }

  private revokeRawLogoUrl(): void {
    if (this.rawLogoUrl && this.rawLogoUrl.startsWith('blob:')) {
      try {
        URL.revokeObjectURL(this.rawLogoUrl);
      } catch {
        // Ignore
      }
    }
    this.rawLogoUrl = '';
  }

  private async reprocessLogoAndUpdate(rerenderLogoControls = false): Promise<void> {
    const seq = ++this.logoProcessSeq;
    if (!this.rawLogoUrl) {
      this.processedLogoUrl = '';
      this.updateQr();
      return;
    }
    const processed = await processQrLogo({
      rawLogoUrl: this.rawLogoUrl,
      logoShape: this.logoShape,
      logoBgColor: this.logoBgColor,
      logoBgPadding: this.logoBgPadding,
      dotType: this.dotType,
    });
    if (this.disposed || seq !== this.logoProcessSeq) return;
    this.processedLogoUrl = processed;
    if (rerenderLogoControls) {
      this.renderLogoControls();
    }
    this.updateQr();
  }

  private buildCurrentOptions(overrideSize?: number) {
    return buildQrStylingOptions({
      size: overrideSize ?? this.size,
      data: this.data,
      processedLogoUrl: this.processedLogoUrl,
      errorCorrection: this.errorCorrection,
      hideDotsBehindLogo: this.hideDotsBehindLogo,
      logoSize: this.logoSize,
      logoMargin: this.logoMargin,
      dotType: this.dotType,
      isGradient: this.isGradient,
      color1: this.color1,
      color2: this.color2,
      singleColor: this.singleColor,
      isRounded: this.isRounded,
      bgColor: 'transparent',
    });
  }

  private initQrInstance(): void {
    const previewSize = Math.min(this.size, 360);
    try {
      this.qrInstance = new QRCodeStyling(this.buildCurrentOptions(previewSize));
      this.qrMountEl.textContent = '';
      this.qrInstance.append(this.qrMountEl);
    } catch {
      this.flashStatus('Payload too long for this error correction level');
    }
    this.updatePreviewMeta();
  }

  private updateQr(): void {
    if (this.disposed || !this.qrInstance) return;
    if (this.updateRafId !== null) {
      window.cancelAnimationFrame(this.updateRafId);
    }
    this.updateRafId = window.requestAnimationFrame(() => {
      this.updateRafId = null;
      if (this.disposed || !this.qrInstance) return;
      const previewSize = Math.min(this.size, 360);
      try {
        this.qrInstance.update(this.buildCurrentOptions(previewSize));
      } catch {
        this.flashStatus('Payload too long for this error correction level');
      }
      this.updatePreviewMeta();
    });
  }

  private updatePreviewMeta(): void {
    this.previewMetaEl.textContent = '';
    const prefix = document.createTextNode('Error correction: ');
    const strong = document.createElement('strong');
    strong.textContent = `${this.errorCorrection} (${EC_LABELS[this.errorCorrection].split('(')[1]?.replace(')', '') || ''})`;
    this.previewMetaEl.appendChild(prefix);
    this.previewMetaEl.appendChild(strong);
    if (this.rawLogoUrl) {
      this.previewMetaEl.appendChild(document.createTextNode(' · Logo active'));
    }
  }

  private async renderExportBlob(ext: 'png' | 'svg'): Promise<Blob | null> {
    const exporter = new QRCodeStyling(this.buildCurrentOptions(this.size));
    const raw = await exporter.getRawData(ext);
    if (!raw) return null;
    if (raw instanceof Blob) return raw;
    return new Blob([new Uint8Array(raw)], {
      type: ext === 'svg' ? 'image/svg+xml' : 'image/png',
    });
  }

  private async handleDownload(ext: 'png' | 'svg'): Promise<void> {
    try {
      const blob = await this.renderExportBlob(ext);
      if (!blob) {
        this.flashStatus('Could not render QR code');
        return;
      }
      const filename = `extools_qr_${this.size}px.${ext}`;
      triggerBlobDownload(blob, filename);
      this.flashStatus(`Saved ${filename}`);
    } catch {
      this.flashStatus('Download failed');
    }
  }

  private async handleCopyPng(): Promise<void> {
    try {
      const blob = await this.renderExportBlob('png');
      if (!blob) {
        this.flashStatus('Could not render PNG');
        return;
      }
      if (
        typeof navigator !== 'undefined' &&
        navigator.clipboard &&
        typeof ClipboardItem !== 'undefined'
      ) {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        this.copyBtn.textContent = 'Copied!';
        this.flashStatus(`Copied ${this.size} × ${this.size} PNG to clipboard`);
        if (this.copyTimer !== null) {
          window.clearTimeout(this.copyTimer);
        }
        this.copyTimer = window.setTimeout(() => {
          this.copyTimer = null;
          if (!this.disposed) this.copyBtn.textContent = 'Copy PNG';
        }, 1800);
        return;
      }
      this.flashStatus('Clipboard image write unavailable');
    } catch {
      this.flashStatus('Clipboard write blocked on this page');
    }
  }

  private async handleSendToDock(): Promise<void> {
    if (!this.opts.onSendToDock) return;
    try {
      const blob = await this.renderExportBlob('png');
      if (!blob) return;
      const base64 = await blobToBase64(blob);
      this.opts.onSendToDock(base64, `extools_qr_${this.size}px.png`);
      this.flashStatus('Added QR code to top-right PNG dock');
    } catch {
      this.flashStatus('Could not add to PNG dock');
    }
  }

  private async handleSavePreset(): Promise<void> {
    const newPreset: QrPreset = {
      id: `qr_${Date.now().toString(36)}`,
      isGradient: this.isGradient,
      singleColor: this.singleColor,
      color1: this.color1,
      color2: this.color2,
      isRounded: this.isRounded,
      dotType: this.dotType,
    };
    this.presets = [newPreset, ...this.presets].slice(0, MAX_QR_PRESETS);
    this.renderPresets();
    await saveQrPresets(this.presets);
    this.flashStatus('Preset saved');
  }

  private renderPresets(): void {
    this.presetsWrapEl.textContent = '';
    this.presetsSectionEl.style.display = this.presets.length > 0 ? 'flex' : 'none';

    for (const preset of this.presets) {
      const item = document.createElement('div');
      item.className = 'qr-preset-item';

      const swatch = document.createElement('button');
      swatch.type = 'button';
      swatch.className = 'qr-preset-swatch';
      swatch.title = 'Apply preset';
      swatch.style.borderRadius = preset.isRounded ? '50%' : '5px';
      swatch.style.background = preset.isGradient
        ? `linear-gradient(135deg, ${preset.color1}, ${preset.color2})`
        : preset.singleColor;
      swatch.addEventListener('click', () => {
        this.isGradient = preset.isGradient;
        this.singleColor = preset.singleColor;
        this.color1 = preset.color1;
        this.color2 = preset.color2;
        this.isRounded = preset.isRounded;
        this.dotType = preset.dotType;
        this.gradCheckbox.checked = this.isGradient;
        this.renderColorPickers();
        this.syncDotButtons();
        void this.reprocessLogoAndUpdate(Boolean(this.rawLogoUrl));
        this.flashStatus('Preset applied');
      });

      const del = document.createElement('button');
      del.type = 'button';
      del.className = 'qr-preset-del';
      del.title = 'Delete preset';
      del.setAttribute('aria-label', 'Delete preset');
      del.textContent = '×';
      del.addEventListener('click', () => {
        this.presets = this.presets.filter((p) => p.id !== preset.id);
        this.renderPresets();
        void saveQrPresets(this.presets);
      });

      item.appendChild(swatch);
      item.appendChild(del);
      this.presetsWrapEl.appendChild(item);
    }
  }

  private flashStatus(text: string): void {
    this.statusEl.textContent = text;
    if (this.statusTimer !== null) {
      window.clearTimeout(this.statusTimer);
    }
    this.statusTimer = window.setTimeout(() => {
      this.statusTimer = null;
      if (!this.disposed) this.statusEl.textContent = '';
    }, 2600);
  }

  close(): void {
    this.dispose();
    this.opts.onClose?.();
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.logoUploadSeq++;
    this.logoProcessSeq++;
    if (this.statusTimer !== null) {
      window.clearTimeout(this.statusTimer);
      this.statusTimer = null;
    }
    if (this.copyTimer !== null) {
      window.clearTimeout(this.copyTimer);
      this.copyTimer = null;
    }
    if (this.updateRafId !== null) {
      window.cancelAnimationFrame(this.updateRafId);
      this.updateRafId = null;
    }
    if (this.onKeyDownBound) {
      window.removeEventListener('keydown', this.onKeyDownBound, true);
      this.onKeyDownBound = null;
    }
    this.revokeRawLogoUrl();
    this.processedLogoUrl = '';
    if (this.qrMountEl) {
      for (const canvas of Array.from(this.qrMountEl.querySelectorAll('canvas'))) {
        canvas.width = 0;
        canvas.height = 0;
      }
      this.qrMountEl.textContent = '';
    }
    this.qrInstance = null;
  }
}
