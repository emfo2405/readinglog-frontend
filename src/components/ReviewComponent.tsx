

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
        <h2>{review} - {content}</h2>
        <p>{content}</p>
        <p>{username} - {createdAt}</p>
</div>
    );
}

export default ReviewComponent;