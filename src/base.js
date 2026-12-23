// AWS Signature Version 4, header based, for S3 and every other service (request.service, default 's3'). No imports: the hash and HMAC primitives come from the
// runtime entry. Presigned URLs, SigV4a and streamed bodies live in their own modules so a consumer only bundles what it imports.
// The canonical request follows the specification:
// - path:  S3 percent-decodes ('+' is a space) and encodes every byte but A-Z a-z 0-9 - . _ ~ and '/'; every other service normalises the path
//          (empty segments dropped, '.' and '..' resolved) and encodes it a second time.
// - query: split on '&', decode each name and value, encode every byte but A-Z a-z 0-9 - . _ ~, sort by name then value, valueless names get "name=".
// - headers: lowercase names, trimmed values with runs of spaces and tabs collapsed, sorted by name.
// The request (including its URL) is never modified.

export const emptyBodyHash = 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855';

/**
 * @typedef {Object} Scheme
 * @property {string} algorithm
 * @property {(date: string, region: string, service: string) => string} scope
 */

/**
 * The scheme of a signature: its algorithm name and how the credential scope is written. SigV4a (v4a.js) has its own.
 * @type {Scheme}
 */
export const symmetric = {
  algorithm: 'AWS4-HMAC-SHA256',
  scope: (date, region, service) => `${date}/${region}/${service}/aws4_request`,
};

const reSafePath = /^[A-Za-z0-9\-._~/]*$/;
const rePlainSegments = /^(?:\/[A-Za-z0-9\-_~][A-Za-z0-9\-._~]*)*\/?$/; // no empty segment and none that starts with a dot
const reSafeQuery = /^[A-Za-z0-9\-._~=&]*$/;
const reSpaces = /[ \t]+/g;
const reDirty = /[\t\r\n]| {2}/;

// ASCII code -> what it is written as in a canonical path / query. url.pathname and url.search are always ASCII (the URL parser percent-encodes everything else).
// Built on first use, so importing this module costs nothing.
/** @type {string[] | undefined} */
let pathTable;
/** @type {string[] | undefined} */
let queryTable;
function tables() {
  if (pathTable !== undefined) {
    return;
  }
  pathTable = new Array(256);
  queryTable = new Array(256);
  for (let b = 0; b < 256; b++) {
    const c = String.fromCharCode(b);
    const unreserved = /[A-Za-z0-9\-._~]/.test(c);
    const escaped = (b < 16 ? '%0' : '%') + b.toString(16).toUpperCase();
    pathTable[b] = unreserved || c === '/' ? c : escaped;
    queryTable[b] = unreserved ? c : escaped;
  }
}

/** @param {number} code */
function hexValue(code) {
  if (code >= 48 && code <= 57) {
    return code - 48;
  } // 0-9
  if (code >= 65 && code <= 70) {
    return code - 55;
  } // A-F
  if (code >= 97 && code <= 102) {
    return code - 87;
  } // a-f
  return -1;
}

// Decodes %XX escapes to bytes (a '%' that does not start an escape is the byte 0x25) and encodes each byte with the table; '+' is a space.
// Runs of characters that are already canonical are copied as one piece.
/**
 * @param {string} string
 * @param {string[]} table
 */
function canonicalEncode(string, table) {
  let out = '';
  let start = 0;
  for (let i = 0; i < string.length; i++) {
    const code = string.charCodeAt(i);
    const same = /** @type {string} */ (table[code]);
    if (same.length === 1) {
      continue;
    }
    out += string.slice(start, i);
    if (code === 37) {
      const hi = hexValue(string.charCodeAt(i + 1));
      const lo = hexValue(string.charCodeAt(i + 2));
      if (hi >= 0 && lo >= 0) {
        out += table[(hi << 4) | lo];
        i += 2;
      } else {
        out += '%25';
      }
    } else {
      out += code === 43 ? '%20' : same;
    }
    start = i + 1;
  }
  return start === 0 ? string : out + string.slice(start);
}

/** @param {string} pathname */
function canonicalPathGeneral(pathname) {
  if (rePlainSegments.test(pathname)) {
    return pathname === '' ? '/' : pathname; // nothing to resolve or encode
  }
  const parts = pathname.split('/');
  const kept = [];
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    if (part === '' || part === '.') {
      continue;
    }
    if (part === '..') {
      kept.pop();
    } else {
      kept.push(part);
    }
  }
  const path =
    (pathname.startsWith('/') ? '/' : '') +
    kept.join('/') +
    (pathname.endsWith('/') && kept.length > 0 ? '/' : '');
  if (reSafePath.test(path)) {
    return path === '' ? '/' : path;
  }
  tables();
  let out = '';
  for (let i = 0; i < path.length; i++) {
    out += /** @type {string[]} */ (pathTable)[path.charCodeAt(i)];
  }
  return out;
}

