# Sign a first request

In a few minutes you read a file from a bucket with nothing but `fetch` and a signature. You need a bucket with a file in
it, and an access key that may read that file.

## 1. Set your keys

Keep keys out of your code. In the terminal you will use:

```sh
export AWS_ACCESS_KEY_ID='your access key id'
export AWS_SECRET_ACCESS_KEY='your secret access key'
```

Temporary credentials also have a third value. Set it as `AWS_SESSION_TOKEN`.

## 2. Write the request

Save this as `read.mjs` in a folder where you [installed Sigflint](../README.md#install):

```js
import { getAuthHeaders } from 'sigflint';

const region = 'us-east-1';
const url = new URL('https://my-bucket.s3.us-east-1.amazonaws.com/hello.txt');

const credentials = {
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  sessionToken: process.env.AWS_SESSION_TOKEN,
};

const headers = await getAuthHeaders({ method: 'GET', url, region }, credentials);

const response = await fetch(url, { headers });
console.log(response.status);
console.log(await response.text());
```

Put your own bucket, file and region in it. The address and the region must belong together:

| Service           | Address                                                         | Region                             |
| ----------------- | --------------------------------------------------------------- | ---------------------------------- |
| AWS S3            | `https://<bucket>.s3.<region>.amazonaws.com/<file>`             | The bucket's own, such as `eu-west-1` |
| Cloudflare R2     | `https://<account id>.r2.cloudflarestorage.com/<bucket>/<file>` | `auto`                             |
| Another S3 server | `https://<server>/<bucket>/<file>`                              | The one its documentation gives    |

## 3. Run it

```sh
node read.mjs    # or: bun run read.mjs
```

You see `200` and the content of the file. Any other number comes with a short XML text that names the problem; look it
up in [Troubleshooting](troubleshooting.md).

## What happened

`getAuthHeaders` sent nothing. It returned headers for you to send:

```js
{
  'x-amz-date': '20261224T230505Z',
  'x-amz-content-sha256': 'e3b0c442…',
  authorization: 'AWS4-HMAC-SHA256 Credential=…/20261224/us-east-1/s3/aws4_request, SignedHeaders=…, Signature=…',
}
```

The signature covers the method, the address, these headers and the body. If one of them changes after signing, the
service refuses the request. So sign last, and send exactly what you signed.

## Give someone a link instead

A presigned URL carries the signature in the address, so a browser can open it without your keys:

```js
import { presign } from 'sigflint';

const link = await presign({ method: 'GET', url, region, expires: 900 }, credentials); // works for 15 minutes
console.log(link);
```

Add this to the end of `read.mjs`; it uses the same `url`, `region` and `credentials`. Anyone who has the link can use it until it expires.

## Next

- [Upload a file](../README.md#usage), or sign a request to [another AWS service](guide.md#other-services).
- Keep the `await`, even where it seems to work without: [why](guide.md#always-await).
