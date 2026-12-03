'use client';

import { useEffect, useState } from 'react';

import { isChainConfigured, readDailyRoot } from '../utils/soroban';

export interface UseDailyRootResult {
  root: string | null;
  isLoading: boolean;
  error: string | null;
}

// In-memory cache for daily roots to avoid redundant RPC queries
const rootCache = new Map<string, string>();

/**
 * Reads the anchored Merkle root for a given batch date from the Soroban
 * contract.
 *
 * There is deliberately no offline fallback: a made up root would verify a
 * tampered record just as happily as a real one.
 *
 * @param batchDate - Date in 'YYYY-MM-DD' format (e.g. '2026-09-09')
 */
export function useDailyRoot(batchDate: string | null): UseDailyRootResult {
  const [root, setRoot] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!batchDate) {
      setRoot(null);
      setIsLoading(false);
      return;
    }

    if (rootCache.has(batchDate)) {
      setRoot(rootCache.get(batchDate)!);
      setIsLoading(false);
      return;
    }

    if (!isChainConfigured()) {
      setRoot(null);
      setError('NEXT_PUBLIC_CONTRACT_ID is not set, so no anchored root can be read');
      setIsLoading(false);
      return;
    }

    let active = true;
    setIsLoading(true);
    setError(null);

    readDailyRoot(batchDate)
      .then((value) => {
        if (!active) return;
        if (value) {
          rootCache.set(batchDate, value);
        }
        setRoot(value);
        setIsLoading(false);
      })
      .catch((cause: unknown) => {
        if (!active) return;
        setRoot(null);
        setError(cause instanceof Error ? cause.message : 'reading the anchored root failed');
        setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [batchDate]);

  return { root, isLoading, error };
}
