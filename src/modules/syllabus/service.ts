import { prisma } from "../../lib/prisma";
import { CreateSyllabusDTO, UpdateSyllabusDTO } from "./dto";

export const syllabusService = {
    async getByCourse(courseId: string) {
        return prisma.syllabus.findMany({
            where: { courseId },
            orderBy: { order: "asc" },
        });
    },

    async create(data: CreateSyllabusDTO) {
        return prisma.syllabus.create({ data });
    },

    async update(id: string, data: UpdateSyllabusDTO) {
        return prisma.syllabus.update({
            where: { id },
            data,
        });
    },

    async delete(id: string) {
        return prisma.syllabus.delete({ where: { id } });
    },
};
