//Importerar objekt för filen
import { useEffect, useState } from "react";
import type { newReviewData, ReviewData, ReviewErrorData } from "../types/book.types";
import { postReview, getReview, updateReviewStatus, deleteReview } from "../apiReq/ReadingLogApi";

export const useReviewHooks = (id: string | undefined, user: any) => {
  //Skapar states för recensioner, om det finns en recension och en nyskapad recension
  const [reviewExists, setReviewExists] = useState<any | null>(null);
  const [newReview, setNewReview] = useState({review: 0, content: ""});
  const [reviews, setReviews] = useState<ReviewData[]>([]);

  //Sätter states för medelvärde av betyg
  const [average, setAverage] = useState<number | string>("-");

  //Skapar states för laddning, konfirmation och felmeddelanden
  const [reviewLoading, setReviewLoading] = useState<boolean>(false);
  const [reviewConfirmation, setReviewConfirmation] = useState<boolean>(false);
  const [inputReviewError, setInputReviewError] = useState<ReviewErrorData>({});

   //Beräkna medelvärde för betyg
    function reviewNumbers (ratings: number[]): number | string {
        //Om det inte finns några betyg returneras strängen -
        if(ratings.length === 0) {
            return "-";
        }
        //Om det finns betyg beräknas deras medelvärde
        let sum = 0;
        ratings.forEach(rating => {
            sum += rating
        });
        return parseFloat((sum/ratings.length).toFixed(1));
    }  

//Validera input i reviewForm
const validateInput = ((data: newReviewData) => {
    //Valideringsfel ska skapas enligt ReviewErrorData
    const validationErrors: ReviewErrorData = {};

    //Betyget måste vara mellan 0 och 10 annars visas ett felmeddelande
    if(data.review < 0 || data.review > 10 ) {
        validationErrors.review = "Betyget måste vara mellan 0 och 10"
    }
    return validationErrors;
});

//Läs in recensioner för den specifika boken
useEffect(() => {
    const getReviewForBook = async () => {
        //Om det inte finns något bok-id avslutas funktionen här
        if(!id) 
            return;
    setReviewLoading(true);
        //Recensioner läses in med funktionen getReview
    try {
    const getThisReview = await getReview();
    //Filtrera recensioner på bok-id
    const findReviews = getThisReview.filter(
        (review) => review.google_book_id === id
    )
    setReviewLoading(false);
    //Om recensioner hittas för boken sätts reviews till recensioner som hittades med filtreringen i findReviews
    if(findReviews) {
        setReviews(findReviews);
        //Betygen tas ut från de filtrerade recensionerna och beräknas med funktionen reviewNumbers
        const averageRating = reviewNumbers(findReviews.map(r => r.review));
        //average sätts till averageRating som beräknades.
        setAverage(averageRating);
    }

    //Kontrollera om en recension redan finns för den inloggade användaren och boken med givet id från findReviews
    const userReview = findReviews.find(
        (review) => review.user.id === Number(user?.id)
    );

    //Om det finns recensioner från den användaren sätts newReview till den data som är lagrad
    if(userReview) {
        setNewReview({
            review: userReview.review,
            content: userReview.content ? userReview.content : "",
        });
        //Sätter den hittade recensionen till reviewExists för att hålla koll på om en recension finns för användaren
        setReviewExists(userReview);
    }

    //Om något går fel visas ett felmeddelande
    } catch(error){
        console.error("Något gick fel med att läsa in recensioner")
    }
    };
    //Funktionen körs med argumenten id och user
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
//Om bok-id och användare finns fylls newReviewData med data från newReview och id från den klickade boken
const newReviewData: newReviewData = {
    google_book_id: id,
    review: newReview.review,
    content: newReview.content
}

//NewReview kontrolleras sedan med funktionen validateInput
const validationErrors = validateInput(newReviewData);

    //Om det finns några fel från valideringen sätts de till InputReviewError
        if(Object.keys(validationErrors).length > 0){
            setInputReviewError(validationErrors);
            return;
        //Om inga fel finns sätts InputReviewError till tomt
        } else {
            setInputReviewError({});
        }

try {
setReviewLoading(true)

//Om en recension är sparad som reviewExists ska en användare kunna uppdatera sitt inlägg
if(reviewExists) {
    //id skickas med från reviewExists och data från formulär till funktionen updateReviewStatus
    await updateReviewStatus(reviewExists.id, newReviewData);
    //Recensioner hämtas in igen och filtreras på bok-id för sidan
    const updatedReviews = await getReview();
    const chosenReviews = updatedReviews.filter(review => review.google_book_id === id);
    //Filtrerade recensioner sätts till reviews
    setReviews(chosenReviews);
    //Medelvärdet för betyg räknas om
    setAverage(reviewNumbers(chosenReviews.map(r => r.review)));
    //Felmeddelanden sätts till noll
    setInputReviewError({});
    setReviewConfirmation(true);

//Om ingen recension redan finns ska en ny skapas
} else {
//En recension skapas med postReview och argumenten newReviewData från formuläret
const postedReview = await postReview(newReviewData);
//Den nya recensionen läggs till i listan för recensioner
const updatedReviews = [...reviews, postedReview];
//Reviews uppdateras med den nya recensionen som tillägg
setReviews(updatedReviews);
//Ett nytt medelvärde beräknas med den nya recensionen
setAverage(reviewNumbers(updatedReviews.map(r => r.review)));
//postedReview sätts till reviewExists
setReviewExists(postedReview);
//newReview sätts till den inskickade datan så att formuläret kan fyllas i med denna
setNewReview({
    review: postedReview.review,
    content: postedReview.content ? postedReview.content : ""
});
//Felmeddelanden sätts till tomt
setInputReviewError({});
}
setReviewConfirmation(true);

setReviewLoading(false);
//Om något går fel visas ett felmeddelande
}catch(error) {
console.error(error)
}
}

//Hantera ett klick på radera-knappen för recension
  const handleReviewDelete = async() => {
    try {
        //deletefunktionen körs med id från recensionen som sattes till reviewExists
        await deleteReview(reviewExists.id);
        //Recension tas bort från reviewExists
        setReviewExists(null);
        //Default-värden sätts på newReview
        setNewReview({review: 0, content: ""});
        //Recensioner läses in igen för att ta bort den raderade från listan och filtreras på bok-id
        const updatedReviews = await getReview();
        const deletedReview = updatedReviews.filter(review => review.google_book_id === id);
        //reviews uppdateras till att inte ha med den raderade recensionen
        setReviews(deletedReview);
        //Medelvärdet räknas om
        setAverage(reviewNumbers(deletedReview.map(r => r.review)))

//Om något går fel visas ett felmeddelande
    }catch(error) {
        console.error("Lässtatusen kunde inte tas bort")
    }
  };

  //States och funktioner skickas returneras
return {reviewExists, newReview, setNewReview, reviewLoading, inputReviewError, handleReviewDelete, handleReviewSubmit, reviews, average, reviewConfirmation}

}
