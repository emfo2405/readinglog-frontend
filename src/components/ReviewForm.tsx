interface ReviewFormProps {
    newReview: {
        review: number,
        content: string
    }
    setNewReview: (status:any) => void;
    handleReviewSubmit: (event:any) => void;
    reviewExists: any;
}

function reviewForm ({newReview, setNewReview, handleReviewSubmit, reviewExists}: ReviewFormProps) {
    return (
    <form onSubmit={handleReviewSubmit}>
    <label htmlFor="review">Betyg:</label>
    <input type="number" id="review" name="review" value={newReview.review} onChange={(e) => setNewReview({...newReview, review: Number(e.target.value) })}></input>

    <label htmlFor="content">Kommentar:</label>
    <input type="text" id="content" name="content" value={newReview.content} onChange={(e) => setNewReview({...newReview, content: e.target.value })}></input>    

    <input type="submit" value={reviewExists ? "Uppdatera" : "Lägg till"}></input>   

    </form>
    )
}

export default reviewForm;