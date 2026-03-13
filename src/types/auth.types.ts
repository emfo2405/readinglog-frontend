export interface User {
    id: string,
    email: string,
    username: string
}

export interface LoginCredentials {
    username: string,
    password: string
}

export interface AuthResponse {
    user: User,
    access: string,
    refresh: string
}

export interface AuthContextType {
    user: User | null,
    login: (Credentials: LoginCredentials) => Promise<void>;
    logout: () => void;
}

export interface setUser {
    email: string,
    username: string,
    password: string,
    password2: string
}

export interface errorUser {
    email?: string,
    username?: string,
    password?: string
}