import { useCallback, useEffect, useState } from "react";
import dayjs from "dayjs";
import { db } from "../lib/db";
import { loadActiveTimer, saveActiveTimer } from "../lib/storage";
import type { ActiveTimer, Book, Session } from "../types";

type NewSession = Omit<Session, "id" | "createdAt">;

export const useAppData = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [activeTimer, setActiveTimer] = useState<ActiveTimer | null>(() => loadActiveTimer());

  const refresh = useCallback(async () => {
    const [bookRows, sessionRows] = await Promise.all([
      db.books.orderBy("createdAt").reverse().toArray(),
      db.sessions.orderBy("startTime").reverse().toArray()
    ]);
    setBooks(bookRows);
    setSessions(sessionRows);
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  useEffect(() => {
    saveActiveTimer(activeTimer);
  }, [activeTimer]);

  const addBook = useCallback(async (title: string, author?: string) => {
    await db.books.add({ title, author, createdAt: dayjs().toISOString() });
    await refresh();
  }, [refresh]);

  const updateBook = useCallback(async (id: number, patch: Partial<Book>) => {
    await db.books.update(id, patch);
    await refresh();
  }, [refresh]);

  const removeBook = useCallback(async (id: number) => {
    await db.books.delete(id);
    await db.sessions.where("bookId").equals(id).delete();
    await refresh();
  }, [refresh]);

  const addSession = useCallback(async (payload: NewSession) => {
    await db.sessions.add({ ...payload, createdAt: dayjs().toISOString() });
    await refresh();
  }, [refresh]);

  const updateSession = useCallback(async (id: number, patch: Partial<Session>) => {
    await db.sessions.update(id, patch);
    await refresh();
  }, [refresh]);

  const deleteSession = useCallback(async (id: number) => {
    await db.sessions.delete(id);
    await refresh();
  }, [refresh]);

  const startTimer = (bookId: number) => {
    if (activeTimer) return;
    setActiveTimer({
      bookId,
      startedAt: dayjs().toISOString(),
      pausedMs: 0,
      status: "running"
    });
  };

  const pauseTimer = () => {
    setActiveTimer((prev) => (prev && prev.status === "running" ? { ...prev, status: "paused", pausedAt: dayjs().toISOString() } : prev));
  };

  const resumeTimer = () => {
    setActiveTimer((prev) => {
      if (!prev || prev.status !== "paused" || !prev.pausedAt) return prev;
      const pausedDelta = Date.now() - dayjs(prev.pausedAt).valueOf();
      return {
        ...prev,
        status: "running",
        pausedMs: prev.pausedMs + pausedDelta,
        pausedAt: undefined
      };
    });
  };

  const endTimer = useCallback(async (note?: string) => {
    if (!activeTimer) return;
    const endAt = dayjs();
    const pausedAtMs =
      activeTimer.status === "paused" && activeTimer.pausedAt ? endAt.valueOf() - dayjs(activeTimer.pausedAt).valueOf() : 0;
    const totalPaused = activeTimer.pausedMs + pausedAtMs;
    const start = dayjs(activeTimer.startedAt);
    const durationSec = Math.max(1, Math.floor((endAt.valueOf() - start.valueOf() - totalPaused) / 1000));
    await addSession({
      bookId: activeTimer.bookId,
      startTime: start.toISOString(),
      endTime: endAt.toISOString(),
      durationSec,
      source: "timer",
      note
    });
    setActiveTimer(null);
  }, [activeTimer, addSession]);

  return {
    books,
    sessions,
    activeTimer,
    addBook,
    updateBook,
    removeBook,
    addSession,
    updateSession,
    deleteSession,
    startTimer,
    pauseTimer,
    resumeTimer,
    endTimer
  };
};