/** @param {string} pathname */
function canonicalPathS3(pathname) {
  if (reSafePath.test(pathname)) {
    return pathname === '' ? '/' : pathname;
  }
  tables();
  return canonicalEncode(pathname, /** @type {string[]} */ (pathTable));
}

/**
 * The canonical path for a service.
 * @param {string} service
 * @param {string} pathname
 */
export const canonicalPath = (service, pathname) =>
  service === 's3' ? canonicalPathS3(pathname) : canonicalPathGeneral(pathname);

/**
 * @param {[string, string]} a
 * @param {[string, string]} b
 */
function comparePairs(a, b) {
  return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0;
}

/** @param {string} search - url.search, which is '' or starts with '?' */
export function canonicalQuery(search) {
  if (search.length < 2) {
    return '';
  }
  const query = search.slice(1);
  const simple = reSafeQuery.test(query);
  if (simple) {
    // Plain characters, one '=' per parameter, names in order and all different: the canonical query is the query. Anything else is left to the general
    // code below.
    let previousName = '';
    let start = 0;
    let eq = query.indexOf('=');
    while (eq > start) {
      const name = query.slice(start, eq);
      const end = query.indexOf('&', start);
      if (name <= previousName || (end !== -1 && end < eq)) {
        break;
      }
      eq = query.indexOf('=', eq + 1);
      if (end === -1) {
        if (eq === -1) {
          return query;
        }
        break;
      }
      if (eq !== -1 && eq < end) {
        break;
      }
      previousName = name;
      start = end + 1;
    }
  }
  tables();
  /** @type {[string, string][]} */
  const pairs = [];
  for (const part of query.split('&')) {
    if (part === '') {
      continue;
    }
    const eq = part.indexOf('=');
    const rawName = eq === -1 ? part : part.slice(0, eq);
    const rawValue = eq === -1 ? '' : part.slice(eq + 1);
    // a '=' inside a value must be encoded, so the plain-characters shortcut applies only to values without one
    pairs.push(
      simple && !rawValue.includes('=')
        ? [rawName, rawValue]
        : [
            canonicalEncode(rawName, /** @type {string[]} */ (queryTable)),
            canonicalEncode(rawValue, /** @type {string[]} */ (queryTable)),
          ],
    );
  }
  if (pairs.length > 1) {
    pairs.sort(comparePairs);
  }
  let out = '';
  for (let i = 0; i < pairs.length; i++) {
    out +=
      (i === 0 ? '' : '&') +
      /** @type {[string, string]} */ (pairs[i])[0] +
      '=' +
      /** @type {[string, string]} */ (pairs[i])[1];
  }
  return out;
}

/**
 * Inserts into a name-ordered list of name, value, name, value..., replacing the value of an entry with the same name.
 * @param {string[]} list
 * @param {string} name
 * @param {string} value
 */
export function insert(list, name, value) {
  let i = list.length;
  while (i > 0 && /** @type {string} */ (list[i - 2]) > name) {
    i -= 2;
  }
  if (i > 0 && list[i - 2] === name) {
    list[i - 1] = value;
    return;
  }
  for (let j = list.length; j > i; j -= 2) {
    list[j] = /** @type {string} */ (list[j - 2]);
    list[j + 1] = /** @type {string} */ (list[j - 1]);
  }
  list[i] = name;
  list[i + 1] = value;
}

/**
 * The canonical headers, one `name:value` line each, and the list of their names, from such a list. It is not empty.
 * @param {string[]} list
 */
export function headerLines(list) {
  let signedHeaders = /** @type {string} */ (list[0]);
  let canonicalHeaders = signedHeaders + ':' + list[1] + '\n';
  for (let i = 2; i < list.length; i += 2) {
    canonicalHeaders += list[i] + ':' + list[i + 1] + '\n';
    signedHeaders += ';' + list[i];
  }
  return { canonicalHeaders, signedHeaders };
}

/**
 * Refuses a Headers object or a Map: it has no properties of its own, so none of its headers would be signed.
 * @template {Record<string, string> | undefined} T
 * @param {T} headers
 * @returns {T}
 */
export function plainHeaders(headers) {
  if (typeof headers?.entries === 'function') {
    throw new TypeError('headers must be a plain object: Object.fromEntries(headers)');
  }
  return headers;
}

