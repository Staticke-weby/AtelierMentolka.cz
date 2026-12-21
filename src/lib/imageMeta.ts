import fs from 'node:fs';
import path from 'node:path';

export interface ImageMeta {
  width: number;
  height: number;
  type: string;
}

const cache = new Map<string, ImageMeta | null>();

/**
 * Zjistí šířku, výšku a MIME typ obrázku v `public/` pro `og:image:width/height/type`.
 * Bez externí závislosti – čte hlavičku JPEG / PNG / WebP.
 */
export function getImageMeta(publicPath: string): ImageMeta | null {
  if (cache.has(publicPath)) return cache.get(publicPath) ?? null;

  let result: ImageMeta | null = null;
  try {
    const abs = path.join(process.cwd(), 'public', publicPath.replace(/^\//, ''));
    const buf = fs.readFileSync(abs);
    const type = /\.png$/i.test(publicPath)
      ? 'image/png'
      : /\.webp$/i.test(publicPath)
        ? 'image/webp'
        : /\.svg$/i.test(publicPath)
          ? 'image/svg+xml'
          : 'image/jpeg';
    let width = 0;
    let height = 0;

    if (type === 'image/png' && buf.length >= 24) {
      width = buf.readUInt32BE(16);
      height = buf.readUInt32BE(20);
    } else if (type === 'image/webp' && buf.length >= 30) {
      const fmt = buf.toString('ascii', 12, 16);
      if (fmt === 'VP8X') {
        width = 1 + buf.readUIntLE(24, 3);
        height = 1 + buf.readUIntLE(27, 3);
      } else if (fmt === 'VP8 ') {
        width = buf.readUInt16LE(26) & 0x3fff;
        height = buf.readUInt16LE(28) & 0x3fff;
      } else if (fmt === 'VP8L') {
        const bits = buf.readUInt32LE(21);
        width = (bits & 0x3fff) + 1;
        height = ((bits >> 14) & 0x3fff) + 1;
      }
    } else if (type === 'image/jpeg' && buf.length >= 4) {
      let i = 2;
      while (i + 9 < buf.length) {
        if (buf[i] !== 0xff) {
          i += 1;
          continue;
        }
        const marker = buf[i + 1];
        if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
          height = buf.readUInt16BE(i + 5);
          width = buf.readUInt16BE(i + 7);
          break;
        }
        i += 2 + buf.readUInt16BE(i + 2);
      }
    }

    if (width > 0 && height > 0) result = { width, height, type };
  } catch {
    result = null;
  }

  cache.set(publicPath, result);
  return result;
}
