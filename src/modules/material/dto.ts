export interface CreateMaterialDto {
    courseId: string;
    title: string;
    content?: string;
    order: number;
    // file handled via multipart
}

export interface UpdateMaterialDto {
    title?: string;
    content?: string;
    order?: number;
    // file handled via multipart
}
