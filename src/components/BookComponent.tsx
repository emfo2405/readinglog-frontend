type BookProps = {
    id: string;
    title: string;
    authors?: string [];
    image?: string;
    pageCount: number; 
    printType: string;
    category: string;
    rating: number;
};

function BookComponent({id, title, authors, image, pageCount, printType, category, rating}: BookProps) {
    return (
        <div key={id}>
        <h2>{title}</h2>
        <h3>{authors}</h3>
        <img src={image}></img>
        <p>Antal sidor: {pageCount}</p>
        <p>Typ av bok: {printType}</p>
        <p>Kategori: {category}</p>
        <p>Betyg: {rating}</p>
</div>
    );
}

export default BookComponent;

