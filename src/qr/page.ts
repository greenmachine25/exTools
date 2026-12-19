import { MAX_QR_PAYLOAD_LENGTH } from '../shared/qr-engine.js';
import { QrGeneratorUI } from './qr-ui.js';

const root = document.getElementById('qrRoot');
if (root) {
  const params = new URLSearchParams(window.location.search);
  const raw = (params.get('data') || '').trim().slice(0, MAX_QR_PAYLOAD_LENGTH);
  const initialData = raw || 'https://example.com';

  const ui = new QrGeneratorUI({
    container: root,
    initialData,
    standalone: true,
  });

  window.addEventListener('pagehide', () => ui.dispose(), { once: true });
}
