import { useEffect, useState } from "react"
import type { Book } from "../types/book.types";
import BookComponent from "../components/BookComponent";
import { getBooks } from "../apiReq/GoogleBooks";
import './BooksPage.scss'

function BooksPage() {
  //States definierade för sidan
  const [book, setBook] = useState<Book[]>([])
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState<string>("");

  //Default query och antal inlästa böcker definierade
  const defaultQuery = "subject:fiction"
  const results = 12;

  //Funktionen loadBooks körs med de definierade argumenten
  useEffect(() => {
    loadBooks(defaultQuery, results);
}, []);

//Funktion för att göra en sökning
const searchForm = ((event:any) => {
    event.preventDefault();
//Böcker laddas in med argumenten query och results
    loadBooks(query, results);
})

//Funktion för att ladda in böckerna från google books api
const loadBooks = async (query: string, results: number) => {



  try {
    //Loading sätts till true
      setLoading(true);

      //Böcker läses in med två argument, ett för query och ett för antal resultat
      const books = await getBooks(query, results);

      //Böcker sätts till de inlästa böckerna
      setBook(books);
      //Error-meddelande sätts till null
      setError(null);

      //Om något går fel dyker ett felmeddelande upp
  } catch (error) {
    setError("Något gick fel när böckerna skulle läsas in...")

    //När allt har gått rätt sätts loading-meddelande till false
  } finally {
    setLoading(false);
  }
}


//Det som returneras för sidan
  return (
    <>
    <h1>Våra böcker</h1>
{/*Formulär för att söka efter böcker, sökfrasen sätts till query som sedan läser in böcker med den queryn genom funktionen searchForm */}
    <form className="searchForm" onSubmit={searchForm}>
    <label htmlFor="search">Sök på en bok:</label>
    <input className="searchInput" type="text" id="search" name="search" placeholder="Skriv in en sökfras..." value={query} onChange={(e) => setQuery(e.target.value)}></input>
    <input className="searchButton" type="submit" value="Sök"></input>
    </form>

    {loading && <p className="loading">Läser in böcker...</p>}
    {error && <p className="error">{error}</p>}
    {/*Böcker visas på sidan enligt BookComponent och data skickas in i den från de inladdade böckerna */}
    {book.map((book) => (<>
        <BookComponent key={book.id} id={book.id} title={book.volumeInfo.title} authors={book.volumeInfo.authors} image={book.volumeInfo.imageLinks?.thumbnail} pageCount={book.volumeInfo.pageCount} printType={book.volumeInfo.printType} category={book.volumeInfo.mainCategory} rating={book.volumeInfo.averageRating} />
        
        </>
    ))}
    </>
  )
}

export default BooksPage