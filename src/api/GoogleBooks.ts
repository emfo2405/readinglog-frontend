
const API_KEY = import.meta.env.VITE_GOOGLE_BOOKS_KEY

//Funktion för att hämta in böcker från google books api
export const getBooks = async (query: string) => {

    const resp = await fetch(`https://www.googleapis.com/books/v1/volumes?q=${query}&maxResults=20&key=${API_KEY}`)


    if(!resp.ok) {
      throw new Error("Något gick fel vid inhämtningen av böcker")
    }
      const data = await resp.json();
      return data.items || []

}