import { useEffect, useState } from "react"
import type { Book } from "../types/book.types";
import BookComponent from "../components/BookComponent";
import ReviewComponent from "../components/ReviewComponent";
import { getBookById } from "../apiReq/GoogleBooks";
import './BooksPage.scss'
import { useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useReadingStatus } from "../hooks/readingStatus";
import { useReviewHooks } from "../hooks/review";
import StatusForm from "../components/StatusForm";
import ReviewForm from "../components/ReviewForm";

import './OneBookPage.scss'

function OneBookPage() {
//Skapar variabler för bok-id och hämtar in användaren
    const {id} = useParams();
    const {user} = useAuth();

//Skapar states för bok, laddning, error och formulärdata
  const [book, setBook] = useState<Book>()
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  //Importera logik från hooks 
  const {statusExists, newStatus, setNewStatus, inputError, handleStatusSubmit, handleStatusDelete, confirmation, statusLoading} = useReadingStatus(id, user, book?.volumeInfo.pageCount);
  const {reviews, reviewExists, newReview, setNewReview, handleReviewSubmit, handleReviewDelete, average, inputReviewError, reviewConfirmation, reviewLoading} = useReviewHooks(id, user);

//Funktion för att ladda in boken från google books api
const loadBooks = async (id:string) => {
  try {
      setLoading(true);
      //Boken hämtas med id som skickades med från föregående sida
      const books = await getBookById(id);

      //Boken sätts till den som hämtades in med id
      setBook(books);
      //Error-meddelande sätts till null
      setError(null);

    //Om något går fel visas ett felmeddelande
  } catch (error) {
    setError("Något gick fel när boken skulle läsas in...")
    //När allt är klart sätts loading till false
  } finally {
    setLoading(false);
  }
}

  //Om bok-id finns laddas den boken in med loadBooks och id som argument
  useEffect(() => {
    if (id) {
          loadBooks(id);  
    }
}, [id]);


//Det som returneras för sidan
  return (
    <>
    <h1>Bokprofil</h1>
    {/*Laddningsmeddelande eller error-meddelande visas */}
    {loading && <p className="loading">Läser in böcker...</p>}
    {error && <p className="error">{error}</p>}
    <div className="oneBookDiv">
    {/*Bok läses in som BookComponent med inskickade argument från den inlästa boken */}
    {book && (<>
        <BookComponent key={book.id} id={book.id} title={book.volumeInfo.title} authors={book.volumeInfo.authors} image={book.volumeInfo.imageLinks?.thumbnail} pageCount={book.volumeInfo.pageCount} printType={book.volumeInfo.printType} category={book.volumeInfo.mainCategory} rating={book.volumeInfo.averageRating} showButton = {false}/>
        </>
    )}

{/* Om en användare är inloggad visas ett formulär för lässtatus och funktioner och hooks skickas med in i komponenten som läses in från readingStatus.ts*/}
    {user && (
        <div className="readingStatusDiv">
            {statusLoading && <p className="loading">Laddar in status...</p>}
            {user && statusExists && <h2>Uppdatera lässtatus</h2>}
            {user && !statusExists && <h2>Lägg till en lässtatus</h2>}
            <StatusForm newStatus={newStatus} setNewStatus={setNewStatus} handleStatusSubmit={handleStatusSubmit} handleStatusDelete={handleStatusDelete} statusExists={statusExists} inputError={inputError} loading={false} confirmation={confirmation} />
        </div>
    )}
</div>    

{/*Om en användare är inloggad kan den lämna en review via formuläret där funktioner och hooks skickas med från review.ts */}
{user && (<div className="reviewFormDiv">
  {user && reviewExists && <h2>Uppdatera din recension</h2>}
  {user && !reviewExists && <h2>Skapa en recension</h2>}
<ReviewForm newReview={newReview} setNewReview={setNewReview} handleReviewSubmit={handleReviewSubmit} reviewExists={reviewExists} inputReviewError={inputReviewError} reviewConfirmation={reviewConfirmation}/>
</div>

)}

{/*Om reviews finns visas de här enligt ReviewComponent och data skickas med från review*/}
{reviews && (
    <div className="reviewListDiv">
      <h2>Alla recensioner</h2>
      {/*Medelbetyg visas om det finns några lämnade recensioner från användare */}
      {reviews && <h3 className="averageRating">Medelbetyg från våra användare: {average} <span className="material-symbols-outlined">star</span></h3>}
      {reviewLoading && (<p className="loading">Recensioner läses in...</p>)}
        {reviews.map((review) => (
            <>
            <div className="oneReview">
            <ReviewComponent key={review.id} id={review.id} review={review.review} content={review.content} createdAt={review.created_at} username={review.user.username} />
            {/*Om reviews finns och den inloggade användaren är den som lämnade en specifik review, kan den radera sin egen review */}
                        {reviewExists && review.user.id == Number(user?.id) &&(
          <button type="button" onClick={handleReviewDelete}>Ta bort</button> 
          
        )} 
        </div> 
            </>
        ))}
        
    </div>
)}


    </>
  )
}

export default OneBookPage