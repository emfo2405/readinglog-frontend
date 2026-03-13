import { useEffect, useState } from "react";
import type { newReviewData, ReviewData, ReviewErrorData } from "../types/book.types";
import { postReview, getReview, updateReviewStatus, deleteReview } from "../apiReq/ReadingLogApi";

export const useReviewHooks = (id: string | undefined, user: any) => {
  const [reviewExists, setReviewExists] = useState<any | null>(null);
  const [newReview, setNewReview] = useState({review: 0, content: ""});
  const [reviews, setReviews] = useState<ReviewData[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [average, setAverage] = useState<number | string>("-")
  const [inputReviewError, setInputReviewError] = useState<ReviewErrorData>({});

   //Beräkna medelvärde för betyg
    function reviewNumbers (ratings: number[]): number | string {
        if(ratings.length === 0) {
            return "-";
        }
        let sum = 0;
        ratings.forEach(rating => {
            sum += rating
        });
        return sum/ratings.length;
    }  

//Validera input i reviewForm
const validateInput = ((data: newReviewData) => {
    const validationErrors: ReviewErrorData = {};

    if(data.review < 0 || data.review > 10 ) {
        validationErrors.review = "Betyget måste vara mellan 0 och 10"
    }
    return validationErrors;
});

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
        const averageRating = reviewNumbers(findReviews.map(r => r.review));
        setAverage(averageRating);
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

const validationErrors = validateInput(newReviewData);

        if(Object.keys(validationErrors).length > 0){
            setInputReviewError(validationErrors);
            return;
        } else {
            setInputReviewError({});
        }

try {
setLoading(true)

if(reviewExists) {
    await updateReviewStatus(reviewExists.id, newReviewData);
    const updatedReviews = await getReview();
    const chosenReviews = updatedReviews.filter(review => review.google_book_id === id);
    setReviews(chosenReviews);
    setAverage(reviewNumbers(chosenReviews.map(r => r.review)));
    console.log("Recension uppdaterad");
} else {
const postedReview = await postReview(newReviewData);
const updatedReviews = [...reviews, postedReview];
setReviews(updatedReviews);
setAverage(reviewNumbers(updatedReviews.map(r => r.review)));
setReviewExists(postedReview);
setNewReview({
    review: postedReview.review,
    content: postedReview.content ? postedReview.content : ""
});
console.log("Recension skickad")
}

setLoading(false);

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
        const deletedReview = updatedReviews.filter(review => review.google_book_id === id);
        setReviews(deletedReview);
        setAverage(reviewNumbers(deletedReview.map(r => r.review)))


    }catch(error) {
        console.error("Lässtatusen kunde inte tas bort")
    }
  };

return {reviewExists, newReview, setNewReview, loading, inputReviewError, handleReviewDelete, handleReviewSubmit, reviews, average}

}
