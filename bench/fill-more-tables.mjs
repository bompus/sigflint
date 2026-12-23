// Fills the other-service speed tables and notes of docs/benchmarks.md from results/speed-summary.json (called by make-assets.mjs).
import { readFileSync, writeFileSync } from 'node:fs';
import { fmtBands, fmtRate } from './rate.mjs';

/**
 * @param {string} docPath docs/benchmarks.md
 * @param {ReturnType<typeof import('./analyze.mjs').summarizeSpeed>} summary
 */
export function fillMoreTables(docPath, summary) {
  /** @param {string} runtime @param {string} w */
  const cellOf = (runtime, w) => {
    const found = Object.entries(summary.cells).find(
      ([key]) => key.startsWith(`${runtime} `) && key.endsWith(`|${w}`),
    );
    if (!found) {
      throw new Error(`speed-summary.json has no ${runtime} ${w}`);
    }
    return found[1];
  };
  /** @param {string} runtime @param {string} w */
  const own = (runtime, w) => fmtRate(cellOf(runtime, w).arms['sigflint-A']?.medianNs ?? NaN);
  /** @type {[string, string][]} */
  const moreColumns = [
    ['aws4', 'aws4'],
    ['aws4fetch', 'aws4fetch'],
    ['aws-sig', 'aws-sig'],
    ['fast-s3', 'fast-s3'],
    ['lean-s3', 'lean-s3'],
    ['minio', 'minio'],
    ['s3-lite-client', 's3-lite-client'],
    ['s3mini', 's3mini'],
    ['smithy', '@smithy/signature-v4'],
    ['tiny-oss', 'tiny-oss'],
    ['wdl', '@wdl-dev/aws-sigv4'],
  ];
  /** @type {Record<string, string>} */
  const moreLabels = {
    'any-post-json': 'DynamoDB POST, JSON body',
    'any-token': 'API Gateway GET, session token',
    'any-query': 'SQS, query parameters',
    'presign-any': 'presigned URL, API Gateway',
    'presign-s3': 'presigned URL, S3',
  };
  let unclear = 0;
  /** @param {string} runtime */
  const speedMoreTable = (runtime) => {
    const lines = [
      `| Request | sigflint | ${moreColumns.map(([, n]) => n).join(' | ')} |`,
      `| --- | --: |${moreColumns.map(() => ' --: |').join('')}`,
    ];
    for (const w of Object.keys(moreLabels)) {
      const { arms } = cellOf(runtime, w);
      const cells = moreColumns.map(([id]) => {
        const v = arms[id];
        if (v === undefined) {
          return 'Not measured';
        }
        if (v.medianNs === undefined || v.times === undefined) {
          return v.status === 'wrong-result' ? 'wrong signature' : 'cannot sign';
        }
        if (!v.clear) {
          unclear++;
        }
        return `${fmtRate(v.medianNs)} (${v.times.toFixed(1)}×${v.clear ? '' : ', no clear difference'})`;
      });
      lines.push(
        `| ${/** @type {string} */ (moreLabels[w])} | **${own(runtime, w)}** | ${cells.join(' | ')} |`,
      );
    }
    return lines.join('\n');
  };
  /** @param {string} runtime */
  const bandRange = (runtime) => {
    const b = Object.keys(moreLabels).map((w) => cellOf(runtime, w).bandPct);
    return fmtBands(b);
  };
  const nodeMore = speedMoreTable('node'),
    bunMore = speedMoreTable('bun');
  /** @param {string} w */
  const both = (w) => `${own('node', w)} / ${own('bun', w)}`;
  const wide = ['node', 'bun'].flatMap((runtime) =>
    Object.entries({
      'chunk-64k': 'chunks',
      'chunk-end-trailer': 'last chunks',
      'event-4k': 'events',
    })
      .filter(([w]) => cellOf(runtime, w).bandPct > 10)
      .map(([, label]) => `${runtime === 'node' ? 'Node' : 'Bun'} ${label}`),
  );
  const moreNotes = `“Wrong signature” means the result differed from botocore's for that request, so it was not timed; for \`aws4\` that is the headers it adds and signs itself (see above). “Cannot sign” means the library offers no such call: \`minio\` signs S3 only and \`@wdl-dev/aws-sigv4\` has no presigned URLs. Noise bands: Node ${bandRange('node')}, Bun ${bandRange('bun')}. ${unclear === 0 ? 'Every difference here is clear.' : `${unclear} differences are not clear and are marked.`}

  Only Sigflint offers SigV4a (\`@smithy/signature-v4\` also offers chunked uploads and event streams, which were not timed here). Calls per second, one at a time, Node / Bun: SigV4a headers ${both('sigv4a-header')}, SigV4a presigned URL ${both('sigv4a-presign')}, one 64 KiB chunk ${both('chunk-64k')}, the last chunk with a trailer ${both('chunk-end-trailer')}, a 4 KiB event ${both('event-4k')}. SigV4a is dominated by the ECDSA signature.${wide.length ? ` Two identical copies differ by more than 10% on ${wide.join(' and ')}, because of when the garbage collector runs, so read those figures as approximate.` : ''}`;
  let docText = readFileSync(docPath, 'utf8');
  for (const [key, body] of [
    ['speed-more-node-table', nodeMore],
    ['speed-more-bun-table', bunMore],
    ['speed-more-notes', moreNotes],
  ]) {
    const marker = new RegExp(`(<!-- BEGIN ${key} -->)[\\s\\S]*?(<!-- END ${key} -->)`);
    if (!marker.test(docText)) {
      throw new Error(`docs/benchmarks.md has no ${key} block`);
    }
    docText = docText.replace(marker, (_, x, y) => `${x}\n${body}\n${y}`);
  }
  writeFileSync(docPath, docText);
}
