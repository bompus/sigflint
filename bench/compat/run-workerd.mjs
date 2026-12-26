// bun run-workerd.mjs [nodejs_compat|no-flag] : every library in local workerd, with and without the nodejs_compat flag.
// esbuild bundles each probe for Workers and Miniflare runs the bundle, as `wrangler dev` does. No polyfills are added:
// with the flag, Node modules are workerd's own; without it, `node:` imports stay as they are and other names must resolve.
import { builtinModules } from 'node:module';
import { build } from 'esbuild';
import { Miniflare } from 'miniflare';
import { IDS } from './common.mjs';

const here = new URL('.', import.meta.url).pathname;

/**
 * Leaves Node modules to workerd. An ES module has no `require`, so a required one is imported by a small module instead.
 * @type {import('esbuild').Plugin}
 */
const nodeModules = {
  name: 'node-modules',
  setup(b) {
    b.onResolve({ filter: /^[a-z_:/0-9]+$/ }, ({ path, kind }) => {
      if (!path.startsWith('node:') && !builtinModules.includes(path)) {
        return;
      }
      return kind === 'require-call' ? { path, namespace: 'required' } : { path, external: true };
    });
    b.onLoad({ filter: /.*/, namespace: 'required' }, ({ path }) => ({
      contents: `import module_ from '${path}'; module.exports = module_;`,
    }));
  },
};

/**
 * @param {string} flag
 * @param {string} id
 */
async function run(flag, id) {
  const nodejsCompat = flag === 'nodejs_compat';
  /** @type {Miniflare | undefined} */
  let worker;
  let started = false;
  try {
    const { outputFiles } = await build({
      stdin: {
        contents: `import * as probe from './libs/${id}.mjs';
import { signatureResult } from './common.mjs';
export default { async fetch() { try { return Response.json(signatureResult(await probe.sign(), probe.expected)); } catch (e) { return Response.json({ status: 'error', detail: String(e && e.message || e).slice(0, 160) }); } } };`,
        resolveDir: here,
      },
      bundle: true,
      write: false,
      format: 'esm',
      conditions: ['workerd', 'worker', 'browser'],
      logLevel: 'silent',
      ...(nodejsCompat ? { plugins: [nodeModules] } : { external: ['node:*'] }),
    });
    const contents = /** @type {import('esbuild').OutputFile} */ (outputFiles[0]).text;
    worker = new Miniflare({
      workers: [
        {
          config: {
            name: `compat-${id}`,
            compatibilityDate: '2026-01-01',
            compatibilityFlags: nodejsCompat ? ['nodejs_compat'] : [],
            manifest: {
              mainModule: 'index.mjs',
              modulesRoot: here,
              modules: { 'index.mjs': { type: 'esm', contents } },
            },
          },
        },
      ],
      cf: false,
    });
    const url = await worker.ready;
    started = true;
    // not worker.dispatchFetch(), which cannot connect when Miniflare runs in Bun
    const response = await fetch(url, { signal: AbortSignal.timeout(20_000) });
    return /** @type {{ status: string, detail?: string }} */ (await response.json());
  } catch (e) {
    const { message } = /** @type {Error} */ (e);
    // a Worker that does not start has workerd's reason in the error, as a line of JSON
    const logged = message.match(/^\{.*\}$/m);
    /** @type {string} */
    const text = logged ? JSON.parse(logged[0]).message : message;
    return {
      status: started ? 'no-response' : 'bundle-or-start-error',
      detail: text.replace(/\n[\s\S]*/, '').slice(0, 160),
    };
  } finally {
    // after a failed start, dispose() throws the start error again
    await worker?.dispose().catch(() => {});
  }
}

for (const flag of process.argv[2] ? [process.argv[2]] : ['nodejs_compat', 'no-flag']) {
  const results = await Promise.all(IDS.map((id) => run(flag, id)));
  for (const [i, result] of results.entries()) {
    console.log(JSON.stringify({ runtime: `workerd (${flag})`, lib: IDS[i], ...result }));
  }
}
