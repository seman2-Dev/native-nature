"use client";

import { useSyncExternalStore } from "react";
import { getSnapshot, subscribe, type Collection } from "@/lib/collection-store";

/** null on the server and during hydration, so both render the same markup. */
export const useCollection = (): Collection | null => useSyncExternalStore(subscribe, getSnapshot, () => null);
