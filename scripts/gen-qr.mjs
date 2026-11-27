import QRCode from 'qrcode'
import { fileURLToPath } from 'node:url'

const out = fileURLToPath(new URL('../public/images/qr-links.svg', import.meta.url))
await QRCode.toFile(out, 'https://links.rauljimenez.info/', {
  type: 'svg', margin: 1, color: { dark: '#0f172a', light: '#ffffff00' },
})
console.log('QR generado:', out)
