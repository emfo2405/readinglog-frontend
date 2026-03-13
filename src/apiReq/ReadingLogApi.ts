import type { ReadingChoices, newReadingChoice, ReviewData, newReviewData } from "../types/book.types";
import type { setUser } from "../types/auth.types";

//Funktion för posta en reading status
export const postChoices = async (newReadingChoice: newReadingChoice) => {

    const token = localStorage.getItem("token");

    if (!token) {
        throw new Error("Ingen token hittades");
    }

    const resp = await fetch(`https://readinglog-65ok.onrender.com/api/readingstatus/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
        },
        body: JSON.stringify(newReadingChoice)
    });
          const data = await resp.json();

    if(!resp.ok) {
      console.error("POST error:", data);  
      throw new Error("Något gick fel med att posta en lässtatus");
      
    } 
      return data;
    
}

//Funktion för att hämta in lässtatus från readinglog api
export const getReadingStatus = async (): Promise<ReadingChoices[]> => {
    const token = localStorage.getItem("token");

    const resp = await fetch(`https://readinglog-65ok.onrender.com/api/readingstatus/`,
         {
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
        },
         } 
    )

    if(!resp.ok) {
      throw new Error("Något gick fel med att läsa in lässtatus");
    } else {
      const data = await resp.json();

      return data;
    }
}

//Funktion för att uppdatera lässtatus från readinglog api
export const updateReadingStatus = async (id: number, newReadingChoice: newReadingChoice) => {
    const token = localStorage.getItem("token");

    const resp = await fetch(`https://readinglog-65ok.onrender.com/api/readingstatus/${id}/`,
         {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
        },
        body: JSON.stringify(newReadingChoice)
         } 
    )

    if(!resp.ok) {
      throw new Error("Något gick fel med att uppdatera lässtatus");
    } else {
      const data = await resp.json();

      return data;
    }
}

//Funktion för att radera ett inlägg för lässtatus
export const deleteReadingStatus = async (id:number) => {
    const token = localStorage.getItem("token");

    const resp = await fetch(`https://readinglog-65ok.onrender.com/api/readingstatus/${id}/`,
         {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
        },
         } 
    )
    if(!resp.ok) {
      throw new Error("Något gick fel med att radera lässtatus");
    }
}



//Funktion för posta en recension
export const postReview = async (newReviewData: newReviewData) => {

    const token = localStorage.getItem("token");

    if (!token) {
        throw new Error("Ingen token hittades");
    }

    const resp = await fetch(`https://readinglog-65ok.onrender.com/api/review/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
        },
        body: JSON.stringify(newReviewData)
    });
          const data = await resp.json();

    if(!resp.ok) {
      console.error("POST error:", data);  
      throw new Error("Något gick fel med att posta en recension");
      
    } 
      return data;
    
}


//Funktion för att hämta in recension från readinglog api
export const getReview = async (): Promise<ReviewData[]> => {
    const token = localStorage.getItem("token");

    const resp = await fetch(`https://readinglog-65ok.onrender.com/api/review/`,
         {
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
        },
         } 
    )

    if(!resp.ok) {
      throw new Error("Något gick fel med att läsa in recension");
    } else {
      const data = await resp.json();

      return data;
    }
}

//Funktion för att uppdatera recension från readinglog api
export const updateReviewStatus = async (id: number, newReviewData: newReviewData) => {
    const token = localStorage.getItem("token");

    const resp = await fetch(`https://readinglog-65ok.onrender.com/api/review/${id}/`,
         {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
        },
        body: JSON.stringify(newReviewData)
         } 
    )

    if(!resp.ok) {
      throw new Error("Något gick fel med att uppdatera recensionen");
    } else {
      const data = await resp.json();

      return data;
    }
}

//Funktion för att radera ett inlägg för lässtatus
export const deleteReview = async (id:number) => {
    const token = localStorage.getItem("token");

    const resp = await fetch(`https://readinglog-65ok.onrender.com/api/review/${id}/`,
         {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
        },
         } 
    )
    if(!resp.ok) {
      throw new Error("Något gick fel med att radera recensionen");
    }
}

//Funktion för att registrera en ny användare
   export const registerUser = async (setUser: setUser) => {
    const resp = await fetch(`https://readinglog-65ok.onrender.com/api/register/`,
         {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(setUser)
         } 
    )
    if(!resp.ok) {
      throw new Error("Något gick fel med att registrera användaren");
    }
}



