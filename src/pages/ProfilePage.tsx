import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext"
import { getReadingStatus } from "../apiReq/ReadingLogApi";
import type { ReadingChoices, Book } from "../types/book.types";
import BookComponent from "../components/BookComponent";
import { getBookById } from "../apiReq/GoogleBooks";


function ProfilePage() {
const [toRead, setToRead] = useState<ReadingChoices []>([]);
const [reading, setReading] = useState<ReadingChoices []>([]);
const [read, setRead] = useState<ReadingChoices []>([]);
const [toReadBook, setToReadBook] = useState<Book[]>([]);
const [readBook, setReadBook] = useState<Book[]>([]);
const [readingBook, setReadingBook] = useState<Book[]>([]);

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const {user} = useAuth();

useEffect(() => {
  const getUsersBooks = async () => {
    if(!user)
      return;

    try {
      const getUsersBookStatuses = await getReadingStatus();
      //Filtrera böcker på användare och specifik lässtatus
      const findToRead = getUsersBookStatuses.filter(
        (status) => status.user.id === Number(user.id) && status.status === "TOREAD"
      );

    const findRead = getUsersBookStatuses.filter(
        (status) => status.user.id === Number(user.id) && status.status === "READ"
      );

    const findReading = getUsersBookStatuses.filter(
        (status) => status.user.id === Number(user.id) && status.status === "READING"
      );

      setToRead(findToRead);
      setRead(findRead);
      setReading(findReading);

    } catch(error) {
      console.error("Kunde inte läsa in böcker.")
    }
  }
  getUsersBooks();
}, [user]);

//Laddar in böcker
useEffect(() => {
  const loadBooks = async() => {
      try {
    setLoading(true);

    //Varje kategori av lässtatus hämtar in böcker från google books api med användarens lässtatus
    const [toReadBook, readBook, readingBook] = await Promise.all([
      Promise.all(toRead.map((item) => getBookById(item.google_book_id))),
      Promise.all(read.map((item) => getBookById(item.google_book_id))),
      Promise.all(reading.map((item) => getBookById(item.google_book_id)))
    ]);

    //Böckerna sätts till de böcker med goole_books_id som hämtades in
    setToReadBook(toReadBook);
    setReadBook(readBook);
    setReadingBook(readingBook);


  } catch(error) {
    setError("Något gick fel när böckerna skulle läsas in");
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
    <div>
      <h1>Hej och välkommen {user?.username}</h1>

      <h2>Här är böckerna du vill läsa</h2>
    {toReadBook.map((book) => (
      <>
      <BookComponent key={book.id} id={book.id} title={book.volumeInfo.title} authors={book.volumeInfo.authors} image={book.volumeInfo.imageLinks?.thumbnail} pageCount={book.volumeInfo.pageCount} printType={book.volumeInfo.printType} category={book.volumeInfo.mainCategory} rating={book.volumeInfo.averageRating} showButton = {true} />      
      </>
    ))}
      <h2>Här är böckerna du har läst</h2>
      {readBook.map((book) => (
      <>
      <BookComponent key={book.id} id={book.id} title={book.volumeInfo.title} authors={book.volumeInfo.authors} image={book.volumeInfo.imageLinks?.thumbnail} pageCount={book.volumeInfo.pageCount} printType={book.volumeInfo.printType} category={book.volumeInfo.mainCategory} rating={book.volumeInfo.averageRating} showButton = {true} />      
      </>
    ))}

      <h2>Här är böckerna du läser</h2>
    {readingBook.map((book) => (
      <>
      <BookComponent key={book.id} id={book.id} title={book.volumeInfo.title} authors={book.volumeInfo.authors} image={book.volumeInfo.imageLinks?.thumbnail} pageCount={book.volumeInfo.pageCount} printType={book.volumeInfo.printType} category={book.volumeInfo.mainCategory} rating={book.volumeInfo.averageRating} showButton = {true} />      
      </>
    ))}
    </div>
  )
}

export default ProfilePage