/**
 * Refuses a signHeaders entry that cannot be signed as given: x-amz-date and authorization are set by the signer, `__proto__` cannot be a property of the
 * returned headers, undefined would be signed as that word, and a line break in a name would start another canonical header line. Returns the lowercase
 * name. headerValue refuses a line break in the value.
 * @param {string} name
 * @param {string | undefined} value
 */
export function signHeaderName(name, value) {
  const lowerName = name.toLowerCase();
  if (lowerName === 'x-amz-date' || lowerName === 'authorization' || lowerName === '__proto__') {
    throw new TypeError(`signHeaders cannot contain ${lowerName}`);
  }
  if (value === undefined) {
    throw new TypeError(`signHeaders ${lowerName} is undefined`);
  }
  if (/[\r\n]/.test(name)) {
    throw new TypeError(`signHeaders ${JSON.stringify(name)} has a line break in its name`);
  }
  return lowerName;
}

/**
 * A header value as it is signed: trimmed, runs of spaces and tabs collapsed. A line break is refused. One test sends the usual value past both.
 * @param {string} name - for the error
 * @param {unknown} value
 */
export const headerValue = (name, value) => {
  const text = String(value);
  if (!reDirty.test(text)) {
    return text.trim();
  }
  if (/[\r\n]/.test(text)) {
    throw new TypeError(`signHeaders ${name} has a line break in its value`);
  }
  return text.trim().replace(reSpaces, ' ');
};

// 20130524T000000Z, recomputed only when the second changes
let lastSecond = NaN;
let lastDatetime = '';
/** @param {number} now - milliseconds since the epoch */
export function amzDatetime(now) {
  const second = Math.floor(now / 1000);
  if (second !== lastSecond) {
    const iso = new Date(second * 1000).toISOString(); // 2013-05-24T00:00:00.000Z
    lastDatetime =
      iso.slice(0, 4) +
      iso.slice(5, 7) +
      iso.slice(8, 10) +
      'T' +
      iso.slice(11, 13) +
      iso.slice(14, 16) +
      iso.slice(17, 19) +
      'Z';
    lastSecond = second;
  }
  return lastDatetime;
}

/**
 * What stays the same between the signatures of one second, region and service: the date, the credential scope, and the text around the hashes of the
 * string to sign and of the usual S3 canonical request.
 * @typedef {{ date: string, credentialScope: string, prefix: string, s3Tail: string }} Scoped
 */
/** @type {Scheme | undefined} */
let lastScheme;
let lastScopeDatetime = '';
let lastScopeRegion = '';
let lastScopeService = '';
/** @type {Scoped} */
let lastScoped;
/**
 * The last one is kept, because building these strings takes about a tenth of a signature's time.
 * @param {Scheme} scheme
 * @param {string} datetime
 * @param {string} region
 * @param {string} service
 */
export function scoped(scheme, datetime, region, service) {
  if (
    datetime !== lastScopeDatetime ||
    region !== lastScopeRegion ||
    service !== lastScopeService ||
    scheme !== lastScheme
  ) {
    const date = datetime.slice(0, 8);
    const credentialScope = scheme.scope(date, region, service);
    lastScoped = {
      date,
      credentialScope,
      prefix: `${scheme.algorithm}\n${datetime}\n${credentialScope}\n`,
      s3Tail: `\nx-amz-date:${datetime}\n\nhost;x-amz-content-sha256;x-amz-date\n`,
    };
    lastScheme = scheme;
    lastScopeDatetime = datetime;
    lastScopeRegion = region;
    lastScopeService = service;
  }
  return lastScoped;
}

/**
 * The host to sign. A URL given as text has none, and would be signed as 'undefined'.
 * @param {URL} url
 */
export function hostOf(url) {
  const { host } = /** @type {{ host?: string }} */ (url);
  if (host === undefined) {
    throw new TypeError("request.url must be a URL object: new URL('https://...')");
  }
  return host;
}

/**
 * Refuses a missing key, or a secret key with a line break (as read from a file), which would give a signature that no service accepts. The secret key is
 * checked where a signing key is looked up, not on every call.
 * @param {string} key
 * @param {'accessKeyId' | 'secretAccessKey'} name
 */
export function requireKey(key, name) {
  if (!key) {
    throw new TypeError(`credentials.${name} is missing`);
  }
  if (name === 'secretAccessKey' && /[\r\n]/.test(key)) {
    throw new TypeError('credentials.secretAccessKey has a line break in it');
  }
}

