import axios from "axios";
import { QueryClient } from "@tanstack/react-query";

export function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60_000,
        refetchOnWindowFocus: false,
        retry: (failureCount, error) => {
          if (
            axios.isAxiosError(error) &&
            [401, 403, 404].includes(error.response?.status ?? 0)
          ) {
            return false;
          }

          return failureCount < 1;
        },
      },
    },
  });
}
