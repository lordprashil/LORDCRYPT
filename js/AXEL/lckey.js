// LORD AXEL key file and PIN generation. Browser only, no dependencies.
// Must match backend/src/encryption/keyfile.js and pin.js in the LORD-AXEL repo.

const FORMAT = "LCKEY";
const PRODUCT = "lord-axel";
const FORMAT_VERSION = 1;
const enc = new TextEncoder();

function b64u(bytes) {
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function randomBytes(n) {
  const b = new Uint8Array(n);
  crypto.getRandomValues(b);
  return b;
}

async function checksum(o) {
  const canonical = [o.format, o.product, String(o.format_version), o.key_id, o.secret, o.created_at]
    .map((x) => x + "\n")
    .join("");
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", enc.encode(canonical)));
  return b64u(digest.slice(0, 16));
}

// Six digits, uniform: reject 32-bit draws at or above 4,294,000,000.
export function generatePin() {
  const LIMIT = Math.floor(4294967296 / 1_000_000) * 1_000_000;
  const buf = new Uint32Array(1);
  for (;;) {
    crypto.getRandomValues(buf);
    if (buf[0] < LIMIT) return String(buf[0] % 1_000_000).padStart(6, "0");
  }
}

// Returns the .lckey file as text. Nothing is stored or sent anywhere.
export async function generateKeyFile() {
  if (!globalThis.crypto || !crypto.getRandomValues || !crypto.subtle) {
    throw new Error("This browser cannot generate secure keys.");
  }
  const body = {
    format: FORMAT,
    product: PRODUCT,
    format_version: FORMAT_VERSION,
    key_id: b64u(randomBytes(16)),
    secret: b64u(randomBytes(32)),
    created_at: new Date().toISOString(),
    generator: "lordcrypt-axel/1",
  };
  body.checksum = await checksum(body);
  return JSON.stringify(body, null, 2);
}
