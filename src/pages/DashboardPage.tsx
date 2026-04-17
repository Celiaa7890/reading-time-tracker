import { useMemo } from "react";
import dayjs from "dayjs";
import { StatCard } from "../components/StatCard";
import { filterByDay, filterByWeek, formatDuration, sumDuration } from "../lib/time";
import type { Book, Session } from "../types";

type Props = {
  sessions: Session[];
  books: Book[];
};

export const DashboardPage = ({ sessions, books }: Props) => {
  const todaySec = useMemo(() => sumDuration(filterByDay(sessions)), [sessions]);
  const weekSec = useMemo(() => sumDuration(filterByWeek(sessions)), [sessions]);
  const goalSec = 3600;

  const recent = sessions.slice(0, 5);
  const getBookName = (bookId: number) => books.find((b) => b.id === bookId)?.title ?? "未知书籍";

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-3">
        <StatCard title="今日阅读" value={formatDuration(todaySec)} hint="建议至少 60 分钟" />
        <StatCard title="本周累计" value={formatDuration(weekSec)} />
        <StatCard title="今日目标达成" value={`${Math.min(100, Math.round((todaySec / goalSec) * 100))}%`} />
      </section>

      <section className="warm-card p-5">
        <h2 className="text-lg font-semibold">最近记录</h2>
        <div className="mt-4 space-y-3">
          {recent.length === 0 ? (
            <p className="text-warmText/70">还没有记录，去计时页开始第一次阅读吧。</p>
          ) : (
            recent.map((item) => (
              <div key={item.id} className="flex items-center justify-between rounded-xl bg-white/60 px-3 py-2">
                <div>
                  <p className="font-medium">{getBookName(item.bookId)}</p>
                  <p className="text-xs text-warmText/70">{dayjs(item.startTime).format("YYYY-MM-DD HH:mm")}</p>
                </div>
                <p className="font-semibold text-warmPrimary">{formatDuration(item.durationSec)}</p>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
};
