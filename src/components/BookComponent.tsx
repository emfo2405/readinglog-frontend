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
        <div key={id}>
        <h2>{title}</h2>
        {authors && <h3>{authors}</h3>} 
        {image && <img src={image}></img>}
        {pageCount && <p>Antal sidor: {pageCount}</p>}
        {printType && <p>Typ av bok: {printType}</p>}
        {category && <p>Kategori: {category}</p>}
        {rating && <p>Betyg: {rating}</p>}
</div>
    );
}

export default BookComponent;

