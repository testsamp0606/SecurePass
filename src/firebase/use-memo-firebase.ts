'use client';

import { useMemo, DependencyList } from 'react';

/**
 * A utility hook to stabilize Firebase references or queries.
 * Use this to wrap the creation of collection() or doc() references.
 */
export function useMemoFirebase<T>(factory: () => T, deps: DependencyList): T {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(factory, deps);
}
