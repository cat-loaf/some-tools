import { load, type Store } from "@tauri-apps/plugin-store";
import { appDataDir, join } from "@tauri-apps/api/path";
import { create } from "zustand";
import { createJSONStorage, persist, type StateStorage } from "zustand/middleware";

export const STORE_FILE = "app-state.json";
export const STORE_KEY = "app-state";

export const IN_DEV = true;

export type Counter = {
  id: string;
  name: string;
  value: number;
};

export type ActiveTab = "settings" | "home" | "counters" | "auth" | string;

export type WindowSize = {
  width: number;
  height: number;
};

type PersistedAppState = {
  counters: Counter[];
  alwaysOnTop: boolean;
  activeTab: ActiveTab;
  windowSize: WindowSize | null;
};

type AppState = PersistedAppState & {
  hasHydrated: boolean;
  fileLoadStatus: "pending" | "loaded" | "failed";
  fileLoadFinishedAt: string | null;
  addCounter: () => void;
  setCounterValue: (id: string, value: number) => void;
  renameCounter: (id: string, name: string) => void;
  removeCounter: (id: string) => void;
  removeAllCounters: () => void;
  setAlwaysOnTop: (alwaysOnTop: boolean) => void;
  setActiveTab: (activeTab: ActiveTab) => void;
  setWindowSize: (windowSize: WindowSize) => void;
  setHasHydrated: (hasHydrated: boolean) => void;
  setFileLoadStatus: (
    status: "pending" | "loaded" | "failed",
    finishedAt: string | null,
  ) => void;
};

const createCounter = (index: number): Counter => ({
  id: crypto.randomUUID(),
  name: `Counter ${index}`,
  value: 0,
});

let storePromise: Promise<Store> | null = null;

const getTauriStore = () => {
  storePromise ??= load(STORE_FILE, {
    autoSave: true,
    defaults: {},
  });

  return storePromise;
};

const tauriStorage: StateStorage<Promise<void>> = {
  getItem: async (name) => {
    const store = await getTauriStore();
    const value = await store.get<string>(name);
    return typeof value === "string" ? value : null;
  },
  setItem: async (name, value) => {
    const store = await getTauriStore();
    await store.set(name, value);
    await store.save();
  },
  removeItem: async (name) => {
    const store = await getTauriStore();
    await store.delete(name);
    await store.save();
  },
};

const isTauriRuntime = () =>
  typeof window !== "undefined" && "__TAURI_INTERNALS__" in window;

const createAppStorage = (): StateStorage<Promise<void> | void> =>
  isTauriRuntime() ? tauriStorage : window.localStorage;

export const getAppStateStoreLocation = async () => {
  if (!isTauriRuntime()) {
    return `localStorage:${STORE_KEY}`;
  }

  return join(await appDataDir(), STORE_FILE);
};

export const getAppStateStoreContent = async () => {
  if (!isTauriRuntime()) {
    return window.localStorage.getItem(STORE_KEY) ?? "";
  }

  const store = await getTauriStore();
  const entries = await store.entries<unknown>();

  return JSON.stringify(Object.fromEntries(entries), null, 2);
};

export const useAppState = create<AppState>()(
  persist(
    (set) => ({
      counters: [],
      alwaysOnTop: true,
      activeTab: "home",
      windowSize: null,
      hasHydrated: false,
      fileLoadStatus: "pending",
      fileLoadFinishedAt: null,
      addCounter: () =>
        set((state) => ({
          counters: [...state.counters, createCounter(state.counters.length + 1)],
        })),
      setCounterValue: (id, value) =>
        set((state) => ({
          counters: state.counters.map((counter) =>
            counter.id === id ? { ...counter, value } : counter,
          ),
        })),
      renameCounter: (id, name) =>
        set((state) => ({
          counters: state.counters.map((counter) =>
            counter.id === id ? { ...counter, name } : counter,
          ),
        })),
      removeCounter: (id) =>
        set((state) => ({
          counters: state.counters.filter((counter) => counter.id !== id),
        })),
      removeAllCounters: () => set({ counters: [] }),
      setAlwaysOnTop: (alwaysOnTop) => set({ alwaysOnTop }),
      setActiveTab: (activeTab) => set({ activeTab }),
      setWindowSize: (windowSize) => set({ windowSize }),
      setHasHydrated: (hasHydrated) => set({ hasHydrated }),
      setFileLoadStatus: (fileLoadStatus, fileLoadFinishedAt) =>
        set({ fileLoadStatus, fileLoadFinishedAt, hasHydrated: true }),
    }),
    {
      name: STORE_KEY,
      storage: createJSONStorage(createAppStorage),
      partialize: (state) => ({
        counters: state.counters,
        alwaysOnTop: state.alwaysOnTop,
        activeTab: state.activeTab,
        windowSize: state.windowSize,
      }),
      onRehydrateStorage: (state) => (hydratedState, error) => {
        const fileLoadStatus = error ? "failed" : "loaded";
        const fileLoadFinishedAt = new Date().toLocaleTimeString();

        (hydratedState ?? state).setFileLoadStatus(
          fileLoadStatus,
          fileLoadFinishedAt,
        );
      },
    },
  ),
);