/**
 * @typedef {Object} SignRequest
 * @property {string} method - GET, HEAD, PUT, POST, DELETE; any case, signed in upper case (as botocore does)
 * @property {URL} url
 * @property {string} [service] - default 's3'
 * @property {string} [region] - for example us-west-2; the default is empty, which Cloudflare R2 takes as auto and AWS refuses
 * @property {string | Uint8Array} [body] - hashed into x-amz-content-sha256; an empty or missing body is the hash of an empty string
 * @property {boolean} [unsignedPayload] - send UNSIGNED-PAYLOAD as x-amz-content-sha256 instead of hashing the body
 * @property {Record<string, string>} [signHeaders] - extra headers to sign and return; names are lowercased in the result
 * @property {number} [now] - signing time in milliseconds since the epoch; defaults to the current time
 * @property {number} [expires] - presigned URLs: lifetime in seconds, default 3600
 * @property {string} [regionSet] - SigV4a: the regions the signature is valid for, 'us-east-1,us-west-2' or '*'
 */

/** @typedef {SignRequest & { regionSet: string }} SignRequestV4a A SigV4a request requires a region set, for example 'us-east-1,us-west-2' or '*'. */

/**
 * @typedef {Object} Credentials
 * @property {string} accessKeyId
 * @property {string} secretAccessKey
 * @property {string} [sessionToken] - temporary credentials: signed and returned as x-amz-security-token
 */

/** @typedef {Record<string, string>} AuthHeaders */
// The optional key distinguishes inferred types while accepting plain records. It is never sent.
// A colon cannot occur in an HTTP header name.
/** @typedef {AuthHeaders & { readonly 'sigflint:algorithm'?: 'SigV4' }} SigV4Headers */
/** @typedef {AuthHeaders & { readonly 'sigflint:algorithm'?: 'SigV4a' }} SigV4aHeaders */

/**
 * @typedef {Object} Primitives
 * @property {(data: string | Uint8Array) => string} hexHash - SHA-256 as lowercase hex
 * @property {(key: string | Uint8Array, data: string) => Uint8Array} hmac - HMAC-SHA-256 as bytes
 * @property {(key: Uint8Array, prefix: string, rest: string) => string} hmacHex - HMAC-SHA-256 of prefix + rest as lowercase hex. The prefix ends in a line
 *   break and is the part that repeats from call to call, so an entry can keep it hashed or written.
 * @property {ReturnType<typeof createKeys>} getSigningKey - the entry's one signing-key cache, shared by every symmetric signer
 */

/**
 * The payload hash for x-amz-content-sha256. The hash function may return a promise, which is then the result.
 * @template {string | Promise<string>} H
 * @param {SignRequest} request
 * @param {(data: string | Uint8Array) => H} hexHash
 * @returns {string | H}
 */
export function payloadHashOf(request, hexHash) {
  const body = request.body ?? '';
  return request.unsignedPayload
    ? 'UNSIGNED-PAYLOAD'
    : body.length === 0
      ? emptyBodyHash
      : hexHash(body);
}

/**
 * Everything up to the hashing: the headers to return, the canonical request and the credential scope.
 * @param {SignRequest} request
 * @param {Credentials} credentials
 * @param {string} payloadHash
 * @param {Scheme} [scheme]
 */
export function prepare(request, credentials, payloadHash, scheme = symmetric) {
  const { url, signHeaders } = request;
  const method = request.method.toUpperCase(); // 'get' is signed as GET, which is what fetch sends and what botocore signs
  const region = request.region ?? '';
  const service = request.service ?? 's3';
  // S3 always sends x-amz-content-sha256; other services only when the payload is unsigned
  const withHash = service === 's3' || request.unsignedPayload === true;
  const host = hostOf(url);
  requireKey(credentials.accessKeyId, 'accessKeyId');
  const sessionToken = credentials.sessionToken;
  const datetime = amzDatetime(request.now ?? Date.now());
  const { date, credentialScope, prefix, s3Tail } = scoped(scheme, datetime, region, service);

  /** @type {AuthHeaders} */
  const headers = withHash
    ? { 'x-amz-date': datetime, 'x-amz-content-sha256': payloadHash }
    : { 'x-amz-date': datetime }; // as returned

  const extraNames = signHeaders === undefined ? [] : Object.keys(plainHeaders(signHeaders));
  let canonicalRequest = `${method}\n${canonicalPath(service, url.pathname)}\n${canonicalQuery(url.search)}\n`;
  let signedHeaders;
  if (extraNames.length === 0 && !sessionToken) {
    // the usual request: only the headers that are always signed, already in sorted order
    canonicalRequest += withHash
      ? `host:${host}\nx-amz-content-sha256:${payloadHash}${s3Tail}${payloadHash}`
      : `host:${host}\nx-amz-date:${datetime}\n\nhost;x-amz-date\n${payloadHash}`;
    signedHeaders = withHash ? 'host;x-amz-content-sha256;x-amz-date' : 'host;x-amz-date';
  } else {
    // the headers that are always signed, in name order; the session token and the extra headers are inserted among them,
    // and one named like an earlier one replaces it
    const list = withHash
      ? ['host', host, 'x-amz-content-sha256', payloadHash, 'x-amz-date', datetime]
      : ['host', host, 'x-amz-date', datetime];
    if (sessionToken) {
      headers['x-amz-security-token'] = sessionToken;
      insert(list, 'x-amz-security-token', sessionToken.trim());
    }
    for (const name of extraNames) {
      const value = /** @type {string} */ (
        /** @type {Record<string, string>} */ (signHeaders)[name]
      );
      const lowerName = signHeaderName(name, value);
      const signedValue = headerValue(lowerName, value);
      headers[lowerName] = value;
      insert(list, lowerName, signedValue);
      if (lowerName === 'x-amz-content-sha256') {
        payloadHash = signedValue;
      } // a caller-supplied one replaces the computed one
    }
    const lines = headerLines(list);
    signedHeaders = lines.signedHeaders;
    canonicalRequest += `${lines.canonicalHeaders}\n${signedHeaders}\n${payloadHash}`;
  }

  return {
    headers,
    canonicalRequest,
    datetime,
    date,
    region,
    service,
    credentialScope,
    prefix,
    signedHeaders,
    algorithm: scheme.algorithm,
  };
}

