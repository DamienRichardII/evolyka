/** Petit store persistant (localStorage) compatible useSyncExternalStore, sans flash d'hydratation. */
export interface PersistedStore<T> {
  subscribe: (cb: () => void) => () => void;
  getSnapshot: () => T;
  getServerSnapshot: () => T;
  set: (next: T) => void;
}

export function createPersistedStore<T>(key: string, initial: T, validate: (raw: unknown) => T): PersistedStore<T> {
  let cache = initial;
  let loaded = false;
  const subs = new Set<() => void>();

  const load = () => {
    if (loaded || typeof window === "undefined") return;
    loaded = true;
    try {
      const raw = window.localStorage.getItem(key);
      if (raw) cache = validate(JSON.parse(raw));
    } catch {
      cache = initial;
    }
  };

  return {
    subscribe(cb) {
      subs.add(cb);
      const onStorage = (e: StorageEvent) => {
        if (e.key !== key) return;
        loaded = false;
        load();
        subs.forEach((s) => s());
      };
      window.addEventListener("storage", onStorage);
      return () => {
        subs.delete(cb);
        window.removeEventListener("storage", onStorage);
      };
    },
    getSnapshot() {
      load();
      return cache;
    },
    getServerSnapshot: () => initial,
    set(next) {
      cache = next;
      try {
        window.localStorage.setItem(key, JSON.stringify(next));
      } catch {
        /* stockage indisponible : l'état reste en mémoire */
      }
      subs.forEach((s) => s());
    },
  };
}
