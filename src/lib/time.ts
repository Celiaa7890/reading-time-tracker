import dayjs from "dayjs";
import isoWeek from "dayjs/plugin/isoWeek";
import type { Session } from "../types";

dayjs.extend(isoWeek);

export const formatDuration = (sec: number): string => {
  const safeSec = Math.max(0, Math.floor(sec));
  const h = Math.floor(safeSec / 3600);
  const m = Math.floor((safeSec % 3600) / 60);
  const s = safeSec % 60;
  return [h, m, s].map((n) => String(n).padStart(2, "0")).join(":");
};

export const sumDuration = (sessions: Session[]): number =>
  sessions.reduce((acc, item) => acc + item.durationSec, 0);

export const filterByDay = (sessions: Session[]): Session[] => {
  const today = dayjs();
  return sessions.filter((s) => dayjs(s.startTime).isSame(today, "day"));
};

export const filterByWeek = (sessions: Session[]): Session[] => {
  const now = dayjs();
  return sessions.filter((s) => dayjs(s.startTime).isoWeek() === now.isoWeek() && dayjs(s.startTime).year() === now.year());
};

export const groupByRange = (sessions: Session[], range: "day" | "week" | "month") => {
  const map = new Map<string, number>();
  sessions.forEach((s) => {
    const key =
      range === "day"
        ? dayjs(s.startTime).format("MM-DD")
        : range === "week"
          ? `${dayjs(s.startTime).year()}-W${dayjs(s.startTime).isoWeek()}`
          : dayjs(s.startTime).format("YYYY-MM");
    map.set(key, (map.get(key) || 0) + s.durationSec / 60);
  });
  return Array.from(map.entries()).map(([name, minutes]) => ({ name, minutes: Number(minutes.toFixed(1)) }));
};
