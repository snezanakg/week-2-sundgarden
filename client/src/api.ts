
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

export async function getBooks(): Promise<Book[]> {
const response = await api.get<Book[]>("/books");
return response.data;
}