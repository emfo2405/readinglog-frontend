import { useState } from "react"
import type { Book } from "../types/book.types"

const [book, setBook] = useState<Book[] | []>([])
const [loading, setLoading] = useState<boolean>(false);
const [error, setError] = useState<string | null>(null);