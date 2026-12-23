// One cold start, timed from outside by measure.mjs: <bun|node> import-once.mjs <candidateId|none> <sigflint entry path (absolute)> <file with the request>
// Loads the candidate's library and builds its client as the adapter does, signs the first request with the clock frozen as in
// speed-together.mjs, and exits 1 when the signature differs from the reference. Candidate `none` runs the same harness without loading a
// library: the control, whose command time is runtime start-up plus the harness. The request comes in its own small file, because parsing the whole
// corpus takes longer than most of the libraries take to load.
import { readFileSync } from 'node:fs';
import { freezeClock } from './admission.mjs';
import { loadCandidate } from './adapters-clients.mjs';
/** @typedef {import('./adapters.mjs').Case & { sig: string }} CorpusCase */

const [candidate, oursPath, requestPath] = /** @type {[string, string, string]} */ (
  /** @type {unknown} */ (process.argv.slice(2))
);
/** @type {CorpusCase} */
const c = JSON.parse(readFileSync(requestPath, 'utf8'));
freezeClock();
const adapters = await loadCandidate(oursPath, candidate);
if (candidate === 'none') {
  // every adapter reads its library's version, so the control reads one too
  JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
} else {
  const a = adapters.find((x) => x.id === candidate);
  if (!a) {
    throw new Error(`unknown candidate ${candidate}`);
  }
  const reason = a.unsupported(c);
  if (reason) {
    throw new Error(`${candidate} cannot sign the request: ${reason}`);
  }
  const got = a.kind === 'sync' ? a.sign(c) : await a.sign(c);
  if (got !== c.sig) {
    console.error(`${candidate}: first signature differs from the reference`);
    process.exit(1);
  }
}
