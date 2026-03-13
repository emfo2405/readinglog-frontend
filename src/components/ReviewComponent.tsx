

type ReviewProps = {
    id: number;
    review: number;
    content?: string;
    username: string;
    createdAt: string;
};

function ReviewComponent({id, review, content, username, createdAt}: ReviewProps) {
    return (
        <div className="reviewDisplay" key={id}> 
        <h3>{review} <span className="material-symbols-outlined">star</span></h3>
        <p className="reviewComment">{content}</p>
        <p className="reviewInfo">{username} - {createdAt.slice(0,10)}</p>
</div>
    );
}

export default ReviewComponent;