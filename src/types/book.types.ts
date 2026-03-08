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
    userId: string;
    bookId: string;
    status: string;
    pages_read?: number;
    started_at?: Date;
    finished_at?: Date; 
}

export interface newReadingChoice {
    userId: string;
    bookId: string;
    status: string;
    pages_read?: number;
    started_at?: Date;
    finished_at?: Date; 
}

export interface ErrorData {
    status?: string;
    pages_read?: string;
    started_at?: string;
    finished_at?: string;
}