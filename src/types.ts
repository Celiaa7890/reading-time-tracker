export type Book = {
  id?: number;
  title: string;
  author?: string;
  createdAt: string;
};

export type SessionSource = "timer" | "manual";

export type Session = {
  id?: number;
  bookId: number;
  startTime: string;
  endTime: string;
  durationSec: number;
  source: SessionSource;
  note?: string;
  createdAt: string;
};

export type ActiveTimer = {
  bookId: number;
  startedAt: string;
  pausedAt?: string;
  pausedMs: number;
  status: "running" | "paused";
};
