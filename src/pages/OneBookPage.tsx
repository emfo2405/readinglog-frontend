import { useEffect, useState } from "react"
import type { Book, ErrorData, newReadingChoice } from "../types/book.types";
import BookComponent from "../components/BookComponent";
import { getBookById } from "../apiReq/GoogleBooks";
import './BooksPage.scss'
import { useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { postChoices } from "../apiReq/ReadingLogApi";

function OneBookPage() {
    const {id} = useParams();
    const {user} = useAuth();

  const [book, setBook] = useState<Book>()
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [inputError, setInputError] = useState<ErrorData>({});

  const [formData, setFormData] = useState({status: "", pages_read: 0, started_at: new Date(), finished_at: new Date()});

  //Hantera inskickningen av formulär för lässtatus
  const handleSubmit = async(event:any) => {
    event.preventDefault();

    if(!user || !id) {
        console.error("Användare eller bok-id saknas");
    } else {
        const newChoice: newReadingChoice = {
            userId: user.id,
            bookId: id,
            status: formData.status,
            pages_read: formData.pages_read,
            started_at: formData.started_at,
            finished_at: formData.finished_at
        }

        try {
            await postChoices(newChoice)
        } catch(error) {
            console.error(error)
        }
    }
  }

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
    setError("Något gick fel när boken skulle läsas in...")
  } finally {
    setLoading(false);
  }
}



  return (
    <>
    <h1>En bok</h1>

    {loading && <p className="loading">Läser in böcker...</p>}
    {error && <p className="error">{error}</p>}
    {book && (<>
        <BookComponent key={book.id} id={book.id} title={book.volumeInfo.title} authors={book.volumeInfo.authors} image={book.volumeInfo.imageLinks?.thumbnail} pageCount={book.volumeInfo.pageCount} printType={book.volumeInfo.printType} category={book.volumeInfo.mainCategory} rating={book.volumeInfo.averageRating} showButton = {false}/>
        
        </>
    )}

    {user && (
        <div>
            <label htmlFor="status">Välj en lässtatus</label>
            <select id="status" name="status" form="statusForm" value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value})}>
                <option value="TOREAD">Vill läsa</option>
                <option value="READING">Läser</option>
                <option value="READ">Läst</option>
            </select>

            
        <label htmlFor='pagesRead'>Antal sidor lästa:</label><br/>
        <input type='number' id='pagesRead' name='pagesRead' value={formData.pages_read} onChange={(e) => setFormData({...formData, pages_read: Number(e.target.value) })}></input><br/>

        <label htmlFor='startedAt'>Började läsa:</label><br/>
        <input type='date' id='startedAt' name='startedAt' value={formData.started_at ? formData.started_at.toISOString().split("T")[0]: ""} onChange={(e) => setFormData({...formData, started_at: new Date(e.target.value) })}></input><br/>

        <label htmlFor='finishedAt'>Avslutades:</label><br/>
        <input type='date' id='finishedAt' name='finishedAt' value={formData.finished_at ? formData.finished_at.toISOString().split("T")[0]: ""} onChange={(e) => setFormData({...formData, finished_at: new Date(e.target.value) })}></input><br/>

        <input type="submit" value="Skapa"></input>

        </div>
    )}
    </>
  )
}

export default OneBookPage