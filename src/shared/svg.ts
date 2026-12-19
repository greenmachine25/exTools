/**
 * Shared DOM-safe SVG icon helpers for closed Shadow DOM overlays and extension UI.
 * Avoids innerHTML completely and centralizes the exTools gradient defs boilerplate.
 */

export const SVG_NS = 'http://www.w3.org/2000/svg';

export function createSvgEl<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attrs: Record<string, string>
): SVGElementTagNameMap[K] {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, v);
  }
  return el;
}

export function createGradientSvgShell(
  gradId: string,
  startColor = '#a3e635',
  endColor = '#2dd4bf',
  viewBox = '0 0 20 20'
): { svg: SVGSVGElement; strokeUrl: string } {
  const svg = createSvgEl('svg', { viewBox, fill: 'none' });
  const defs = createSvgEl('defs', {});
  const grad = createSvgEl('linearGradient', {
    id: gradId,
    x1: '0%',
    y1: '0%',
    x2: '100%',
    y2: '100%',
  });
  grad.appendChild(createSvgEl('stop', { offset: '0%', 'stop-color': startColor }));
  grad.appendChild(createSvgEl('stop', { offset: '100%', 'stop-color': endColor }));
  defs.appendChild(grad);
  svg.appendChild(defs);
  return { svg, strokeUrl: `url(#${gradId})` };
}
