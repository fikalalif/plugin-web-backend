import { EnrollmentStatus } from "@prisma/client";

export interface CreateEnrollmentDto {
    name: string;
    email: string;
    courseId?: string;
    courseSlug?: string;
}

export interface UpdateEnrollmentStatusDto {
    status: EnrollmentStatus;
}

export interface FilterEnrollmentDto {
    status?: EnrollmentStatus;
    courseId?: string;
    userId?: string;
}
