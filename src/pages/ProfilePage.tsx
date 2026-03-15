import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext"
import { getReadingStatus } from "../apiReq/ReadingLogApi";
import type { ReadingChoices, Book } from "../types/book.types";
import BookComponent from "../components/BookComponent";
import { getBookById } from "../apiReq/GoogleBooks";

import './ProfilePage.scss'

function ProfilePage() {
  //States definieras för sidan
const [toRead, setToRead] = useState<ReadingChoices []>([]);
const [reading, setReading] = useState<ReadingChoices []>([]);
const [read, setRead] = useState<ReadingChoices []>([]);
const [toReadBook, setToReadBook] = useState<Book[]>([]);
const [readBook, setReadBook] = useState<Book[]>([]);
const [readingBook, setReadingBook] = useState<Book[]>([]);

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  //Inloggad user hämtas in från useAuth
  const {user} = useAuth();

useEffect(() => {
  //Funktionen getUsersBooks körs om det finns en användare annars returneras inget
  const getUsersBooks = async () => {
    if(!user)
      return;

    //Om en användare är inloggad körs funktionen getReadingStatus
    try {
      const getUsersBookStatuses = await getReadingStatus();
      //Filtrera böcker på användare och specifik lässtatus
      //Hittar status som en användare har markerat med vill läsa
      const findToRead = getUsersBookStatuses.filter(
        (status) => status.user.id === Number(user.id) && status.status === "TOREAD"
      );
     //Hittar status som en användare har markerat med läst
    const findRead = getUsersBookStatuses.filter(
        (status) => status.user.id === Number(user.id) && status.status === "READ"
      );
     //Hittar status som en användare har markerat med läser
    const findReading = getUsersBookStatuses.filter(
        (status) => status.user.id === Number(user.id) && status.status === "READING"
      );
//Status markerade med vill läsa, läst eller läser sätts till ToRead, Read eller Reading
      setToRead(findToRead);
      setRead(findRead);
      setReading(findReading);
//Om något går fel visas ett felmeddelande
    } catch(error) {
      console.error("Kunde inte läsa in böcker.")
    }
  }
//Funktionen körs med argumentet user
  getUsersBooks();
}, [user]);

//Laddar in böcker
useEffect(() => {
  const loadBooks = async() => {
      try {
    setLoading(true);

    //Varje kategori av lässtatus hämtar in böcker från google books api med användarens lässtatus baserat på bokens id
    const [toReadBook, readBook, readingBook] = await Promise.all([
    //Hämtar böcker baserat på google books id från lässtatus som gås igenom med map-funktion så att alla böcker kan läsas in
      Promise.all(toRead.map((item) => getBookById(item.google_book_id))),
      Promise.all(read.map((item) => getBookById(item.google_book_id))),
      Promise.all(reading.map((item) => getBookById(item.google_book_id)))
    ]);

    //Böckerna sätts till de böcker med goole_books_id som hämtades in från lässtatus
    setToReadBook(toReadBook);
    setReadBook(readBook);
    setReadingBook(readingBook);

//Om något går fel visas ett felmeddelande
  } catch(error) {
    setError("Något gick fel när böckerna skulle läsas in");

    //Om allt går rätt sätts loading till false
  } finally {
    setLoading(false);
  }
  }

  //Om det finns böcker att hämta ska den göra det
  if(toRead.length > 0 || read.length > 0 || reading.length > 0) {
    loadBooks();
  }

}, [toRead, read, reading]);




  return (
    <div className="profile">
      <h1>Hej och välkommen {user?.username}</h1>
            {loading && <p className="loading">Läser in din information...</p>}
            {error && <p className="error">{error}</p>}
{/*Visar böcker som användaren läser just nu */}
      <h2>Just nu läser du</h2>
          <div className="profileBooks">
    {readingBook.map((book) => (
      <>
      <BookComponent key={book.id} id={book.id} title={book.volumeInfo.title} authors={book.volumeInfo.authors} image={book.volumeInfo.imageLinks?.thumbnail} showButton = {true} />      
      </>
    ))}
    </div>

{/*Visar böcker som användaren har läst och antal böcker */}
      <h2>Du har läst {readBook.length} böcker</h2>
      <div className="readBooks">
      {readBook.map((book) => (
      <div className="oneReadBook">
      <BookComponent key={book.id} id={book.id} title={book.volumeInfo.title} authors={book.volumeInfo.authors} image={book.volumeInfo.imageLinks?.thumbnail} showButton = {true} />      
      </div>
    ))}
    </div>          

{/*Visar böcker som användaren vill läsa */}
      <h2>Här är böckerna du vill läsa</h2>
      <div className="profileBooks">
    {toReadBook.map((book) => (
      <>
      <BookComponent key={book.id} id={book.id} title={book.volumeInfo.title} authors={book.volumeInfo.authors} image={book.volumeInfo.imageLinks?.thumbnail} showButton = {true} />      
      </>
    ))}
    </div>





    </div>
  )
}

export default ProfilePage