import './HomePage.scss'
import { useEffect, useState } from "react"
import type { Book } from "../types/book.types";
import BookComponent from "../components/BookComponent";
import { getBooks } from "../apiReq/GoogleBooks";
import { NavLink } from "react-router-dom"

const HomePage = () => {
  const [book, setBook] = useState<Book[]>([])
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState<string>("");

  const defaultQuery = "subject:fiction"
  const results = 3;

    useEffect(() => {
    loadBooks(defaultQuery, results);
}, []);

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
    <div>
        <h1 className='mainHeading'>Bokcirkeln</h1>

        <div className='startHeader'>
          <img src='/bookpile4.jpg'></img>
          <p>text text text text text text text text 
            text text text text text text text text 
            text text text text text text text text 
            text text text text text text text text 
            text text text text text text text text 
            text text text text text text text text 
            text text text text text text text text 
            text text text text text text text text 
            text text text text text text text text 
            text text text text text text text text 
          </p>
        </div>

        <div className='startBook'>
          <h2>Den här veckan är klassisk fiction populärt</h2>
          <div className='bookList'>
    {loading && <p className="loading">Läser in böcker...</p>}
    {error && <p className="error">{error}</p>}
    {book.map((book) => (
        <BookComponent key={book.id} id={book.id} title={book.volumeInfo.title} authors={book.volumeInfo.authors} image={book.volumeInfo.imageLinks?.thumbnail} />
    ))}
  
          </div>
          <div className='buttonDiv'>
        <NavLink className="toBooks" to="/books">Visa fler böcker</NavLink>             
          </div>
 
        </div>
    </div>
  )
}

export default HomePage