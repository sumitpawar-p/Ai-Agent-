"use client";
import { useCallback, useEffect, useState } from "react";

/** Minimal fetch hook with loading, error and reload. */
export function useData<T>(load: () => Promise<T>) {
  const [data, setData] = useState<T>();
  const [error, setError] = useState<string>();
  const reload = useCallback(
    () => load().then((d) => { setData(d); setError(undefined); }).catch((e: Error) => setError(e.message)),
    // `load` is a stable function from the api object
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );
  useEffect(() => { reload(); }, [reload]);
  return { data, error, reload };
}
