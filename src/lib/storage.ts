import type { ActiveTimer } from "../types";

const ACTIVE_TIMER_KEY = "reading-active-timer";

export const loadActiveTimer = (): ActiveTimer | null => {
  const raw = localStorage.getItem(ACTIVE_TIMER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as ActiveTimer;
  } catch {
    return null;
  }
};

export const saveActiveTimer = (timer: ActiveTimer | null): void => {
  if (!timer) {
    localStorage.removeItem(ACTIVE_TIMER_KEY);
    return;
  }
  localStorage.setItem(ACTIVE_TIMER_KEY, JSON.stringify(timer));
};
