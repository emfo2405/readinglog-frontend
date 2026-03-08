import type { ReadingChoices, newReadingChoice } from "../types/book.types";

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

    if(!resp.ok) {
      throw new Error("Något gick fel med att posta en lässtatus");
    } else {
      const data = await resp.json();

      return data;
    }
}