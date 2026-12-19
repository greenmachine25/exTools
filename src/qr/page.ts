import { QrGeneratorUI } from './qr-ui.js';

const root = document.getElementById('qrRoot');
if (root) {
  const params = new URLSearchParams(window.location.search);
  const initialData = params.get('data') || 'https://example.com';

  const ui = new QrGeneratorUI({
    container: root,
    initialData,
    standalone: true,
  });

  window.addEventListener('pagehide', () => ui.dispose(), { once: true });
}
