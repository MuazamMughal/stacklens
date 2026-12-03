'use client';

import React, { createContext, useCallback, useContext, useMemo, useSyncExternalStore } from 'react';

const STORAGE_KEY = 'stacklens_progress_v1';
const CHANGE_EVENT = 'stacklens-progress-change';
const DEFAULT_JSON = '{"mastered":[],"bookmarked":[]}';

interface ProgressState {
  mastered: string[];
  bookmarked: string[];
}

interface ProgressContextValue {
  mastered: string[];
  bookmarked: string[];
  hydrated: boolean;
  isMastered: (slug: string) => boolean;
  isBookmarked: (slug: string) => boolean;
  toggleMastered: (slug: string) => void;
  toggleBookmarked: (slug: string) => void;
  resetProgress: () => void;
  exportProgress: () => string;
  importProgress: (rawJson: string) => boolean;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

function subscribeProgress(callback: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === null || e.key === STORAGE_KEY) callback();
  };
  window.addEventListener('storage', onStorage);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

function getProgressSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? DEFAULT_JSON;
  } catch {
    return DEFAULT_JSON;
  }
}

function getProgressServerSnapshot(): string {
  return DEFAULT_JSON;
}

const emptySubscribe = () => () => {};

function parseState(raw: string): ProgressState {
  try {
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      mastered: Array.isArray(parsed.mastered) ? parsed.mastered : [],
      bookmarked: Array.isArray(parsed.bookmarked) ? parsed.bookmarked : [],
    };
  } catch {
    return { mastered: [], bookmarked: [] };
  }
}

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const rawSnapshot = useSyncExternalStore(
    subscribeProgress,
    getProgressSnapshot,
    getProgressServerSnapshot,
  );
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const state = useMemo(() => parseState(rawSnapshot), [rawSnapshot]);

  const persist = useCallback((next: ProgressState) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(CHANGE_EVENT));
    } catch {
      // Ignore quota errors
    }
  }, []);

  const isMastered = useCallback(
    (slug: string) => state.mastered.includes(slug),
    [state.mastered],
  );

  const isBookmarked = useCallback(
    (slug: string) => state.bookmarked.includes(slug),
    [state.bookmarked],
  );

  const toggleMastered = useCallback(
    (slug: string) => {
      const exists = state.mastered.includes(slug);
      const nextMastered = exists
        ? state.mastered.filter((s) => s !== slug)
        : [...state.mastered, slug];
      persist({ ...state, mastered: nextMastered });
    },
    [state, persist],
  );

  const toggleBookmarked = useCallback(
    (slug: string) => {
      const exists = state.bookmarked.includes(slug);
      const nextBookmarked = exists
        ? state.bookmarked.filter((s) => s !== slug)
        : [...state.bookmarked, slug];
      persist({ ...state, bookmarked: nextBookmarked });
    },
    [state, persist],
  );

  const resetProgress = useCallback(() => {
    persist({ mastered: [], bookmarked: [] });
  }, [persist]);

  const exportProgress = useCallback(() => {
    return JSON.stringify(state, null, 2);
  }, [state]);

  const importProgress = useCallback(
    (rawJson: string) => {
      try {
        const parsed = JSON.parse(rawJson) as Partial<ProgressState>;
        if (!Array.isArray(parsed.mastered) && !Array.isArray(parsed.bookmarked)) {
          return false;
        }
        persist({
          mastered: Array.isArray(parsed.mastered) ? parsed.mastered : [],
          bookmarked: Array.isArray(parsed.bookmarked) ? parsed.bookmarked : [],
        });
        return true;
      } catch {
        return false;
      }
    },
    [persist],
  );

  return (
    <ProgressContext.Provider
      value={{
        mastered: state.mastered,
        bookmarked: state.bookmarked,
        hydrated,
        isMastered,
        isBookmarked,
        toggleMastered,
        toggleBookmarked,
        resetProgress,
        exportProgress,
        importProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgress must be used inside <ProgressProvider>');
  }
  return ctx;
}
