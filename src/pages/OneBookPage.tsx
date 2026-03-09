import { useEffect, useState } from "react"
import type { Book, ErrorData, newReadingChoice, newReviewData, ReviewData } from "../types/book.types";
import BookComponent from "../components/BookComponent";
import ReviewComponent from "../components/ReviewComponent";
import { getBookById } from "../apiReq/GoogleBooks";
import './BooksPage.scss'
import { useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { postChoices, getReadingStatus, updateReadingStatus, deleteReadingStatus, postReview, getReview, updateReviewStatus, deleteReview } from "../apiReq/ReadingLogApi";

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
  const [reviewExists, setReviewExists] = useState<any | null>(null);

  const [newStatus, setNewStatus] = useState({status: "TOREAD", pages_read: 0, started_at: new Date(), finished_at: new Date()});
  const [newReview, setNewReview] = useState({review: 0, content: ""});
  const [reviews, setReviews] = useState<ReviewData[]>([]);


//Validera input för en lässtatus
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

//Hantera inskickning av formulär för recension
const handleReviewSubmit = async(event:any) => {
    event.preventDefault();
//Om inte bok-id eller användare finns dyker felmeddelande upp
    if(!user || !id) {
        console.error("Användare eller bok-id saknas");
        return;   
    }
//Om bok-id och användare finns läggs en recension till som newReview och skickas med postReview
const newReviewData: newReviewData = {
    google_book_id: id,
    review: newReview.review,
    content: newReview.content
}

try {
setLoading(true)

if(reviewExists) {
    await updateReviewStatus(reviewExists.id, newReviewData);
    const updatedReviews = await getReview();
    setReviews(updatedReviews.filter(review => review.google_book_id === id));
    console.log("Recension uppdaterad");
} else {
const postedReview = await postReview(newReviewData);
setReviews([...reviews, postedReview]);
setReviewExists(postedReview);
setNewReview({review: 0, content: ""});
console.log("Recension skickad")
}

}catch(error) {
console.error(error)
}
}

//Hantera inskickningen av formulär för lässtatus
  const handleStatusSubmit = async(event:any) => {
    event.preventDefault();
//Om inte bok-id eller användare finns dyker felmeddelande upp
    if(!user || !id) {
        console.error("Användare eller bok-id saknas");
        return;
//Om bok-id och användare finns läggs en lässtatus till som new choice och skickas med postChoices
    } 
        const newReadingChoice: newReadingChoice = {
            google_book_id: id,
            status: newStatus.status,
            pages_read: newStatus.pages_read,
            started_at: newStatus.started_at.toISOString().split("T")[0],
            finished_at: newStatus.finished_at.toISOString().split("T")[0]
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
                await updateReadingStatus(statusExists.id, newReadingChoice);
                console.log("Lässtatus uppdaterad");
                
            } else {
            const newStatus = await postChoices(newReadingChoice);
            setStatusExists(newStatus);
            console.log("Lässtatus skapas!")    
            }

        } catch(error) {
            console.error(error)
        }
  }

  //Hantera ett klick på radera-knappen för lässtatus
  const handleStatusDelete = async() => {
    try {
        setLoading(true);
        await deleteReadingStatus(statusExists.id);
        setStatusExists(null);
        setNewStatus({status: "TOREAD", pages_read: 0, started_at: new Date(), finished_at: new Date()});

    }catch(error) {
        console.error("Lässtatusen kunde inte tas bort")
    }
  }

//Hantera ett klick på radera-knappen för recension
  const handleReviewDelete = async() => {
    try {
        await deleteReview(reviewExists.id);
        setReviewExists(null);
        setNewReview({review: 0, content: ""});
        const updatedReviews = await getReview();
    setReviews(updatedReviews.filter(review => review.google_book_id === id));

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
        //Filtrera på bokens id och den inloggade användaren
        const findStatus = getStatus.find(
            (status) =>  status.google_book_id === id && status.user.id === Number(user.id)
        );

    if(findStatus) {
        setNewStatus({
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

//Läs in recensioner för den specifika boken
useEffect(() => {
    const getReviewForBook = async () => {
        if(!id) 
            return;

    try {
    const getThisReview = await getReview();
    //Filtrera recensioner på bok-id
    const findReviews = getThisReview.filter(
        (review) => review.google_book_id === id
    )

    if(findReviews) {
        setReviews(findReviews);
    }

    //Kontrollera om en recension redan finns för användaren och boken
    const userReview = findReviews.find(
        (review) => review.user.id === Number(user?.id)
    );

    if(userReview) {
        setNewReview({
            review: userReview.review,
            content: userReview.content ? userReview.content : "",
        });
        setReviewExists(userReview);
    }

    } catch(error){
        console.error("Något gick fel med att läsa in recensioner")
    }
    };
    getReviewForBook();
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
            <form onSubmit={handleStatusSubmit}>
            <label htmlFor="status">Välj en lässtatus</label>
            <select id="status" name="status" value={newStatus.status} onChange={(e) => setNewStatus({...newStatus, status: e.target.value})}>
                <option value="TOREAD">Vill läsa</option>
                <option value="READING">Läser</option>
                <option value="READ">Läst</option>
            </select>

        {inputError.status && (
            <p>{inputError.status}</p>
        )}
 
        <label htmlFor='pagesRead'>Antal sidor lästa:</label><br/>
        <input type='number' id='pagesRead' name='pagesRead' value={newStatus.pages_read} onChange={(e) => setNewStatus({...newStatus, pages_read: Number(e.target.value) })}></input><br/>

        {inputError.pages_read && (
            <p>{inputError.pages_read}</p>
        )}

        <label htmlFor='startedAt'>Började läsa:</label><br/>
        <input type='date' id='startedAt' name='startedAt' value={newStatus.started_at ? newStatus.started_at.toISOString().split("T")[0]: ""} onChange={(e) => setNewStatus({...newStatus, started_at: new Date(e.target.value) })}></input><br/>

        <label htmlFor='finishedAt'>Avslutades:</label><br/>
        <input type='date' id='finishedAt' name='finishedAt' value={newStatus.finished_at ? newStatus.finished_at.toISOString().split("T")[0]: ""} onChange={(e) => setNewStatus({...newStatus, finished_at: new Date(e.target.value) })}></input><br/>

        <input type="submit" value={statusExists ? "Uppdatera" : "Lägg till"}></input>
        
        {statusExists &&(
          <button type="button" onClick={handleStatusDelete}>Ta bort</button>  
        )}
        
</form>
        </div>
    )}

{reviews && (
    <div>
        {reviews.map((review) => (
            <>
            <ReviewComponent key={review.id} id={review.id} review={review.review} content={review.content} createdAt={review.created_at} username={review.user.username} />
                        {statusExists &&(
          <button type="button" onClick={handleReviewDelete}>Ta bort</button>  
        )} 
            </>
        ))}
    </div>
)}


{user && (<div>
    <form onSubmit={handleReviewSubmit}>
    <label htmlFor="review">Betyg:</label>
    <input type="number" id="review" name="review" value={newReview.review} onChange={(e) => setNewReview({...newReview, review: Number(e.target.value) })}></input>

    <label htmlFor="content">Kommentar:</label>
    <input type="text" id="content" name="content" value={newReview.content} onChange={(e) => setNewReview({...newReview, content: e.target.value })}></input>    

    <input type="submit" value={reviewExists ? "Uppdatera" : "Lägg till"}></input>   

    </form>

</div>

)}
    </>
  )
}

export default OneBookPage