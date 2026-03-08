import { useEffect, useState } from "react"
import type { Book, ErrorData, newReadingChoice } from "../types/book.types";
import BookComponent from "../components/BookComponent";
import { getBookById } from "../apiReq/GoogleBooks";
import './BooksPage.scss'
import { useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { postChoices, getReadingStatus, updateReadingStatus, deleteReadingStatus } from "../apiReq/ReadingLogApi";

function OneBookPage() {
//Skapar variabler för bok-id och hämtar in användaren
    const {id} = useParams();
    const {user} = useAuth();

//Skapar states för bok, laddning, error och formulärdata
  const [book, setBook] = useState<Book>()
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [inputError, setInputError] = useState<ErrorData>({});
  const [statusExists, setStatusExists] = useState<any | null>(null);

  const [formData, setFormData] = useState({status: "", pages_read: 0, started_at: new Date(), finished_at: new Date()});

//Validera input
const validateInput = ((data: newReadingChoice) => {
    const validationErrors: ErrorData = {};
    const pageCount = book?.volumeInfo?.pageCount;

    if(data.status !== "READ" && data.status !== "READING" && data.status !== "TOREAD") {
        validationErrors.status = "Välj ett av alternativen"
    }

    if(data.pages_read && data.pages_read < 0) {
        validationErrors.pages_read = "Antalet sidor kan inte vara negativt"
    }

    if( pageCount && data.pages_read && data.pages_read > pageCount){
        validationErrors.pages_read = "Antalet lästa sidor kan inte vara fler än vad boken har"
    }

    return validationErrors;
})

//Hantera inskickningen av formulär för lässtatus
  const handleSubmit = async(event:any) => {
    event.preventDefault();

    
//Om inte bok-id eller användare finns dyker felmeddelande upp
    if(!user || !id) {
        console.error("Användare eller bok-id saknas");
        return;
//Om bok-id och användare finns läggs en lässtatus till som new choice och skickas med postChoices
    } 
        const newReadingChoice: newReadingChoice = {
            google_book_id: id,
            status: formData.status,
            pages_read: formData.pages_read,
            started_at: formData.started_at.toISOString().split("T")[0],
            finished_at: formData.finished_at.toISOString().split("T")[0]
        }
        const validationErrors = validateInput(newReadingChoice);

        if(Object.keys(validationErrors).length > 0){
            setInputError(validationErrors);
            return;
        } else {
            setInputError({});
        }

        try {
            setLoading(true);
            if(statusExists) {
                console.log(statusExists)
                await updateReadingStatus(statusExists.id, newReadingChoice);
                console.log("Lässtatus uppdaterad");
            } else {
            await postChoices(newReadingChoice);
            console.log("Lässtatus skapas!")    
            }

        } catch(error) {
            console.error(error)
        }
    
  }

  //Hantera ett klick på radera-knappen
  const handleDelete = async() => {
    try {
        setLoading(true);
        await deleteReadingStatus(statusExists.id);
        setStatusExists(null);
        setFormData({status: "", pages_read: 0, started_at: new Date(), finished_at: new Date()});

    }catch(error) {
        console.error("Lässtatusen kunde inte tas bort")
    }
  }

  //Om bok-id finns laddas den boken in
  useEffect(() => {
    if (id) {
          loadBooks(id);  
    }
}, [id]);

//Hämta in lässtatus för en specifik bok och användare
useEffect(() => {
    const getReadingStatusFromUser = async () => {
    if(!user || !id) return;

    try{
        const getStatus = await getReadingStatus();
        console.log(getStatus);
        //Filtrera på bokens id och den inloggade användaren
        const findStatus = getStatus.find(
            (status) =>  status.google_book_id === id && status.user.id === Number(user.id)
        );

    if(findStatus) {
        setFormData({
            status: findStatus.status,
            pages_read: findStatus.pages_read ? findStatus.pages_read : 0,
            started_at: findStatus.started_at ? new Date(findStatus.started_at) : new Date(),
            finished_at: findStatus.finished_at ? new Date(findStatus.finished_at) : new Date()
        });
        setStatusExists(findStatus);
    }
    } catch (error) {
        console.error("Kunde inte läsa in status för boken")
    }   
    };
    getReadingStatusFromUser();

}, [id, user]);



//Funktion för att ladda in boken från google books api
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
            <form onSubmit={handleSubmit}>
            <label htmlFor="status">Välj en lässtatus</label>
            <select id="status" name="status" value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value})}>
                <option value="TOREAD">Vill läsa</option>
                <option value="READING">Läser</option>
                <option value="READ">Läst</option>
            </select>

        {inputError.status && (
            <p>{inputError.status}</p>
        )}
 
        <label htmlFor='pagesRead'>Antal sidor lästa:</label><br/>
        <input type='number' id='pagesRead' name='pagesRead' value={formData.pages_read} onChange={(e) => setFormData({...formData, pages_read: Number(e.target.value) })}></input><br/>

        {inputError.pages_read && (
            <p>{inputError.pages_read}</p>
        )}

        <label htmlFor='startedAt'>Började läsa:</label><br/>
        <input type='date' id='startedAt' name='startedAt' value={formData.started_at ? formData.started_at.toISOString().split("T")[0]: ""} onChange={(e) => setFormData({...formData, started_at: new Date(e.target.value) })}></input><br/>

        <label htmlFor='finishedAt'>Avslutades:</label><br/>
        <input type='date' id='finishedAt' name='finishedAt' value={formData.finished_at ? formData.finished_at.toISOString().split("T")[0]: ""} onChange={(e) => setFormData({...formData, finished_at: new Date(e.target.value) })}></input><br/>

        <input type="submit" value={statusExists ? "Uppdatera" : "Lägg till"}></input>
        
        {statusExists &&(
          <button type="button" onClick={handleDelete}>Ta bort</button>  
        )}
        
</form>
        </div>
    )}
    </>
  )
}

export default OneBookPage