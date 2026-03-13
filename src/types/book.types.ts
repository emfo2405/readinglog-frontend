export interface Book {
    id: string
    volumeInfo: {
        title: string
        authors?: string []
        imageLinks?: {
            thumbnail?: string
        }
    pageCount: number
    printType: string 
    mainCategory: string 
    averageRating: number
    }
}

export interface ReadingChoices {
    id: number;
    user: {
        id: number,
        email: string,
        username: string
    }
    google_book_id: string;
    status: string;
    pages_read?: number;
    started_at?: string;
    finished_at?: string; 
}

export interface newReadingChoice {
    google_book_id: string;
    status: string;
    pages_read?: number;
    started_at?: string;
    finished_at?: string; 
}

export interface ErrorData {
    status?: string;
    pages_read?: string;
    started_at?: string;
    finished_at?: string;
}

export interface ReviewErrorData {
    review?: string;
    comment?: string;
}

export interface ReviewData {
        id: number;
    user: {
        id: number,
        email: string,
        username: string
    }
    google_book_id: string;
    content?: string;
    review: number;
    created_at: string;
}

export interface newReviewData {
    google_book_id: string;
    content?: string;
    review: number;
}