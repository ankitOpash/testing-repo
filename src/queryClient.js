import { QueryClient } from "@tanstack/react-query";

/**
 * TanStack Query ka single QueryClient — poori app mein cache / refetch yahi handle karta hai.
 * Docs: https://tanstack.com/query/latest/docs/framework/react/installation
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // staleTime: kitni der tak data "fresh" maana jaye (ms) — interview mein bol sakte ho caching ke liye
      staleTime: 60 * 1000,
      retry: 1,
    },
  },
});
