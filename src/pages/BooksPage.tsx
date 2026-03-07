import { useEffect, useState } from "react"
import type { Book } from "../types/book.types";
import BookComponent from "../components/BookComponent";
import { getBooks } from "../apiReq/GoogleBooks";
import './BooksPage.scss'

function BooksPage() {
  const [book, setBook] = useState<Book[]>([])
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState<string>("");

  const defaultQuery = "subject:fiction"
  const results = 12;

  useEffect(() => {
    loadBooks(defaultQuery, results);
}, []);

//Funktion för att göra en sökning
const searchForm = ((event:any) => {
    event.preventDefault();

    loadBooks(query, results);
})

//Funktion för att ladda in böckerna från google books api
const loadBooks = async (query: string, results: number) => {



  try {
      setLoading(true);

      const books = await getBooks(query, results);

      setBook(books);
      setError(null);

  } catch (error) {
    setError("Något gick fel när böckerna skulle läsas in...")
  } finally {
    setLoading(false);
  }
}



  return (
    <>
    <h1>Våra böcker</h1>

    <form className="searchForm" onSubmit={searchForm}>
    <label htmlFor="search">Sök på en bok:</label>
    <input className="searchInput" type="text" id="search" name="search" placeholder="Skriv in en sökfras..." value={query} onChange={(e) => setQuery(e.target.value)}></input>
    <input className="searchButton" type="submit" value="Sök"></input>
    </form>

    {loading && <p className="loading">Läser in böcker...</p>}
    {error && <p className="error">{error}</p>}
    {book.map((book) => (<>
        <BookComponent key={book.id} id={book.id} title={book.volumeInfo.title} authors={book.volumeInfo.authors} image={book.volumeInfo.imageLinks?.thumbnail} pageCount={book.volumeInfo.pageCount} printType={book.volumeInfo.printType} category={book.volumeInfo.mainCategory} rating={book.volumeInfo.averageRating} />
        
        </>
    ))}
    </>
  )
}

export default BooksPage