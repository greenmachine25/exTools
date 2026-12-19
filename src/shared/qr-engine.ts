import type { DotType, ErrorCorrectionLevel, Options } from 'qr-code-styling';

export type QrDotStyle =
  | 'rounded'
  | 'dots'
  | 'classy-rounded'
  | 'square'
  | 'extra-rounded';

export type QrLogoShape = 'auto' | 'circle' | 'rounded' | 'square';

export interface QrPreset {
  id: string;
  isGradient: boolean;
  singleColor: string;
  color1: string;
  color2: string;
  isRounded: boolean;
  dotType: QrDotStyle;
}

export interface QrStylingParams {
  size: number;
  data: string;
  processedLogoUrl: string;
  errorCorrection: ErrorCorrectionLevel;
  hideDotsBehindLogo: boolean;
  logoSize: number;
  logoMargin: number;
  dotType: QrDotStyle;
  isGradient: boolean;
  color1: string;
  color2: string;
  singleColor: string;
  isRounded: boolean;
  bgColor?: string;
}

export const QR_PRESETS_STORAGE_KEY = 'extools_qr_presets_v1';
export const MAX_QR_PRESETS = 16;
export const MAX_QR_PAYLOAD_LENGTH = 2000;
const MAX_SVG_INPUT_CHARS = 5 * 1024 * 1024;

export const DEFAULT_QR_PRESETS: QrPreset[] = [
  {
    id: 'default-extools',
    isGradient: true,
    singleColor: '#a3e635',
    color1: '#a3e635',
    color2: '#2dd4bf',
    isRounded: true,
    dotType: 'rounded',
  },
  {
    id: 'default-cyan',
    isGradient: true,
    singleColor: '#40e0d0',
    color1: '#40e0d0',
    color2: '#12a5d1',
    isRounded: true,
    dotType: 'rounded',
  },
  {
    id: 'default-black',
    isGradient: false,
    singleColor: '#000000',
    color1: '#000000',
    color2: '#000000',
    isRounded: true,
    dotType: 'rounded',
  },
];

const DANGEROUS_SVG_TAGS = new Set([
  'script',
  'foreignobject',
  'iframe',
  'object',
  'embed',
  'set',
  'animate',
  'animatetransform',
  'animatemotion',
  'feimage',
  'handler',
  'listener',
  'base',
  'meta',
  'link',
  'audio',
  'video',
]);

const URL_ATTRS = new Set(['href', 'xlink:href', 'src', 'action', 'formaction']);

const VALID_DOT_TYPES = new Set<QrDotStyle>([
  'rounded',
  'dots',
  'classy-rounded',
  'square',
  'extra-rounded',
]);

const HEX_COLOR_RE = /^#[0-9a-f]{6}$/i;

function safeHex(value: unknown, fallback: string): string {
  if (typeof value === 'string' && HEX_COLOR_RE.test(value.trim())) {
    return value.trim().toLowerCase();
  }
  return fallback;
}

