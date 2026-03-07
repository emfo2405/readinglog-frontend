import type { ReadingChoices } from "../types/book.types";

//Funktion för posta en reading status
export const postChoices = async (newChoice: ReadingChoices) => {

    const token = localStorage.getItem("access");

    const resp = await fetch(`https://readinglog-65ok.onrender.com/api/readingstatus/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
        },
        body: JSON.stringify(newChoice)
    });

    if(!resp.ok) {
      throw new Error("Något gick fel med att posta en lässtatus");
    } else {
      const data = await resp.json();

      return data;
    }
}