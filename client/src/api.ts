
import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:3001",
});

export interface Book {
  id: number;
  title: string;
  genre: string;
  published_year: number;
  author_id: number | null;
  author: {
    name: string;
  } | null;
}

export interface NewBook {
  title: string;
  genre?: string | null;
  published_year?: number | null;
  author_id?: number | null;
}

export async function addBook(book: NewBook): Promise<void> {
  await api.post("/books", book);
}


export async function getBooks(): Promise<Book[]> {
const response = await api.get<Book[]>("/books");
return response.data;
}


export async function deleteBook(id: number): Promise<void> {
  await api.delete(`/books/${id}`);
}


export interface UpdateBook {
  title: string;
  genre: string | null;
  published_year: number | null;
}

export async function updateBook(
  id: number,
  book: UpdateBook
): Promise<void> {
  await api.put(`/books/${id}`, book);
}


