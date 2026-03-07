import { useEffect, useState } from "react"
import type { Book } from "../types/book.types";
import BookComponent from "../components/BookComponent";
import { getBookById } from "../apiReq/GoogleBooks";
import './BooksPage.scss'
import { useParams } from "react-router-dom";

function OneBookPage() {
    const {id} = useParams();

  const [book, setBook] = useState<Book>()
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
          loadBooks(id);  
    }

}, [id]);


//Funktion för att ladda in böckerna från google books api
const loadBooks = async (id:string) => {



  try {
      setLoading(true);

      const books = await getBookById(id);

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

    {loading && <p className="loading">Läser in böcker...</p>}
    {error && <p className="error">{error}</p>}
    {book && (<>
        <BookComponent key={book.id} id={book.id} title={book.volumeInfo.title} authors={book.volumeInfo.authors} image={book.volumeInfo.imageLinks?.thumbnail} pageCount={book.volumeInfo.pageCount} printType={book.volumeInfo.printType} category={book.volumeInfo.mainCategory} rating={book.volumeInfo.averageRating} showButton = {false}/>
        
        </>
    )}
    </>
  )
}

export default OneBookPage