import { useEffect, useState } from "react"
import {getBooks} from "../api/GoogleBooks"
import type { Book } from "../types/book.types";

function BooksPage() {
const [book, setBook] = useState<Book[] | []>([])
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState<string | "harry potter">("harry potter")

  useEffect(() => {getBooks(query);}, []);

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