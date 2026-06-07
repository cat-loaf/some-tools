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

export type Timer = {
  id: string;
  name: string;
  durationSeconds: number;
  remainingSeconds: number;
  startedAt: number | null;
};

export type Stopwatch = {
  id: string;
  name: string;
  elapsedMs: number;
  startedAt: number | null;
};

export type WindowSize = {
  width: number;
  height: number;
};

type PersistedAppState = {
  counters: Counter[];
  timers: Timer[];
  stopwatches: Stopwatch[];
  alwaysOnTop: boolean;
  activeTab: string;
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
  addTimer: () => void;
  renameTimer: (id: string, name: string) => void;
  setTimerDuration: (id: string, durationSeconds: number) => void;
  startTimer: (id: string) => void;
  pauseTimer: (id: string) => void;
  resetTimer: (id: string) => void;
  removeTimer: (id: string) => void;
  removeAllTimers: () => void;
  addStopwatch: () => void;
  renameStopwatch: (id: string, name: string) => void;
  startStopwatch: (id: string) => void;
  pauseStopwatch: (id: string) => void;
  resetStopwatch: (id: string) => void;
  removeStopwatch: (id: string) => void;
  removeAllStopwatches: () => void;
  setAlwaysOnTop: (alwaysOnTop: boolean) => void;
  setActiveTab: (activeTab: string) => void;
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

const createTimer = (index: number): Timer => ({
  id: crypto.randomUUID(),
  name: `Timer ${index}`,
  durationSeconds: 300,
  remainingSeconds: 300,
  startedAt: null,
});

const createStopwatch = (index: number): Stopwatch => ({
  id: crypto.randomUUID(),
  name: `Stopwatch ${index}`,
  elapsedMs: 0,
  startedAt: null,
});

const getTimerRemainingSeconds = (timer: Timer, now = Date.now()) => {
  if (timer.startedAt === null) {
    return timer.remainingSeconds;
  }

  const elapsedSeconds = Math.floor((now - timer.startedAt) / 1000);
  return Math.max(0, timer.remainingSeconds - elapsedSeconds);
};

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
      timers: [],
      stopwatches: [],
      alwaysOnTop: true,
      activeTab: "counters",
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
      addTimer: () =>
        set((state) => ({
          timers: [...state.timers, createTimer(state.timers.length + 1)],
        })),
      renameTimer: (id, name) =>
        set((state) => ({
          timers: state.timers.map((timer) =>
            timer.id === id ? { ...timer, name } : timer,
          ),
        })),
      setTimerDuration: (id, durationSeconds) =>
        set((state) => ({
          timers: state.timers.map((timer) =>
            timer.id === id
              ? {
                ...timer,
                durationSeconds,
                remainingSeconds: durationSeconds,
                startedAt: null,
              }
              : timer,
          ),
        })),
      startTimer: (id) =>
        set((state) => ({
          timers: state.timers.map((timer) => {
            if (timer.id !== id || timer.startedAt !== null) {
              return timer;
            }

            const remainingSeconds =
              timer.remainingSeconds <= 0
                ? timer.durationSeconds
                : timer.remainingSeconds;

            return { ...timer, remainingSeconds, startedAt: Date.now() };
          }),
        })),
      pauseTimer: (id) =>
        set((state) => ({
          timers: state.timers.map((timer) =>
            timer.id === id
              ? {
                ...timer,
                remainingSeconds: getTimerRemainingSeconds(timer),
                startedAt: null,
              }
              : timer,
          ),
        })),
      resetTimer: (id) =>
        set((state) => ({
          timers: state.timers.map((timer) =>
            timer.id === id
              ? {
                ...timer,
                remainingSeconds: timer.durationSeconds,
                startedAt: null,
              }
              : timer,
          ),
        })),
      removeTimer: (id) =>
        set((state) => ({
          timers: state.timers.filter((timer) => timer.id !== id),
        })),
      removeAllTimers: () => set({ timers: [] }),
      addStopwatch: () =>
        set((state) => ({
          stopwatches: [
            ...state.stopwatches,
            createStopwatch(state.stopwatches.length + 1),
          ],
        })),
      renameStopwatch: (id, name) =>
        set((state) => ({
          stopwatches: state.stopwatches.map((stopwatch) =>
            stopwatch.id === id ? { ...stopwatch, name } : stopwatch,
          ),
        })),
      startStopwatch: (id) =>
        set((state) => ({
          stopwatches: state.stopwatches.map((stopwatch) =>
            stopwatch.id === id && stopwatch.startedAt === null
              ? { ...stopwatch, startedAt: Date.now() }
              : stopwatch,
          ),
        })),
      pauseStopwatch: (id) =>
        set((state) => ({
          stopwatches: state.stopwatches.map((stopwatch) =>
            stopwatch.id === id && stopwatch.startedAt !== null
              ? {
                ...stopwatch,
                elapsedMs: stopwatch.elapsedMs + Date.now() - stopwatch.startedAt,
                startedAt: null,
              }
              : stopwatch,
          ),
        })),
      resetStopwatch: (id) =>
        set((state) => ({
          stopwatches: state.stopwatches.map((stopwatch) =>
            stopwatch.id === id
              ? {
                ...stopwatch,
                elapsedMs: 0,
                startedAt: null,
              }
              : stopwatch,
          ),
        })),
      removeStopwatch: (id) =>
        set((state) => ({
          stopwatches: state.stopwatches.filter(
            (stopwatch) => stopwatch.id !== id,
          ),
        })),
      removeAllStopwatches: () => set({ stopwatches: [] }),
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
        timers: state.timers,
        stopwatches: state.stopwatches,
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
