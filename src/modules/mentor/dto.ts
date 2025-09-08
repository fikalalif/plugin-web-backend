export interface CreateMentorDto {
    name: string;
    email: string;
    password?: string; // if not provided, generate
}

export interface UpdateMentorDto {
    name?: string;
    email?: string;
    password?: string;
}
