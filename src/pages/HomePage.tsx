import './HomePage.scss'
import { useEffect, useState } from "react"
import type { Book } from "../types/book.types";
import BookComponent from "../components/BookComponent";
import { getBooks } from "../apiReq/GoogleBooks";
import { NavLink } from "react-router-dom"

const HomePage = () => {
  //States definieras för sidan
  const [book, setBook] = useState<Book[]>([])
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  //Sätter en default query för de böcker som ska visas på startsidan och begränsar det till 3 böcker
  const defaultQuery = "subject:fiction"
  const results = 3;

    useEffect(() => {
    loadBooks(defaultQuery, results);
}, []);

//Funktion för att ladda in böckerna från google books api
const loadBooks = async (query: string, results: number) => {

  try {
    //Meddelande om att böcker laddas in sätts till true
      setLoading(true);

    //Böcker läses in med defaultQuery och results som argument
      const books = await getBooks(query, results);

    //book sätts till de böcker som laddades in och error sätts till null
      setBook(books);
      setError(null);

    //Om något går fel sätts error-meddelande
  } catch (error) {
    setError("Något gick fel när böckerna skulle läsas in...")

    //När allt är klart sätts loading-meddelande till false
  } finally {
    setLoading(false);
  }
}

//Det som ska returneras av sidan
  return (
    //Div med titel, bild och inledande text
    <div>
        <h1 className='mainHeading'>Bokcirkeln</h1>

        <div className='startHeader'>
          <img src='/bookpile4.jpg'></img>
          <p>Välkommen till bokcirkeln!<br/>
          På den här sidan kan du hålla kolla på alla böcker du läser,
          har läst eller vill läsa. Du kan också lämna betyg på böcker 
          och se vad andra har lämnat för betyg på de böcker du är 
          intresserad av. För att ta del av alla funktioner behöver du skapa 
          ett konto och sedan får du tillgång till både en egen profil 
          och all funktionalitet vi erbjuder.
          </p>
        </div>
    {/* Presentation av de böcker som lästes in med getBooks*/}
        <div className='startBook'>
          <h2>Den här veckan är klassisk fiction populärt</h2>
    {loading && <p className="loading">Läser in böcker...</p>}
    {error && <p className="error">{error}</p>}  
    <div className='bookRespDesign'>            
          <div className='bookList'>
    {/*Böckerna skrivs ut med Bookcomponent och data skickas in i den*/}
    {book.map((book) => (
        <BookComponent key={book.id} id={book.id} title={book.volumeInfo.title} authors={book.volumeInfo.authors} image={book.volumeInfo.imageLinks?.thumbnail}/>
    ))}
      {/*Länk till att visa fler böcker */}
      </div>
          </div>
          <div className='buttonDiv'>
        <NavLink className="toBooks" to="/books">Visa fler böcker</NavLink>             
          </div>
 
        </div>
    </div>
  )
}

export default HomePage