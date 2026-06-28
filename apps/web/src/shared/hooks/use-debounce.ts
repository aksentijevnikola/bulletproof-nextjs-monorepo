"use client";

import { useEffect, useState } from "react";

export function useDebounce<TValue>(value: TValue, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timeout = globalThis.setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => globalThis.clearTimeout(timeout);
  }, [delay, value]);

  return debouncedValue;
}
