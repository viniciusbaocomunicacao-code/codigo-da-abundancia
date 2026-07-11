import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "codigo-abundancia:progress";

interface ProgressState {
  completed: string[];
  tips: string[];
  lastSection: string | null;
}

function load(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { completed: [], tips: [], lastSection: null };
    const parsed = JSON.parse(raw);
    return {
      completed: Array.isArray(parsed.completed) ? parsed.completed : [],
      tips: Array.isArray(parsed.tips) ? parsed.tips : [],
      lastSection: typeof parsed.lastSection === "string" ? parsed.lastSection : null,
    };
  } catch {
    return { completed: [], tips: [], lastSection: null };
  }
}

function save(state: ProgressState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function useReadingProgress() {
  const [state, setState] = useState<ProgressState>(() => load());

  useEffect(() => {
    save(state);
  }, [state]);

  const markCompleted = useCallback((sectionId: string) => {
    setState((s) => (s.completed.includes(sectionId) ? s : { ...s, completed: [...s.completed, sectionId] }));
  }, []);

  const setLastSection = useCallback((sectionId: string) => {
    setState((s) => ({ ...s, lastSection: sectionId }));
  }, []);

  const toggleTip = useCallback((tipId: string) => {
    setState((s) => ({
      ...s,
      tips: s.tips.includes(tipId) ? s.tips.filter((t) => t !== tipId) : [...s.tips, tipId],
    }));
  }, []);

  const isCompleted = useCallback((sectionId: string) => state.completed.includes(sectionId), [state.completed]);
  const isTipChecked = useCallback((tipId: string) => state.tips.includes(tipId), [state.tips]);

  return {
    completed: state.completed,
    lastSection: state.lastSection,
    markCompleted,
    setLastSection,
    toggleTip,
    isCompleted,
    isTipChecked,
  };
}
