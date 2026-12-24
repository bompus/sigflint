# Troubleshooting

Two kinds of error look alike but have different causes. A `TypeError` or `RangeError` comes from Sigflint, before
anything is sent. An HTTP status such as `403` comes from the service, with a text that names the error.

```js
if (!response.ok) console.log(response.status, await response.text());
```

## Errors from the service

### `SignatureDoesNotMatch`

The service calculated another signature than the one you sent. Check in this order:

1. **The secret key.** Copy it again, whole, without a space at either end.
2. **The address.** Send the request to the same `url` you signed, with nothing added or removed, query included.
3. **The method.** A request signed as `GET` can't be sent as `PUT`.
4. **The headers.** Every header in `signHeaders` must arrive with the same value. A proxy, a framework or `fetch` itself
   may change one. Sign only the headers the service needs.
5. **The service and region.** For anything but S3, pass `service`, such as `service: 'dynamodb'`.
6. **A plus sign in a file name.** Write it as `%2B` ([how the path is read](guide.md#how-it-reads-the-url)).

### `XAmzContentSHA256Mismatch`

The body that arrived is not the body you signed. Pass the same text or `Uint8Array` as `body` to Sigflint and to `fetch`.
Sigflint can't hash a stream, a `Blob` or `FormData`: turn it into bytes first with
`new Uint8Array(await blob.arrayBuffer())`, or sign with `unsignedPayload: true`.

### `AuthorizationHeaderMalformed`, or a text that says the region is wrong

`region` is missing or is not the bucket's region. The text usually names the right one. For Cloudflare R2, use `auto`.

### `RequestTimeTooSkewed`

The clock of your computer is wrong. Turn on automatic time. If you pass `now`, it must be in milliseconds.

### `InvalidAccessKeyId`

The service doesn't know the access key ID. Check that it is complete, still active, and from the account you are calling.

### `ExpiredToken` or `InvalidToken`

Temporary credentials ran out, or their `sessionToken` is missing or belongs to other keys. Get new ones, and pass all
three values together.

### `AccessDenied`

The signature is right. The key isn't allowed to do this, or the presigned link has expired. Change the permissions of
the key, or make a new link.

### It works on the server but not in the browser

If the browser's console mentions CORS, the bucket must allow your site's address, the method and the headers you send.
That is a setting of the bucket. Never put a secret key into a web page: make a
[presigned URL](guide.md#presigned-urls) on your server and give that to the page.

## Errors from Sigflint

| Message                                               | What to do                                                                                    |
| ----------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `credentials.accessKeyId is missing`                  | The variable is not set where the program runs. Print whether it exists, not its value        |
| `credentials.secretAccessKey has a line break in it`  | It was read from a file with a line end. Add `.trim()`                                        |
| `request.url must be a URL object`                    | Pass `new URL('https://…')`, not text                                                         |
| `headers must be a plain object`                      | Pass `Object.fromEntries(headers)` instead of a `Headers` object                              |
| `signHeaders … is undefined`                          | Leave the header out when it has no value                                                     |
| `signHeaders cannot contain x-amz-date`               | Leave it out. Sigflint sets it; use `now` to choose the time                                  |
| `expires must be a whole number of seconds …`         | Use 1 to 604800, which is 7 days                                                              |
| `the URL is already presigned`                        | Presign the original address, not a link you made before                                      |

[Input it refuses](guide.md#input-it-refuses) has the full list.

## TypeScript says the headers might be a promise

Add `await`. In Workers and browsers the result really is a promise ([always `await`](guide.md#always-await)).

## Still stuck?

[Open an issue](https://github.com/bompus/sigflint/issues) with the method, the address without private names, the
service, the runtime and the error text. Never post your secret key, a session token or a presigned link that still works.
