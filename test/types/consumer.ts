// Compiled (not run) by `bun run types`: checks that the published declarations accept the documented calls and reject wrong ones.
import {
  getAuthHeaders,
  presign,
  getAuthHeadersV4a,
  presignV4a,
  chunkSigner,
  eventSigner,
} from 'sigflint';
import {
  getAuthHeaders as getAuthHeadersWeb,
  presign as presignWeb,
  getAuthHeadersV4a as getAuthHeadersV4aWeb,
  presignV4a as presignV4aWeb,
  chunkSigner as chunkSignerWeb,
  eventSigner as eventSignerWeb,
} from 'sigflint/web';

const headers: Record<string, string> = await getAuthHeaders(
  {
    method: 'PUT',
    url: new URL('https://bucket.s3.us-east-1.amazonaws.com/key'),
    region: 'us-east-1',
    body: 'x',
    signHeaders: { 'x-amz-acl': 'private' },
    unsignedPayload: false,
    now: Date.now(),
  },
  { accessKeyId: 'id', secretAccessKey: 'secret', sessionToken: 'token' },
);
const auth: string = headers.authorization;
void auth;

void getAuthHeaders(
  // @ts-expect-error url must be a URL, not a string
  { method: 'GET', url: 'https://bucket.example.com/key' },
  { accessKeyId: 'id', secretAccessKey: 'secret' },
);
void getAuthHeaders(
  { method: 'GET', url: new URL('https://bucket.example.com/key') },
  // @ts-expect-error credentials need a secretAccessKey
  { accessKeyId: 'id' },
);
// @ts-expect-error the result may be a promise (on Workers), so it must be awaited before it is used as headers
const unawaited: Record<string, string> = getAuthHeaders(
  { method: 'GET', url: new URL('https://bucket.example.com/key') },
  { accessKeyId: 'id', secretAccessKey: 'secret' },
);
void unawaited;

// the WebCrypto entry returns a promise

const pending: Promise<Record<string, string>> = getAuthHeadersWeb(
  { method: 'GET', url: new URL('https://bucket.example.com/key') },
  { accessKeyId: 'id', secretAccessKey: 'secret' },
);
void pending;
// @ts-expect-error a promise is not the headers
const notHeaders: Record<string, string> = getAuthHeadersWeb(
  { method: 'GET', url: new URL('https://bucket.example.com/key') },
  { accessKeyId: 'id', secretAccessKey: 'secret' },
);
void notHeaders;

// the other signers

const credentials = { accessKeyId: 'id', secretAccessKey: 'secret' };
const request = {
  method: 'GET',
  url: new URL('https://sqs.us-east-1.amazonaws.com/'),
  service: 'sqs',
  region: 'us-east-1',
  expires: 60,
};
const link: string = await presign(request, credentials);
const allRegions = { ...request, regionSet: '*' };
const twoRegions = { ...request, regionSet: 'us-east-1,us-west-2' };
const multi = (await getAuthHeadersV4a(allRegions, credentials)) satisfies Record<string, string>;
const multiLink: string = await presignV4a(twoRegions, credentials);
const multiWeb = getAuthHeadersV4aWeb(allRegions, credentials) satisfies Promise<
  Record<string, string>
>;
const multiLinkWeb: Promise<string> = presignV4aWeb(twoRegions, credentials);
void [multi, multiLink, multiWeb, multiLinkWeb];
// @ts-expect-error SigV4a headers require a region set
void getAuthHeadersV4a(request, credentials);
// @ts-expect-error SigV4a presigning requires a region set
void presignV4a(request, credentials);
// @ts-expect-error WebCrypto SigV4a headers require a region set
void getAuthHeadersV4aWeb(request, credentials);
// @ts-expect-error WebCrypto SigV4a presigning requires a region set
void presignV4aWeb(request, credentials);

const webHeaders = await multiWeb;
// @ts-expect-error SigV4a headers cannot start a stream
chunkSigner(multi, credentials);
// @ts-expect-error SigV4a headers cannot start a stream
chunkSigner(webHeaders, credentials);
// @ts-expect-error SigV4a headers cannot start a stream
eventSigner(multi, credentials);
// @ts-expect-error SigV4a headers cannot start a stream
eventSigner(webHeaders, credentials);
// @ts-expect-error SigV4a headers cannot start a stream
chunkSignerWeb(multi, credentials);
// @ts-expect-error SigV4a headers cannot start a stream
chunkSignerWeb(webHeaders, credentials);
// @ts-expect-error SigV4a headers cannot start a stream
eventSignerWeb(multi, credentials);
// @ts-expect-error SigV4a headers cannot start a stream
eventSignerWeb(webHeaders, credentials);

const uploadHeaders = await getAuthHeaders(
  {
    method: 'PUT',
    url: new URL('https://bucket.s3.us-east-1.amazonaws.com/key'),
    region: 'us-east-1',
    signHeaders: {
      'content-encoding': 'aws-chunked',
      'x-amz-content-sha256': 'STREAMING-AWS4-HMAC-SHA256-PAYLOAD-TRAILER',
      'x-amz-decoded-content-length': '3',
      'x-amz-trailer': 'x-amz-checksum-crc32c',
    },
  },
  credentials,
);
const chunks = chunkSigner(uploadHeaders, credentials);
const frame: Uint8Array = await chunks.chunk(new Uint8Array(3));
const last: Uint8Array = await chunks.end({ 'x-amz-checksum-crc32c': 'YGSjeg==' });
const eventHeaders = await getAuthHeaders(
  {
    method: 'POST',
    url: new URL('https://transcribestreaming.us-east-1.amazonaws.com/stream-transcription'),
    service: 'transcribe',
    region: 'us-east-1',
  },
  credentials,
);
const event: Uint8Array = await eventSigner(eventHeaders, credentials).sign(
  new Uint8Array(3),
  Date.now(),
);
void [link, frame, last, event];
// @ts-expect-error the service must be a string
void presign({ ...request, service: 1 }, credentials);
// @ts-expect-error the trailers are a record of strings
void chunks.end({ 'x-amz-checksum-crc32c': 1 });

// the WebCrypto entry: presigned URLs are promises, and so are the chunk signer's methods
const pendingLink: Promise<string> = presignWeb(request, credentials);
const pendingFrame: Promise<Uint8Array> = chunkSignerWeb(uploadHeaders, credentials).chunk(
  new Uint8Array(3),
);
void [pendingLink, pendingFrame];
// @ts-expect-error a promise is not the link
const notLink: string = presignWeb(request, credentials);
void notLink;

// Callers may store signed headers in a plain record before starting a stream.
const storedUpload: Record<string, string> = uploadHeaders;
const storedEvent: Record<string, string> = eventHeaders;
chunkSigner(storedUpload, credentials);
chunkSignerWeb(storedUpload, credentials);
eventSigner(storedEvent, credentials);
eventSignerWeb(storedEvent, credentials);

void presign({ ...request, body: new Uint8Array(4) }, credentials);
// @ts-expect-error a stream cannot be hashed
void presign({ ...request, body: new Blob(['x']) }, credentials);