function sanitizeCssText(css: string): string {
  return css
    .replace(/@import\b[^;]*(;|$)/gi, '')
    .replace(/expression\s*\([^)]*\)/gi, '')
    .replace(/-moz-binding\s*:[^;]*(;|$)/gi, '')
    .replace(/url\(\s*(['"]?)(?!#)[^)]*\1\s*\)/gi, 'none');
}

export function sanitizeQrPreset(raw: unknown): QrPreset | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  const id = typeof obj.id === 'string' && obj.id.trim() ? obj.id.slice(0, 64) : '';
  if (!id) return null;
  const rawDot = typeof obj.dotType === 'string' ? obj.dotType : 'rounded';
  const dotType: QrDotStyle = VALID_DOT_TYPES.has(rawDot as QrDotStyle)
    ? (rawDot as QrDotStyle)
    : 'rounded';
  return {
    id,
    isGradient: Boolean(obj.isGradient),
    singleColor: safeHex(obj.singleColor, '#ffffff'),
    color1: safeHex(obj.color1, '#a3e635'),
    color2: safeHex(obj.color2, '#2dd4bf'),
    isRounded: typeof obj.isRounded === 'boolean' ? obj.isRounded : dotType !== 'square',
    dotType,
  };
}

/**
 * Strips scripts, foreignObject, animation tags, event handlers, external URLs,
 * and unsafe CSS rules from an uploaded SVG string before rendering it as a logo image.
 */
export function sanitizeUploadedSvg(svgText: string): string | null {
  if (
    typeof svgText !== 'string' ||
    svgText.trim().length === 0 ||
    svgText.length > MAX_SVG_INPUT_CHARS
  ) {
    return null;
  }
  if (typeof DOMParser === 'undefined' || typeof XMLSerializer === 'undefined') {
    return null;
  }
  try {
    const doc = new DOMParser().parseFromString(svgText, 'image/svg+xml');
    const svg = doc.querySelector('svg');
    if (!svg || doc.querySelector('parsererror')) return null;

    const nodes = [svg, ...Array.from(svg.querySelectorAll('*'))];
    for (const el of nodes) {
      const tag = (el.tagName || el.nodeName || '').toLowerCase();
      if (DANGEROUS_SVG_TAGS.has(tag)) {
        el.remove();
        continue;
      }
      if (tag === 'style' && el.textContent) {
        el.textContent = sanitizeCssText(el.textContent);
      }
      if (!el.attributes) continue;
      for (const attr of Array.from(el.attributes)) {
        const name = attr.name.toLowerCase();
        // eslint-disable-next-line no-control-regex
        const val = (attr.value || '').replace(/[\x00-\x20]+/g, '').toLowerCase();
        if (name.startsWith('on')) {
          el.removeAttribute(attr.name);
          continue;
        }
        if (URL_ATTRS.has(name)) {
          // Only allow internal fragment references (e.g., #gradientId); block javascript:, data:, http(s):
          if (!val.startsWith('#')) {
            el.removeAttribute(attr.name);
          }
          continue;
        }
        if (name === 'style') {
          const cleaned = sanitizeCssText(attr.value || '');
          if (cleaned !== attr.value) {
            el.setAttribute(attr.name, cleaned);
          }
          continue;
        }
        if (/url\(\s*['"]?(?!#)/i.test(attr.value || '')) {
          el.removeAttribute(attr.name);
        }
      }
    }

    return new XMLSerializer().serializeToString(svg);
  } catch {
    return null;
  }
}

/**
 * Builds standard QRCodeStyling options matching webtools' QR Code Generator.
 */
export function buildQrStylingOptions(params: QrStylingParams): Options {
  const safeSize = Math.max(200, Math.min(2000, Math.round(params.size || 320)));
  const safeLogoSize = Math.max(0.1, Math.min(0.55, Number(params.logoSize) || 0.26));
  const safeLogoMargin = Math.max(0, Math.min(16, Math.round(params.logoMargin || 0)));
  const dotType: DotType = VALID_DOT_TYPES.has(params.dotType) ? params.dotType : 'rounded';
  const safeData = (params.data || ' ').slice(0, MAX_QR_PAYLOAD_LENGTH);

  return {
    width: safeSize,
    height: safeSize,
    data: safeData,
    image: params.processedLogoUrl || undefined,
    qrOptions: {
      errorCorrectionLevel: params.errorCorrection,
    },
    imageOptions: {
      hideBackgroundDots: params.hideDotsBehindLogo,
      imageSize: safeLogoSize,
      margin: safeLogoMargin,
      crossOrigin: 'anonymous',
    },
    dotsOptions: params.isGradient
      ? {
          type: dotType,
          gradient: {
            type: 'linear',
            rotation: 0.785398, // 45 degrees
            colorStops: [
              { offset: 0, color: safeHex(params.color1, '#a3e635') },
              { offset: 1, color: safeHex(params.color2, '#2dd4bf') },
            ],
          },
        }
      : {
          type: dotType,
          gradient: undefined,
          color: safeHex(params.singleColor, '#ffffff'),
        },
    cornersSquareOptions: {
      type: params.isRounded ? 'extra-rounded' : 'square',
    },
    backgroundOptions: {
      color: params.bgColor ?? 'transparent',
    },
  };
}

/**
 * Pre-processes a center logo image or sanitized SVG into a 512x512 offscreen canvas badge
 * matching the QR code's dot roundness and contrast badge background.
 */
export function processQrLogo(options: {
  rawLogoUrl: string;
  logoShape: QrLogoShape;
  logoBgColor: string;
  logoBgPadding: number;
  dotType: QrDotStyle;
}): Promise<string> {
  return new Promise((resolve) => {
    if (!options.rawLogoUrl) {
      resolve('');
      return;
    }

    const img = new Image();
    img.crossOrigin = 'anonymous';
    const clearHandlers = () => {
      img.onload = null;
      img.onerror = null;
    };

    img.onload = () => {
      clearHandlers();
      const canvas = document.createElement('canvas');
      try {
        const sz = 512;
        canvas.width = sz;
        canvas.height = sz;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve('');
          return;
        }
        ctx.clearRect(0, 0, sz, sz);

        let effectiveShape: Exclude<QrLogoShape, 'auto'>;
        if (options.logoShape === 'auto') {
          if (options.dotType === 'dots') {
            effectiveShape = 'circle';
          } else if (options.dotType === 'square') {
            effectiveShape = 'square';
          } else {
            effectiveShape = 'rounded';
          }
        } else {
          effectiveShape = options.logoShape;
        }

        const radius =
          effectiveShape === 'circle'
            ? sz / 2
            : effectiveShape === 'rounded'
            ? sz * 0.22
            : 0;

        const drawShapePath = () => {
          ctx.beginPath();
          if (radius > 0 && typeof ctx.roundRect === 'function') {
            ctx.roundRect(0, 0, sz, sz, radius);
          } else if (radius > 0) {
            ctx.arc(sz / 2, sz / 2, radius, 0, Math.PI * 2);
          } else {
            ctx.rect(0, 0, sz, sz);
          }
        };

        const safeBg =
          options.logoBgColor === 'transparent'
            ? 'transparent'
            : safeHex(options.logoBgColor, '#ffffff');

        if (safeBg !== 'transparent') {
          ctx.fillStyle = safeBg;
          drawShapePath();
          ctx.fill();
        }

        ctx.save();
        drawShapePath();
        ctx.clip();

        const imgAspect = (img.naturalWidth || 1) / (img.naturalHeight || 1);
        const pad =
          safeBg !== 'transparent'
            ? options.logoBgPadding * (sz / 100)
            : 0;
        const drawArea = sz - pad * 2;
        let dW = drawArea;
        let dH = drawArea;
        let dX = pad;
        let dY = pad;

        if (imgAspect > 1) {
          dH = drawArea / imgAspect;
          dY = pad + (drawArea - dH) / 2;
        } else {
          dW = drawArea * imgAspect;
          dX = pad + (drawArea - dW) / 2;
        }

        ctx.drawImage(img, dX, dY, dW, dH);
        ctx.restore();
        resolve(canvas.toDataURL('image/png'));
      } catch {
        resolve('');
      } finally {
        canvas.width = 0;
        canvas.height = 0;
      }
    };

    img.onerror = () => {
      clearHandlers();
      resolve('');
    };
    img.src = options.rawLogoUrl;
  });
}

export async function loadQrPresets(): Promise<QrPreset[]> {
  try {
    if (typeof chrome !== 'undefined' && chrome.storage?.local) {
      const res = await chrome.storage.local.get(QR_PRESETS_STORAGE_KEY);
      const raw = res[QR_PRESETS_STORAGE_KEY];
      if (Array.isArray(raw)) {
        const clean = raw
          .map((item) => sanitizeQrPreset(item))
          .filter((item): item is QrPreset => item !== null)
          .slice(0, MAX_QR_PRESETS);
        if (clean.length > 0) return clean;
      }
    }
  } catch {
    // Fall back to defaults
  }
  return structuredClone(DEFAULT_QR_PRESETS);
}

export async function saveQrPresets(presets: QrPreset[]): Promise<void> {
  try {
    if (typeof chrome !== 'undefined' && chrome.storage?.local) {
      await chrome.storage.local.set({
        [QR_PRESETS_STORAGE_KEY]: presets.slice(0, MAX_QR_PRESETS),
      });
    }
  } catch {
    // Ignore restricted storage errors
  }
}
