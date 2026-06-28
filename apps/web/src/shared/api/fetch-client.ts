import type { z } from "zod";

import { parseApiResponse } from "./parse-api-response";

type JsonBody = { readonly [key: string]: JsonValue } | readonly JsonValue[];

type JsonValue =
  | { readonly [key: string]: JsonValue }
  | readonly JsonValue[]
  | boolean
  | null
  | number
  | string;

type FetchClientOptions<TSchema extends z.ZodType | undefined = undefined> = Omit<
  RequestInit,
  "body"
> & {
  body?: BodyInit | JsonBody;
  path: string;
  schema?: TSchema;
};

export async function fetchClient<TSchema extends z.ZodType>(
  options: FetchClientOptions<TSchema>,
): Promise<z.infer<TSchema>>;
export async function fetchClient(options: FetchClientOptions): Promise<unknown>;
export async function fetchClient<TSchema extends z.ZodType | undefined>({
  body,
  headers,
  path,
  schema,
  ...init
}: FetchClientOptions<TSchema>) {
  const requestHeaders = new Headers(headers);

  if (isJsonBody(body) && !requestHeaders.has("Content-Type")) {
    requestHeaders.set("Content-Type", "application/json");
  }

  const response = await fetch(path, {
    ...init,
    body: serializeBody(body),
    headers: requestHeaders,
  });

  return parseApiResponse(response, schema);
}

function serializeBody(body: BodyInit | JsonBody | undefined) {
  if (body === undefined || body === null) {
    return undefined;
  }

  if (isJsonBody(body)) {
    return JSON.stringify(body);
  }

  if (isBodyInit(body)) {
    return body;
  }

  throw new TypeError(
    "Unsupported request body. Use a native BodyInit value or a JSON object/array.",
  );
}

function isJsonBody(body: BodyInit | JsonBody | undefined): body is JsonBody {
  if (body === undefined || body === null) {
    return false;
  }

  if (Array.isArray(body)) {
    return true;
  }

  const prototype = Object.getPrototypeOf(body);

  return prototype === Object.prototype || prototype === null;
}

function isBodyInit(body: unknown): body is BodyInit {
  return (
    typeof body === "string" ||
    body instanceof ArrayBuffer ||
    ArrayBuffer.isView(body) ||
    (typeof Blob !== "undefined" && body instanceof Blob) ||
    (typeof FormData !== "undefined" && body instanceof FormData) ||
    (typeof ReadableStream !== "undefined" && body instanceof ReadableStream) ||
    (typeof URLSearchParams !== "undefined" && body instanceof URLSearchParams)
  );
}
