import type { Book } from "../types";

type Props = {
  books: Book[];
  value?: number;
  onChange: (id: number) => void;
};

export const BookSelect = ({ books, value, onChange }: Props) => (
  <select
    className="warm-input"
    value={value ?? ""}
    onChange={(e) => onChange(Number(e.target.value))}
  >
    <option value="" disabled>
      选择书籍
    </option>
    {books.map((book) => (
      <option key={book.id} value={book.id}>
        {book.title}
      </option>
    ))}
  </select>
);
