import { getCatalogItem } from "@/lib/catalog";

/**
 * The saved collection. Only content keys such as "species:komodo-dragon" are kept,
 * as {"version":1,"items":[...]}. Nothing about the reader is stored.
 */
export const STORAGE_KEY = "native-nature:collection";

export interface Collection {
  keys: readonly string[];
  /** Stored data was unreadable or held entries that no longer exist. */
  damaged: boolean;
}

export function parseCollection(raw: string | null): Collection {
  if (raw === null) return { keys: [], damaged: false };
  try {
    const data: unknown = JSON.parse(raw);
    if (typeof data !== "object" || data === null || (data as { version?: unknown }).version !== 1) return { keys: [], damaged: true };
    const items = (data as { items?: unknown }).items;
    if (!Array.isArray(items)) return { keys: [], damaged: true };
    const keys = [...new Set(items.filter((k): k is string => typeof k === "string" && getCatalogItem(k) !== undefined))];
    return { keys, damaged: keys.length !== items.length };
  } catch {
    return { keys: [], damaged: true };
  }
}

const listeners = new Set<() => void>();
/** Used when the browser refuses storage, so saving still works until the tab closes. */
let memory: string | null = null;
let useMemory = false;
let cache: { raw: string | null; value: Collection } | undefined;

function readRaw(): string | null {
  if (useMemory) return memory;
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    useMemory = true;
    return memory;
  }
}

export function getSnapshot(): Collection {
  const raw = readRaw();
  if (!cache || cache.raw !== raw) cache = { raw, value: parseCollection(raw) };
  return cache.value;
}

export function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

/** Returns false when the change could not be written to this device. */
function write(keys: readonly string[]): boolean {
  const raw = JSON.stringify({ version: 1, items: [...new Set(keys)] });
  let stored = !useMemory;
  if (stored) {
    try {
      window.localStorage.setItem(STORAGE_KEY, raw);
    } catch {
      stored = false;
      useMemory = true;
    }
  }
  if (!stored) memory = raw;
  listeners.forEach((listener) => listener());
  return stored;
}

export function toggleSaved(key: string): boolean {
  const { keys } = getSnapshot();
  return write(keys.includes(key) ? keys.filter((k) => k !== key) : [...keys, key]);
}
export const removeSaved = (key: string) => write(getSnapshot().keys.filter((k) => k !== key));
export const clearSaved = () => write([]);
