import { useEffect, useState } from "react"
import type { Book, ErrorData, newReadingChoice, newReviewData, ReviewData } from "../types/book.types";
import BookComponent from "../components/BookComponent";
import ReviewComponent from "../components/ReviewComponent";
import { getBookById } from "../apiReq/GoogleBooks";
import './BooksPage.scss'
import { useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { postReview, getReview, updateReviewStatus, deleteReview } from "../apiReq/ReadingLogApi";

function OneBookPage() {
//Skapar variabler för bok-id och hämtar in användaren
    const {id} = useParams();
    const {user} = useAuth();

//Skapar states för bok, laddning, error och formulärdata
  const [book, setBook] = useState<Book>()

  const [error, setError] = useState<string | null>(null);


  const [reviewExists, setReviewExists] = useState<any | null>(null);


  const [newReview, setNewReview] = useState({review: 0, content: ""});
  const [reviews, setReviews] = useState<ReviewData[]>([]);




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