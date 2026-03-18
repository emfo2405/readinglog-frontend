import type { Book } from "../types/book.types";

const API_KEY = import.meta.env.VITE_GOOGLE_BOOKS_KEY;

//Funktion för att hämta in böcker från Google books api
export const getBooks = async (query: string, results: number): Promise<Book[]> => {

    const resp = await fetch(`https://www.googleapis.com/books/v1/volumes?q=${query}&orderBy=relevance&maxResults=${results}&key=${API_KEY}`)

    if(!resp.ok) {
      throw new Error("Något gick fel med att läsa in böcker");
    } else {
      const data = await resp.json();

      return data.items || [];
    }
}

//Funktion för att hämta in en bok med ett visst ID
export const getBookById = async (id: string): Promise<Book> => {

    const resp = await fetch(`https://www.googleapis.com/books/v1/volumes/${id}?key=${API_KEY}`)

    if(!resp.ok) {
      throw new Error("Kunde inte hämta in boken");
    } else {
      const data = await resp.json();

      return data;
    }
}