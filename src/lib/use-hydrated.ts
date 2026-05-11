"use client";

import { useSyncExternalStore } from "react";

// Subscribe is a no-op — the value (`true` on the client, `false` on the server)
// only changes once, at hydration. This avoids the React `set-state-in-effect`
// anti-pattern while still giving us a client/server-aware boolean.
const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function useHydrated(): boolean {
  return useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
}
