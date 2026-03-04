import { useEffect, useState } from "react"
import type { Book } from "../types/book.types";
import BookComponent from "../components/BookComponent";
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
        <BookComponent key={book.id} id={book.id} title={book.volumeInfo.title} authors={book.volumeInfo.authors} image={book.volumeInfo.imageLinks?.thumbnail} pageCount={book.volumeInfo.pageCount} printType={book.volumeInfo.printType} category={book.volumeInfo.mainCategory} rating={book.volumeInfo.averageRating} />
    ))}
    </>
  )
}

export default BooksPage