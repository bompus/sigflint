// Presigned URLs: the signature goes in the query string instead of the authorization header.
import {
  symmetric,
  canonicalPath,
  canonicalQuery,
  insert,
  headerLines,
  headerValue,
  signHeaderName,
  amzDatetime,
  payloadHashOf,
  scoped,
  hostOf,
  requireKey,
} from './base.js';

/** @param {string} text */
export const encodeQueryPart = (text) =>
  encodeURIComponent(text).replace(
    /[!'()*]/g,
    (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase(),
  );

// The last ones are kept: a credential changes once a day and a session token every few hours.
let lastAccessKeyId = '';
let lastScope = '';
let lastCredential = '';
/**
 * @param {string} accessKeyId
 * @param {string} scope
 */
function encodeCredential(accessKeyId, scope) {
  if (accessKeyId !== lastAccessKeyId || scope !== lastScope) {
    requireKey(accessKeyId, 'accessKeyId'); // a missing one is never kept, so it always gets here
    lastCredential = encodeQueryPart(`${accessKeyId}/${scope}`);
    lastAccessKeyId = accessKeyId;
    lastScope = scope;
  }
  return lastCredential;
}
let lastToken = '';
let lastEncodedToken = '';
/** @param {string} token */
function encodeToken(token) {
  if (token !== lastToken) {
    lastEncodedToken = encodeQueryPart(token);
    lastToken = token;
  }
  return lastEncodedToken;
}

/**
 * The canonical query of the URL's own parameters and the authentication ones, which are canonical and in order already.
 * @param {string} search - url.search
 * @param {string} auth
 */
function mergeQuery(search, auth) {
  const own = canonicalQuery(search);
  if (own === '') {
    return auth;
  }
  if (own.startsWith('X-Amz-') || own.includes('&X-Amz-')) {
    return canonicalQuery(`?${own}&${auth}`); // may sort between the authentication parameters
  }
  // no name starts with X-Amz-, so every authentication parameter goes in one place: before the first name that sorts after it
  let start = 0;
  while (start < own.length && own.slice(start, own.indexOf('=', start)) < 'X-Amz-') {
    const end = own.indexOf('&', start);
    start = end === -1 ? own.length : end + 1;
  }
  return start === 0
    ? `${auth}&${own}`
    : start === own.length
      ? `${own}&${auth}`
      : `${own.slice(0, start)}${auth}&${own.slice(start)}`;
}

/**
 * Everything up to the hashing for a presigned URL. `request.expires` is the lifetime in seconds (default 3600). Only the host and request.signHeaders are
 * signed; S3 URLs are always UNSIGNED-PAYLOAD, other services sign the body hash. `extra` is an authentication parameter that sorts between X-Amz-Expires and
 * X-Amz-Security-Token.
 * @param {import('./base.js').SignRequest} request
 * @param {import('./base.js').Credentials} credentials
 * @param {string} payloadHash
 * @param {import('./base.js').Scheme} [scheme]
 * @param {string} [extra]
 */
export function preparePresign(request, credentials, payloadHash, scheme = symmetric, extra = '') {
  const { url, signHeaders } = request;
  const method = request.method.toUpperCase();
  const host = hostOf(url);
  const { protocol, pathname, search } = url;
  if (protocol !== 'https:' && protocol !== 'http:') {
    throw new TypeError('presign needs an http or https URL');
  }
  if (
    search.length > 1 &&
    (search.includes('X-Amz-Signature=') || search.includes('X-Amz-Algorithm='))
  ) {
    throw new TypeError('the URL is already presigned');
  }
  const expires = request.expires ?? 3600;
  if (!Number.isInteger(expires) || expires < 1 || expires > 604800) {
    throw new RangeError('expires must be a whole number of seconds from 1 to 604800 (7 days)');
  }
  const region = request.region ?? '';
  const service = request.service ?? 's3';
  const datetime = amzDatetime(request.now ?? Date.now());
  const { date, credentialScope, prefix } = scoped(scheme, datetime, region, service);
  let canonicalHeaders = `host:${host}\n`;
  let signedHeaders = 'host';
  let encodedHeaders = 'host';
  if (signHeaders !== undefined) {
    const list = ['host', host];
    for (const name of Object.keys(signHeaders)) {
      insert(
        list,
        signHeaderName(name, /** @type {string} */ (signHeaders[name])),
        headerValue(signHeaders[name]),
      );
    }
    ({ canonicalHeaders, signedHeaders } = headerLines(list));
    encodedHeaders = encodeQueryPart(signedHeaders);
  }
  const start = `X-Amz-Algorithm=${scheme.algorithm}&X-Amz-Credential=${encodeCredential(credentials.accessKeyId, credentialScope)}&X-Amz-Date=${datetime}&X-Amz-Expires=${expires}`;
  const signed = `&X-Amz-SignedHeaders=${encodedHeaders}`;
  const token = credentials.sessionToken
    ? `&X-Amz-Security-Token=${encodeToken(credentials.sessionToken)}`
    : '';
  const query = `${search.length > 1 ? search + '&' : '?'}${start}${signed}${token}${extra}`;
  const hash = service === 's3' || request.unsignedPayload ? 'UNSIGNED-PAYLOAD' : payloadHash;
  const canonicalRequest = `${method}\n${canonicalPath(service, pathname)}\n${mergeQuery(search, start + extra + token + signed)}\n${canonicalHeaders}\n${signedHeaders}\n${hash}`;
  return {
    canonicalRequest,
    datetime,
    date,
    region,
    service,
    credentialScope,
    prefix,
    algorithm: scheme.algorithm,
    base: `${protocol}//${host}${pathname}`,
    query,
  };
}

/**
 * The URL to hand out: the original URL with the authentication query parameters and the signature appended.
 * @param {{ base: string, query: string }} prepared
 * @param {string} signature
 */
export const presignedUrl = (prepared, signature) =>
  `${prepared.base}${prepared.query}&X-Amz-Signature=${signature}`;

/**
 * @param {import('./base.js').Primitives} primitives
 * @returns {(request: import('./base.js').SignRequest, credentials: import('./base.js').Credentials) => string}
 */
export function createPresigner({ hexHash, hmacHex, getSigningKey }) {
  return function presign(request, credentials) {
    const prepared = preparePresign(request, credentials, payloadHashOf(request, hexHash));
    return presignedUrl(
      prepared,
      hmacHex(
        getSigningKey(
          credentials.secretAccessKey,
          prepared.date,
          prepared.region,
          prepared.service,
        ),
        prepared.prefix,
        hexHash(prepared.canonicalRequest),
      ),
    );
  };
}
