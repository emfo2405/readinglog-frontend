import type { ReviewErrorData } from "../types/book.types";

interface ReviewFormProps {
    newReview: {
        review: number,
        content: string
    }
    setNewReview: (status:any) => void;
    handleReviewSubmit: (event:any) => void;
    reviewExists: any;
    inputReviewError: ReviewErrorData;
}

function reviewForm ({newReview, setNewReview, handleReviewSubmit, reviewExists, inputReviewError}: ReviewFormProps) {
    return (
    <form onSubmit={handleReviewSubmit}>
    <label htmlFor="review">Betyg:</label><br/>
    <input type="number" id="review" name="review" value={newReview.review} onChange={(e) => setNewReview({...newReview, review: Number(e.target.value) })}></input><br/>

                {inputReviewError.review && (
            <p>{inputReviewError.review}</p>
        )}

    <label htmlFor="content">Kommentar:</label><br/>
    <textarea id="content" name="content" value={newReview.content} onChange={(e) => setNewReview({...newReview, content: e.target.value })}></textarea><br/> 

    <input type="submit" value={reviewExists ? "Uppdatera" : "Lägg till"}></input>   

    </form>
    )
}

export default reviewForm;