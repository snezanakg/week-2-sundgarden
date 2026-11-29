
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { addBook } from "./api";

const bookSchema = z.object({
  title: z.string().trim().min(1, "Book title is required"),
  genre: z.string().trim(),
  published_year: z.string().trim().refine(
    (value) => value === "" || (
      /^\d{1,4}$/.test(value) && Number(value) > 0
    ),
    "Enter a valid publication year"
  ),
  author_id: z.string().trim().refine(
    (value) => value === "" || (
      /^[1-9]\d*$/.test(value) &&
      Number.isSafeInteger(Number(value))
    ),
    "Author ID must be a positive whole number"
  ),
});

interface AddBookFormProps {
  onAdded: () => void | Promise<void>;
}

export default function AddBookForm({ onAdded }: AddBookFormProps) {
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [year, setYear] = useState("");
  const [authorId, setAuthorId] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const result = bookSchema.safeParse({
      title,
      genre,
      published_year: year,
      author_id: authorId,
    });

    if (!result.success) {
      setError(result.error.issues[0].message);
      return;
    }

    setSaving(true);

    try {
      await addBook({
        title: result.data.title,
        genre: result.data.genre || null,
        published_year: result.data.published_year
          ? Number(result.data.published_year)
          : null,
        author_id: result.data.author_id
          ? Number(result.data.author_id)
          : null,
      });

      setTitle("");
      setGenre("");
      setYear("");
      setAuthorId("");

      await onAdded();
    } catch {
      setError("Could not add book. Check the author ID or API connection.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section>
      <h2>Add New Book</h2>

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

        <label>
          Author ID (optional)
          <input
            type="number"
            value={authorId}
            onChange={(event) => setAuthorId(event.target.value)}
          />
        </label>

        {error && <p role="alert">{error}</p>}

        <button type="submit" disabled={saving}>
          {saving ? "Adding..." : "Add Book"}
        </button>
      </form>
    </section>
  );
}
