import { useState } from "react"
import type { Book } from "../types/book.types"

const API_KEY = import.meta.env.GOOGLE_BOOKS_KEY

const [book, setBook] = useState<Book[] | []>([])
const [loading, setLoading] = useState<boolean>(false);
const [error, setError] = useState<string | null>(null);

//Funktion för att hämta in böcker från google books api
const getBooks = async (query: string) => {
  try {
    setLoading(true);
    const resp = await fetch(`https://www.googleapis.com/books/v1/volumes?q=${query}&maxResults=20&key=${API_KEY}`)
    setLoading(false);

    if(!resp.ok) {
      throw Error;
    } else {
      const data = await resp.json();

      setBook(data);
      setError(null);
    }

  } catch(error){
    console.error("Något gick fel: ", error);
    setError("Något gick fel när böckerna skulle läsas in, försök igen senare...");

  } finally {
    setLoading(false);
  }
}