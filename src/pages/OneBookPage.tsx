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

function OneBookPage() {
//Skapar variabler för bok-id och hämtar in användaren
    const {id} = useParams();
    const {user} = useAuth();

//Skapar states för bok, laddning, error och formulärdata
  const [book, setBook] = useState<Book>()
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  //Importera logik från hooks 
  const {statusExists, newStatus, setNewStatus, inputError, handleStatusSubmit, handleStatusDelete} = useReadingStatus(id, user);
  const {reviews, reviewExists, newReview, setNewReview, handleReviewSubmit, handleReviewDelete} = useReviewHooks(id, user);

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

  //Om bok-id finns laddas den boken in
  useEffect(() => {
    if (id) {
          loadBooks(id);  
    }
}, [id]);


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
            <StatusForm newStatus={newStatus} setNewStatus={setNewStatus} handleStatusSubmit={handleStatusSubmit} handleStatusDelete={handleStatusDelete} statusExists={statusExists} inputError={inputError} />
        </div>
    )}

{reviews && (
    <div>
        {reviews.map((review) => (
            <>
            <ReviewComponent key={review.id} id={review.id} review={review.review} content={review.content} createdAt={review.created_at} username={review.user.username} />
                        {reviewExists &&(
          <button type="button" onClick={handleReviewDelete}>Ta bort</button>  
        )} 
            </>
        ))}
    </div>
)}


{user && (<div>
<ReviewForm newReview={newReview} setNewReview={setNewReview} handleReviewSubmit={handleReviewSubmit} reviewExists={reviewExists} />
</div>

)}
    </>
  )
}

export default OneBookPage