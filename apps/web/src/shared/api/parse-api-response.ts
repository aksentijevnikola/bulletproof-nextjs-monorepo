import { z } from "zod";

import { ApiError } from "./api-error";
import { httpStatus } from "./http-status";

export async function parseApiResponse<TSchema extends z.ZodType>(
  response: Response,
  schema?: TSchema,
): Promise<TSchema extends z.ZodType ? z.infer<TSchema> : unknown> {
  const payload =
    response.status === httpStatus.noContent ? undefined : await readResponsePayload(response);

  if (!response.ok) {
    throw new ApiError({
      status: response.status,
      message: getHttpErrorMessage(response.status),
      details: payload,
    });
  }

  if (!schema) {
    return payload as TSchema extends z.ZodType ? z.infer<TSchema> : unknown;
  }

  try {
    return schema.parse(payload) as TSchema extends z.ZodType ? z.infer<TSchema> : unknown;
  } catch (error) {
    if (error instanceof z.ZodError) {
      throw new ApiError({
        status: httpStatus.internalServerError,
        message: "API response validation failed.",
        code: "response_validation_failed",
        details: error.issues,
      });
    }

    throw error;
  }
}

async function readResponsePayload(response: Response) {
  const text = await response.text();

  if (!text) {
    return undefined;
  }

  try {
    return JSON.parse(text) as unknown;
  } catch (error) {
    if (!response.ok) {
      return text;
    }

    throw new ApiError({
      status: httpStatus.badGateway,
      message: "API response was not valid JSON.",
      code: "invalid_json",
      details: error instanceof Error ? error.message : error,
    });
  }
}

function getHttpErrorMessage(status: number) {
  if (status >= httpStatus.internalServerError) {
    return "The service is temporarily unavailable. Please try again.";
  }

  switch (status) {
    case 400:
      return "The request was invalid.";
    case 401:
      return "Sign in to continue.";
    case 403:
      return "You do not have permission to perform this action.";
    case 404:
      return "The requested resource was not found.";
    case 409:
      return "The request conflicts with the current resource state.";
    case 429:
      return "Too many requests. Please try again later.";
    default:
      return "The request could not be completed.";
  }
}
