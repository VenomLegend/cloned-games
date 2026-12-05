// Provably Fair HMAC-SHA256 Engine (Web Crypto API)
const encoder = new TextEncoder();

function toHex(buf) {
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function generateSeed(bytes = 32) {
  const arr = new Uint8Array(bytes);
  crypto.getRandomValues(arr);
  return toHex(arr);
}

export async function sha256(text) {
  const digest = await crypto.subtle.digest('SHA-256', encoder.encode(text));
  return toHex(digest);
}

export async function hmacSha256Bytes(serverSeed, message) {
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(serverSeed),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, encoder.encode(message));
  return new Uint8Array(sig);
}

export async function deriveFloats(serverSeed, clientSeed, nonce, count) {
  const floats = [];
  let cursor = 0;
  let primaryHash = '';

  while (floats.length < count) {
    const bytes = await hmacSha256Bytes(serverSeed, `${clientSeed}:${nonce}:${cursor}`);
    if (cursor === 0) primaryHash = toHex(bytes);
    for (let i = 0; i + 4 <= bytes.length && floats.length < count; i += 4) {
      floats.push(
        bytes[i] / 256 +
          bytes[i + 1] / 65536 +
          bytes[i + 2] / 16777216 +
          bytes[i + 3] / 4294967296
      );
    }
    cursor++;
  }
  return { floats, primaryHash };
}
