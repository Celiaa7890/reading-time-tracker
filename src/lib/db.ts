import Dexie, { type Table } from "dexie";
import type { Book, Session } from "../types";

class ReadingDB extends Dexie {
  books!: Table<Book, number>;
  sessions!: Table<Session, number>;

  constructor() {
    super("readingTimeDB");
    this.version(1).stores({
      books: "++id, title, createdAt",
      sessions: "++id, bookId, startTime, endTime, createdAt"
    });
  }
}

export const db = new ReadingDB();
