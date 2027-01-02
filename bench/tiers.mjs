// What a consumer's bundle costs for each combination of signers it imports, per entry: minified, gzip and brotli bytes of `bun build --minify`.
// Usage: node tiers.mjs -> results/tiers.json (needs bun to bundle)
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { gzipSync, brotliCompressSync, constants } from 'node:zlib';
import { join } from 'node:path';
import { srcTree } from './src-tree.mjs';

const here = new URL('.', import.meta.url).pathname;
const combinations = {
  headers: ['getAuthHeaders'],
  'headers + presign': ['getAuthHeaders', 'presign'],
  'SigV4a headers': ['getAuthHeadersV4a'],
  'SigV4a presign': ['presignV4a'],
  'chunked uploads': ['chunkSigner'],
  'event streams': ['eventSigner'],
  everything: [
    'getAuthHeaders',
    'presign',
    'getAuthHeadersV4a',
    'presignV4a',
    'chunkSigner',
    'eventSigner',
  ],
};
/** @typedef {{ minifiedBytes: number, gzipBytes: number, brotliBytes: number }} Size */
/** The sizes of the bundles of each entry, by what they import. @param {Record<string, string>} files the file of each entry */
export function bundleSizes(files) {
  /** @type {Record<string, Record<string, Size>>} */
  const out = {};
  mkdirSync(join(here, 'results/tiers-out'), { recursive: true });
  for (const [entry, from] of Object.entries(files)) {
    out[entry] = {};
    for (const [name, exports] of Object.entries(combinations)) {
      const id = `${entry}-${name.replace(/\W+/g, '-')}`;
      const source = join(here, `results/tiers-out/${id}.entry.mjs`);
      const file = join(here, `results/tiers-out/${id}.min.js`);
      writeFileSync(source, `export { ${exports.join(', ')} } from ${JSON.stringify(from)};\n`);
      execFileSync(
        'bun',
        ['build', source, '--target=node', '--format=esm', '--minify', `--outfile=${file}`],
        { cwd: here, stdio: ['ignore', 'pipe', 'pipe'] },
      );
      const min = readFileSync(file);
      out[entry][name] = {
        minifiedBytes: min.length,
        gzipBytes: gzipSync(min, { level: 9 }).length,
        brotliBytes: brotliCompressSync(min, { params: { [constants.BROTLI_PARAM_QUALITY]: 11 } })
          .length,
      };
    }
  }
  return out;
}

// not import.meta.main, which Node.js 22.12 does not have
if (process.argv[1] === import.meta.filename) {
  const root = join(here, '..');
  const tree = srcTree(root); // refuses uncommitted changes, so before anything is written
  const out = bundleSizes(
    Object.fromEntries(
      ['node', 'bun', 'web'].map((entry) => [entry, join(root, 'src', `${entry}.js`)]),
    ),
  );
  writeFileSync(
    join(here, 'results/tiers.json'),
    JSON.stringify({ srcTree: tree, ...out }, null, 1),
  );
  console.table(
    Object.fromEntries(
      Object.entries(combinations).map(([name]) => [
        name,
        Object.fromEntries(
          ['node', 'bun', 'web'].map((entry) => {
            // every entry and combination was measured above
            const size = /** @type {Size} */ (
              /** @type {Record<string, Size>} */ (out[entry])[name]
            );
            return [entry, `${size.minifiedBytes} / ${size.gzipBytes} gz`];
          }),
        ),
      ]),
    ),
  );
}
