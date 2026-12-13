// Article card ke liye chhota thumbnail (/cards/<name>-card.webp).
// Agar card file na mile to original image hi dikhegi (onError fallback).
export function cardThumb(src) {
  if (!src) return src;
  if (src.startsWith("data:") || src.startsWith("http")) return src;
  const m = src.match(/^(.*)\/([^/]+)\.(webp|jpg|jpeg|png)$/i);
  if (!m) return src;
  return `${m[1]}/cards/${m[2]}-card.webp`;
}
