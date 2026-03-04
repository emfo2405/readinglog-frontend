import { useEffect, useState } from "react"
import type { Book } from "../types/book.types";
const API_KEY = import.meta.env.VITE_GOOGLE_BOOKS_KEY

function BooksPage() {
  const [book, setBook] = useState<Book[]>([])
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState<string | "subject:fiction">("subject:fiction")

  useEffect(() => {
    getBooks(query);
}, []);

//Funktion för att hämta in böcker från Google books api
const getBooks = async (query: string) => {
  try {
    setLoading(true);
    const resp = await fetch(`https://www.googleapis.com/books/v1/volumes?q=${query}&orderBy=relevance&key=${API_KEY}`)
    setLoading(false);

    if(!resp.ok) {
      throw Error;
    } else {
      const data = await resp.json();

      setBook(data.items || []);
      setError(null);

    }

  } catch(error){
    console.error("Något gick fel: ", error);
    setError("Något gick fel när böckerna skulle läsas in, försök igen senare...");

  } finally {
    setLoading(false);
  }

}

  return (
    <>
    <h1>Våra böcker</h1>
    {loading && <p className="loading">Läser in böcker...</p>}
    {error && <p className="error">{error}</p>}
    {book.map((book) => (
        <div>
        <h2>{book.volumeInfo.title}</h2>
        <h3>{book.volumeInfo.authors}</h3>
        <img src={book.volumeInfo.imageLinks?.thumbnail}></img>
        <p>Antal sidor: {book.volumeInfo.pageCount}</p>
        <p>Typ av bok: {book.volumeInfo.printType}</p>
        <p>Kategori: {book.volumeInfo.mainCategory}</p>
        <p>Betyg: {book.volumeInfo.averageRating}</p>
</div>
    ))}
    </>
  )
}

export default BooksPage