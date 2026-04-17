import { useMemo, useState } from "react";
import dayjs from "dayjs";
import { BookSelect } from "../components/BookSelect";
import { formatDuration } from "../lib/time";
import type { Book, Session } from "../types";

type Props = {
  books: Book[];
  sessions: Session[];
  onAddManual: (payload: {
    bookId: number;
    startTime: string;
    endTime: string;
    durationSec: number;
    source: "manual";
    note?: string;
  }) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
};

export const RecordsPage = ({ books, sessions, onAddManual, onDelete }: Props) => {
  const [bookId, setBookId] = useState<number | undefined>(books[0]?.id);
  const [minutes, setMinutes] = useState(30);
  const [note, setNote] = useState("");
  const [dateTime, setDateTime] = useState(dayjs().format("YYYY-MM-DDTHH:mm"));
  const [filterBookId, setFilterBookId] = useState<number | 0>(0);

  const rows = useMemo(
    () => (filterBookId ? sessions.filter((s) => s.bookId === filterBookId) : sessions),
    [sessions, filterBookId]
  );
  const getBookName = (id: number) => books.find((b) => b.id === id)?.title ?? "未知书籍";

  const submitManual = async () => {
    if (!bookId || minutes <= 0) return;
    const end = dayjs(dateTime);
    const start = end.subtract(minutes, "minute");
    await onAddManual({
      bookId,
      startTime: start.toISOString(),
      endTime: end.toISOString(),
      durationSec: minutes * 60,
      source: "manual",
      note
    });
    setNote("");
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
      <section className="warm-card p-6">
        <h2 className="text-lg font-semibold">手动补录</h2>
        <div className="mt-4 space-y-3">
          <BookSelect books={books} value={bookId} onChange={setBookId} />
          <input
            className="warm-input"
            type="datetime-local"
            value={dateTime}
            onChange={(e) => setDateTime(e.target.value)}
          />
          <input
            className="warm-input"
            type="number"
            min={1}
            value={minutes}
            onChange={(e) => setMinutes(Number(e.target.value))}
            placeholder="阅读分钟数"
          />
          <textarea className="warm-input min-h-24" value={note} onChange={(e) => setNote(e.target.value)} placeholder="备注（可选）" />
          <button className="warm-button-primary w-full" onClick={() => void submitManual()} disabled={!bookId}>
            保存补录
          </button>
        </div>
      </section>

      <section className="warm-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-semibold">阅读记录</h2>
          <select className="warm-input max-w-44" value={filterBookId} onChange={(e) => setFilterBookId(Number(e.target.value))}>
            <option value={0}>全部书籍</option>
            {books.map((book) => (
              <option key={book.id} value={book.id}>
                {book.title}
              </option>
            ))}
          </select>
        </div>
        <div className="mt-4 space-y-3">
          {rows.length === 0 ? (
            <p className="text-warmText/70">暂无记录，先新增一条吧。</p>
          ) : (
            rows.map((row) => (
              <div key={row.id} className="flex items-center justify-between rounded-xl bg-white/60 px-3 py-2">
                <div>
                  <p className="font-medium">{getBookName(row.bookId)}</p>
                  <p className="text-xs text-warmText/70">
                    {dayjs(row.startTime).format("YYYY-MM-DD HH:mm")} · {row.source === "manual" ? "补录" : "计时"}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-warmPrimary">{formatDuration(row.durationSec)}</span>
                  <button className="warm-button-secondary px-2 py-1 text-xs" onClick={() => row.id && void onDelete(row.id)}>
                    删除
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
};
