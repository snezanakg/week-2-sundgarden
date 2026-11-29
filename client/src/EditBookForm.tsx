
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { updateBook, type Book } from "./api";

const editBookSchema = z.object({
  title: z.string().trim().min(1, "Book title is required"),
  genre: z.string().trim(),
  published_year: z.string().refine(
    (value) =>
      value === "" ||
      (/^[1-9]\d{0,3}$/.test(value) && Number(value) > 0),
    "Enter a valid publication year"
  ),
});

interface EditBookFormProps {
  book: Book;
  onSaved: () => void | Promise<void>;
  onCancel: () => void;
}

export default function EditBookForm({
  book,
  onSaved,
  onCancel,
}: EditBookFormProps) {
  const [title, setTitle] = useState(book.title);
  const [genre, setGenre] = useState(book.genre ?? "");
  const [year, setYear] = useState(
    book.published_year?.toString() ?? ""
  );
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const result = editBookSchema.safeParse({
      title,
      genre,
      published_year: year,
    });

    if (!result.success) {
      setError(result.error.issues[0].message);
      return;
    }

    setSaving(true);

    try {
      await updateBook(book.id, {
        title: result.data.title,
        genre: result.data.genre || null,
        published_year: result.data.published_year
          ? Number(result.data.published_year)
          : null,
      });

      await onSaved();
      onCancel();
    } catch {
      setError("Could not update the book.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section>
      <h2>Edit Book</h2>

      <form onSubmit={handleSubmit}>
        <label>
          Title *
          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
        </label>

        <label>
          Genre
          <input
            type="text"
            value={genre}
            onChange={(event) => setGenre(event.target.value)}
          />
        </label>

        <label>
          Publication Year
          <input
            type="number"
            value={year}
            onChange={(event) => setYear(event.target.value)}
          />
        </label>

        {error && <p role="alert">{error}</p>}

        <button type="submit" disabled={saving}>
          {saving ? "Saving..." : "Save Changes"}
        </button>

        <button
          type="button"
          onClick={onCancel}
          disabled={saving}
        >
          Cancel
        </button>
      </form>
    </section>
  );
}
