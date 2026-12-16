"use client";

import { useCallback, useEffect, useState } from "react";

export function useFocusManagement(length: number) {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabbableIndex = length === 0 ? -1 : Math.min(activeIndex, length - 1);

  useEffect(() => {
    if (length > 0 && activeIndex > length - 1) {
      setActiveIndex(length - 1);
    }
  }, [activeIndex, length]);

  const moveTo = useCallback(
    (index: number) => {
      if (index < 0 || index >= length) return;
      setActiveIndex(index);
    },
    [length],
  );

  return { activeIndex, tabbableIndex, moveTo };
}
