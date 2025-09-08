export interface CreateCourseDto {
    slug?: string;
    title: string;
    subtitle?: string;
    description?: string;
    coverUrl?: string;
    categoryId: string;
    mentorId: string;
    mentorName?: string; // optional snapshot
    syllabus?: { title: string; content: string; order: number }[];
}

export interface UpdateCourseDto {
    title?: string;
    subtitle?: string;
    description?: string;
    coverUrl?: string;
    categoryId?: string;
    mentorId?: string;
    mentorName?: string;
    syllabus?: { id?: string; title: string; content: string; order: number }[]; // optional replace/upsert
}
