// <node|bun|deno> run.mjs : signs one S3 GET with every library in this runtime; one JSON line per library.
import { IDS, signatureResult } from './common.mjs';
const runtime =
  typeof Bun !== 'undefined'
    ? `bun ${Bun.version}`
    : typeof Deno !== 'undefined'
      ? `deno ${Deno.version.deno}`
      : `node ${process.versions.node}`;
for (const id of IDS) {
  let mod;
  try {
    mod = await import(`./libs/${id}.mjs`);
    const result = signatureResult(await mod.sign(), mod.expected);
    console.log(JSON.stringify({ runtime, lib: id, ...result }));
  } catch (e) {
    console.log(
      JSON.stringify({
        runtime,
        lib: id,
        status: mod ? 'error' : 'load-error',
        // e is whatever was thrown; split() always returns at least one element
        detail: /** @type {string} */ (
          String(/** @type {{ message?: string }} */ (e).message ?? e).split('\n')[0]
        ).slice(0, 160),
      }),
    );
  }
}
