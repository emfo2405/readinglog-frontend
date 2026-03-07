import { Link } from "react-router-dom";

type BookProps = {
    id: string;
    title: string;
    authors?: string [];
    image?: string;
    pageCount?: number; 
    printType?: string;
    category?: string;
    rating?: number;
};

function BookComponent({id, title, authors, image, pageCount, printType, category, rating}: BookProps) {
    return (
        <div className="bookDisplay" key={id}>
        {image && <img src={image}></img>}  
        <h2>{title}</h2>
        {authors && <h3>{authors}</h3>} 
        {pageCount && <p>Antal sidor: {pageCount}</p>}
        {printType && <p>Typ av bok: {printType}</p>}
        {category && <p>Kategori: {category}</p>}
        {rating && <p>Betyg: {rating}</p>}

        <Link to={`/books/${id}`} className="showPost">Visa hela inlägget</Link>
</div>
    );
}

export default BookComponent;

