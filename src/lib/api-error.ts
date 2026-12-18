import axios from "axios";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function getApiErrorMessage(error: unknown): string {
  if (!axios.isAxiosError(error)) {
    return error instanceof Error ? error.message : "Something went wrong.";
  }

  const body: unknown = error.response?.data;

  if (isRecord(body)) {
    if (typeof body.message === "string" && body.message.trim()) {
      return body.message;
    }

    if (typeof body.errorMessage === "string" && body.errorMessage.trim()) {
      return body.errorMessage;
    }
  }

  const status = error.response?.status;

  if (status === undefined) {
    return "Unable to reach the service. Check your connection and try again.";
  }

  if (status === 401) {
    return "Your session has expired. Please sign in again.";
  }

  if (status === 403) {
    return "You do not have permission to perform this action.";
  }

  if (status === 404) {
    return "The requested resource could not be found.";
  }

  if (status >= 500) {
    return "The service encountered an error. Please try again.";
  }

  return "The request could not be completed.";
}
