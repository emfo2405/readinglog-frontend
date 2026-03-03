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