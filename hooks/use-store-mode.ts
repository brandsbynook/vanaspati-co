"use client";

import { useCallback, useEffect, useState } from "react";
import { DEFAULT_STORE_MODE, STORE_MODE_STORAGE_KEY, isStoreMode, type StoreMode } from "@/lib/store-mode";

function syncModeToUrl(mode: StoreMode) {
  const url = new URL(window.location.href);
  url.searchParams.set("mode", mode);
  window.history.replaceState(window.history.state, "", url.toString());
}

export function useStoreMode() {
  const [mode, setModeState] = useState<StoreMode>(DEFAULT_STORE_MODE);

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("mode");
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(STORE_MODE_STORAGE_KEY);
    } catch {}

    const initial = isStoreMode(fromUrl) ? fromUrl : isStoreMode(stored) ? stored : DEFAULT_STORE_MODE;
    setModeState(initial);
    try {
      window.localStorage.setItem(STORE_MODE_STORAGE_KEY, initial);
    } catch {}
  }, []);

  const setMode = useCallback((next: StoreMode) => {
    setModeState(next);
    try {
      window.localStorage.setItem(STORE_MODE_STORAGE_KEY, next);
    } catch {}
    syncModeToUrl(next);
  }, []);

  return { mode, setMode };
}
