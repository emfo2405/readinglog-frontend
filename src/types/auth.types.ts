//Struktur för en användare
export interface User {
    id: string,
    email: string,
    username: string
}

//Struktur för vad som behövs för en inloggning
export interface LoginCredentials {
    username: string,
    password: string
}

//Struktur för vad som fås tillbaka vid en autentisering
export interface AuthResponse {
    user: User,
    access: string,
    refresh: string
}

//Struktur för autentiseringskontext
export interface AuthContextType {
    user: User | null,
    login: (Credentials: LoginCredentials) => Promise<void>;
    logout: () => void;
}

//Struktur för en användares information vid registrering
export interface setUser {
    email: string,
    username: string,
    password: string,
    password2: string
}

//Struktur för felmeddelanden
export interface errorUser {
    email?: string,
    username?: string,
    password?: string
}