/**
 * @param {{ prefix: string }} prepared
 * @param {string} canonicalRequestHash
 */
export const stringToSign = (prepared, canonicalRequestHash) =>
  prepared.prefix + canonicalRequestHash;

/**
 * Adds the authorization header to the headers to return.
 * @param {ReturnType<typeof prepare>} prepared
 * @param {string} accessKeyId
 * @param {string} signature
 */
export function authorize(prepared, accessKeyId, signature) {
  prepared.headers.authorization = `${prepared.algorithm} Credential=${accessKeyId}/${prepared.credentialScope}, SignedHeaders=${prepared.signedHeaders}, Signature=${signature}`;
  return prepared.headers;
}

/**
 * Adds a derived key to a cache of at most 1,000; the oldest makes room.
 * @template K
 * @param {Map<string, K>} cache
 * @param {string} id
 * @param {K} key
 */
export function remember(cache, id, key) {
  if (cache.size >= 1000) {
    cache.delete(/** @type {string} */ (cache.keys().next().value));
  }
  cache.set(id, key);
}

/**
 * @param {(key: string | Uint8Array, data: string) => Uint8Array} hmac
 * @returns {(secretAccessKey: string, date: string, region: string, service: string) => Uint8Array}
 */
export function createKeys(hmac) {
  /** @type {Map<string, Uint8Array>} */
  const signingKeys = new Map();

  // the key used last is checked first, which skips building the lookup string on repeated calls
  /** @type {string | undefined} */
  let lastSecret;
  /** @type {string | undefined} */
  let lastDate;
  /** @type {string | undefined} */
  let lastRegion;
  /** @type {string | undefined} */
  let lastService;
  /** @type {Uint8Array | undefined} */
  let lastKey;

  return function getSigningKey(secretAccessKey, date, region, service) {
    if (
      secretAccessKey === lastSecret &&
      date === lastDate &&
      region === lastRegion &&
      service === lastService
    ) {
      return /** @type {Uint8Array} */ (lastKey);
    }
    requireKey(secretAccessKey, 'secretAccessKey'); // a missing one is never kept as the last one, so it always gets here
    const cacheKey = `${date}\n${region}\n${service}\n${secretAccessKey}`; // a region or service cannot contain a line break, so two scopes never share a key
    let signingKey = signingKeys.get(cacheKey);
    if (signingKey === undefined) {
      signingKey = hmac(
        hmac(hmac(hmac('AWS4' + secretAccessKey, date), region), service),
        'aws4_request',
      );
      remember(signingKeys, cacheKey, signingKey);
    }
    lastSecret = secretAccessKey;
    lastDate = date;
    lastRegion = region;
    lastService = service;
    lastKey = signingKey;
    return signingKey;
  };
}

/**
 * @param {Primitives} primitives
 * @returns {(request: SignRequest, credentials: Credentials) => SigV4Headers}
 */
export function createSigner({ hexHash, hmacHex, getSigningKey }) {
  return function getAuthHeaders(request, credentials) {
    const prepared = prepare(request, credentials, payloadHashOf(request, hexHash));
    return authorize(
      prepared,
      credentials.accessKeyId,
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
