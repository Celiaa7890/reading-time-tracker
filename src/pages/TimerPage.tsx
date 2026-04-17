import { useMemo, useState } from "react";
import dayjs from "dayjs";
import { BookSelect } from "../components/BookSelect";
import { useLiveTimer } from "../hooks/useLiveTimer";
import type { ActiveTimer, Book } from "../types";

type Props = {
  books: Book[];
  activeTimer: ActiveTimer | null;
  onStart: (bookId: number) => void;
  onPause: () => void;
  onResume: () => void;
  onEnd: (note?: string) => Promise<void>;
};

export const TimerPage = ({ books, activeTimer, onStart, onPause, onResume, onEnd }: Props) => {
  const [bookId, setBookId] = useState<number | undefined>(books[0]?.id);
  const [note, setNote] = useState("");
  const display = useLiveTimer(() => {
    if (!activeTimer) return 0;
    const start = dayjs(activeTimer.startedAt).valueOf();
    if (activeTimer.status === "paused" && activeTimer.pausedAt) {
      return Math.floor((dayjs(activeTimer.pausedAt).valueOf() - start - activeTimer.pausedMs) / 1000);
    }
    return Math.floor((Date.now() - start - activeTimer.pausedMs) / 1000);
  });

  const activeBookName = useMemo(
    () => books.find((b) => b.id === activeTimer?.bookId)?.title ?? "未选择",
    [books, activeTimer]
  );

  return (
    <div className="grid gap-6 md:grid-cols-[1.3fr_1fr]">
      <section className="warm-card p-6">
        <h2 className="text-lg font-semibold">阅读计时器</h2>
        <p className="mt-3 text-5xl font-bold tracking-widest text-warmPrimary">{display}</p>
        <p className="mt-2 text-sm text-warmText/70">当前书籍：{activeBookName}</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <button
            className="warm-button-primary disabled:cursor-not-allowed disabled:opacity-50"
            onClick={() => bookId && onStart(bookId)}
            disabled={Boolean(activeTimer) || !bookId}
          >
            开始
          </button>
          <button className="warm-button-secondary" onClick={onPause} disabled={!activeTimer || activeTimer.status !== "running"}>
            暂停
          </button>
          <button className="warm-button-secondary" onClick={onResume} disabled={!activeTimer || activeTimer.status !== "paused"}>
            继续
          </button>
          <button
            className="warm-button bg-warmSuccess text-white disabled:cursor-not-allowed disabled:opacity-50"
            onClick={() => onEnd(note)}
            disabled={!activeTimer}
          >
            结束并保存
          </button>
        </div>
      </section>

      <aside className="warm-card p-6">
        <h3 className="font-semibold">本次设置</h3>
        <div className="mt-4 space-y-3">
          <BookSelect books={books} value={bookId} onChange={setBookId} />
          <textarea
            className="warm-input min-h-28"
            placeholder="可选：记录本次阅读感想"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
          {books.length === 0 ? (
            <p className="text-sm text-warmText/70">请先在“书籍”页面新增一本书再开始计时。</p>
          ) : null}
        </div>
      </aside>
    </div>
  );
};
