import axios from "axios";

export function getErrorMessage(error: unknown, fallback: string): string {
  if (!axios.isAxiosError(error)) {
    return error instanceof Error ? error.message : fallback;
  }

  const data: unknown = error.response?.data;

  if (typeof data === "object" && data !== null) {
    for (const key of ["message", "error", "errorMessage"]) {
      const message = (data as Record<string, unknown>)[key];

      if (typeof message === "string" && message.trim()) {
        return message;
      }
    }
  }

  return error.message || fallback;
}
