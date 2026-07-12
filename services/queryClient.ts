import { QueryClient } from '@tanstack/react-query';

/**
 * Single shared React Query client. Content will eventually be fetched
 * (or read from bundled JSON) through queries registered under
 * `services/`; defaults favor offline-friendly caching since content is
 * mostly static Bac curriculum material.
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 60, // 1 hour
      gcTime: 1000 * 60 * 60 * 24, // 24 hours
      retry: 1,
      refetchOnReconnect: false,
      refetchOnWindowFocus: false,
    },
  },
});
