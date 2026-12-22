import { Signer } from '../../node_modules/@platformatic/fast-s3/dist/signer.js';
import { HREF, CREDS, REGION, EMPTY, FIXED_MS, sigOf } from '../common.mjs';
export async function sign() {
  const u = new URL(HREF);
  const headers = ['host', u.host];
  new Signer(REGION, 's3').sign({
    method: 'GET',
    path: u.pathname,
    query: '',
    headers,
    payloadHash: EMPTY,
    credentials: CREDS,
    time: FIXED_MS,
  });
  return sigOf(headers.at(-1));
}
