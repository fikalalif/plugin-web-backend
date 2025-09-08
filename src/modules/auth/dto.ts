export interface RegisterDto {
    name: string;
    email: string;
    password: string;
    role?: string; // default MEMBER kalau tidak ada
}

export interface LoginDto {
    email: string;
    password: string;
}
