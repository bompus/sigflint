// The entry under test: Bun's entry on Bun, the node:crypto entry everywhere else (Node, Deno). `dist` is the one-file build of the same entry that the
// package exports give to Node, Bun and Deno (bun run build; bun run test builds it first).
import { existsSync, readdirSync, statSync } from 'node:fs';

const file = typeof Bun === 'undefined' ? 'node.js' : 'bun.js';
/** @typedef {typeof import('../src/node.js')} Entry the Node and Bun entries and their builds share these signatures */
export const { getAuthHeaders, presign, getAuthHeadersV4a, presignV4a, chunkSigner, eventSigner } =
  /** @type {Entry} */ (await import(`../src/${file}`));
const built = new URL(`../dist/${file}`, import.meta.url);
const sources = new URL('../src/', import.meta.url);
const changed = Math.max(...readdirSync(sources).map((f) => statSync(new URL(f, sources)).mtimeMs));
if (!existsSync(built) || statSync(built).mtimeMs < changed) {
  throw new Error(`dist/${file} is missing or older than src/: run \`bun run build\` first`);
}
const dist = /** @type {Entry} */ (await import(`../dist/${file}`));

// Both ways of signing: the synchronous entry above and the WebCrypto entry (promises). Tests await every result, so one loop covers both.
const web = await import('../src/web.js');
export const entries = /** @type {const} */ ([
  ['sync', { getAuthHeaders, presign, getAuthHeadersV4a, presignV4a, chunkSigner, eventSigner }],
  ['dist', dist],
  ['web', web],
]);
