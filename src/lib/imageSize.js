// Reads an image's real width/height from /public at build time, so <img> tags can
// reserve their space and the page doesn't jump while images load.
// Usage: <img src={src} {...await imageSize(src)} />  (returns {} if the file can't be read)
import path from 'node:path';
import sharp from 'sharp';

const cache = new Map();

export function imageSize(src) {
  if (!src) return Promise.resolve({});
  if (!cache.has(src)) {
    const file = path.join(process.cwd(), 'public', decodeURI(src));
    cache.set(
      src,
      sharp(file)
        .metadata()
        .then(({ width, height }) => (width && height ? { width, height } : {}))
        .catch(() => ({}))
    );
  }
  return cache.get(src);
}
