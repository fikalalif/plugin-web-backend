export interface CreateSyllabusDTO {
    title: string;
    content: string;
    order: number;
    courseId: string;
}

export interface UpdateSyllabusDTO {
    title?: string;
    content?: string;
    order?: number;
}
