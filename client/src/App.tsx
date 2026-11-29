
import { useEffect, useState } from "react";
import { getBooks, deleteBook, type Book } from "./api";
import AddBookForm from "./AddBookForm";
import "./App.css";

function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    getBooks()
      .then((data) => {
        if (active) {
          setBooks(data);
        }
      })
      .catch(() => {
        if (active) {
          setError("Could not load books from the API.");
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  // Reload the books after a new book is added
  async function refreshBooks() {
    try {
      const data = await getBooks();
      setBooks(data);
      setError(null);
    } catch {
      setError("Could not refresh books from the API.");
    }
  }

async function handleDelete(book: Book) {
  const confirmed = window.confirm(
    `Are you sure you want to delete "${book.title}"?`
  );

  if (!confirmed) {
    return;
  }

  try {
    await deleteBook(book.id);
    await refreshBooks();
  } catch {
    setError("Could not delete the book.");
  }
}


  return (
    <main>
      <h1>Library Book Manager</h1>
      <p>Manage books from our library database.</p>

      <AddBookForm onAdded={refreshBooks} />

      {loading && <p>Loading books...</p>}
      {error && <p role="alert">{error}</p>}

      {!loading && !error && (
        <>
          <h2>Total books: {books.length}</h2>

          {books.length === 0 ? (
            <p>No books found.</p>
          ) : (
            <ul>
              {books.map((book) => (
            
<li key={book.id}>
  <h3>{book.title}</h3>
  <button
    type="button"
    onClick={() => void handleDelete(book)}
  >
    Delete
  </button>
   
                  <p>
                    <strong>Author:</strong>{" "}
                    {book.author?.name ?? "Unknown author"}
                  </p>
                  <p>
                    <strong>Genre:</strong> {book.genre}
                  </p>
                  <p>
                    <strong>Published:</strong> {book.published_year}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </main>
  );
}

export default App;
