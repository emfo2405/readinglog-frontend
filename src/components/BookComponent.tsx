import { Link } from "react-router-dom";
//Props för en bok-komponent
type BookProps = {
    id: string;
    title: string;
    authors?: string [];
    image?: string;
    pageCount?: number; 
    printType?: string;
    category?: string;
    rating?: number;
    showButton?: boolean;
};

//En bok-komponent ska få in argument från BookProps och struktureras med div och element nedan
function BookComponent({id, title, authors, image, pageCount, printType, category, rating, showButton = true}: BookProps) {
    return (
        <div className="bookDisplay" key={id}>
        {image && <img src={image}></img>}  
        <h2>{title}</h2>
        {authors && <h3>{authors}</h3>} 
        {pageCount && <p>Antal sidor: {pageCount}</p>}
        {printType && <p>Format: {printType}</p>}
        {category && <p>Kategori: {category}</p>}
        {rating && <p>Google-betyg: {rating} <span className="material-symbols-outlined">star</span></p>}

        {showButton && (
        <Link to={`/books/${id}`} className="showPost">Visa boken</Link>    
        )}
        
</div>
    );
}

export default BookComponent;

