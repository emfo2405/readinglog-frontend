import type { ReviewErrorData } from "../types/book.types";

//Props för vad som ska skickas med till reviewForm
interface ReviewFormProps {
    newReview: {
        review: number,
        content: string
    }
    setNewReview: (status:any) => void;
    handleReviewSubmit: (event:any) => void;
    reviewExists: any;
    inputReviewError: ReviewErrorData;
    reviewConfirmation: boolean;
}

//Funktion för hur reviewForm ska struktureras och vilka argument som ska skickas med definierade av ReviewFormProps
function reviewForm ({newReview, setNewReview, handleReviewSubmit, reviewExists, inputReviewError, reviewConfirmation}: ReviewFormProps) {
    return (
    //En inskickning av formuläret ska köra funktionen handleReviewSubmit
    <form onSubmit={handleReviewSubmit}>
    <label htmlFor="review">Betyg:</label><br/>
    {/*Nya inputs i formuläret ska uppdatera värden i newReview */}
    <input type="number" id="review" name="review" value={newReview.review} onChange={(e) => setNewReview({...newReview, review: Number(e.target.value) })}></input><br/>

{/*Felmeddelanden visas här */}
                {inputReviewError.review && (
            <p className="errorReview">{inputReviewError.review}</p>
        )}

    <label htmlFor="content">Kommentar:</label><br/>
    <textarea id="content" name="content" value={newReview.content} onChange={(e) => setNewReview({...newReview, content: e.target.value })}></textarea><br/> 

{/*Om en recension finns ska uppdatera visas annars är texten lägg till */}
    <input type="submit" value={reviewExists ? "Uppdatera" : "Lägg till"}></input>   

{reviewConfirmation && <p className="confirmation">Din recension är skapad!</p>}
    </form>
    )
}

export default reviewForm;