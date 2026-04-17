import { useMemo, useState } from "react";
import dayjs from "dayjs";
import { formatDuration } from "../lib/time";
import type { Book, Session } from "../types";

type Props = {
  books: Book[];
  sessions: Session[];
  onAdd: (title: string, author?: string) => Promise<void>;
  onUpdate: (id: number, patch: Partial<Book>) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
};

export const BooksPage = ({ books, sessions, onAdd, onUpdate, onDelete }: Props) => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingTitle, setEditingTitle] = useState("");
  const [editingAuthor, setEditingAuthor] = useState("");

  const stats = useMemo(() => {
    const map = new Map<number, { total: number; last: string }>();
    sessions.forEach((s) => {
      const current = map.get(s.bookId) || { total: 0, last: s.startTime };
      current.total += s.durationSec;
      current.last = dayjs(s.startTime).isAfter(current.last) ? s.startTime : current.last;
      map.set(s.bookId, current);
    });
    return map;
  }, [sessions]);

  const submit = async () => {
    if (!title.trim()) return;
    await onAdd(title.trim(), author.trim() || undefined);
    setTitle("");
    setAuthor("");
  };

  const startEdit = (book: Book) => {
    setEditingId(book.id || null);
    setEditingTitle(book.title);
    setEditingAuthor(book.author || "");
  };

  const saveEdit = async () => {
    if (!editingId || !editingTitle.trim()) return;
    await onUpdate(editingId, { title: editingTitle.trim(), author: editingAuthor.trim() || undefined });
    setEditingId(null);
  };

  return (
    <div className="grid gap-6 md:grid-cols-[1fr_1.4fr]">
      <section className="warm-card p-6">
        <h2 className="text-lg font-semibold">新增书籍</h2>
        <div className="mt-4 space-y-3">
          <input className="warm-input" placeholder="书名" value={title} onChange={(e) => setTitle(e.target.value)} />
          <input className="warm-input" placeholder="作者（可选）" value={author} onChange={(e) => setAuthor(e.target.value)} />
          <button className="warm-button-primary w-full" onClick={() => void submit()}>
            保存书籍
          </button>
        </div>
      </section>

      <section className="warm-card p-6">
        <h2 className="text-lg font-semibold">书籍统计</h2>
        <div className="mt-4 space-y-3">
          {books.length === 0 ? (
            <p className="text-warmText/70">还没有书籍，先添加一本吧。</p>
          ) : (
            books.map((book) => {
              const item = book.id ? stats.get(book.id) : undefined;
              const isEditing = editingId === book.id;
              return (
                <div key={book.id} className="flex items-center justify-between rounded-xl bg-white/60 px-3 py-2">
                  <div>
                    {isEditing ? (
                      <div className="space-y-2">
                        <input className="warm-input py-1" value={editingTitle} onChange={(e) => setEditingTitle(e.target.value)} />
                        <input className="warm-input py-1" value={editingAuthor} onChange={(e) => setEditingAuthor(e.target.value)} />
                      </div>
                    ) : (
                      <>
                        <p className="font-medium">{book.title}</p>
                        <p className="text-xs text-warmText/70">
                          {book.author || "未知作者"} · 最近阅读 {item?.last ? dayjs(item.last).format("MM-DD HH:mm") : "暂无"}
                        </p>
                      </>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-warmPrimary">{formatDuration(item?.total || 0)}</span>
                    {isEditing ? (
                      <>
                        <button className="warm-button-secondary px-2 py-1 text-xs" onClick={() => void saveEdit()}>
                          保存
                        </button>
                        <button className="warm-button-secondary px-2 py-1 text-xs" onClick={() => setEditingId(null)}>
                          取消
                        </button>
                      </>
                    ) : (
                      <button className="warm-button-secondary px-2 py-1 text-xs" onClick={() => startEdit(book)}>
                        编辑
                      </button>
                    )}
                    <button className="warm-button-secondary px-2 py-1 text-xs" onClick={() => book.id && void onDelete(book.id)}>
                      删除
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
};
