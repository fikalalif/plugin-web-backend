import { PrismaClient } from '@prisma/client';
import {slugify} from '../../utils/slugify';
import { CreateCategoryDto, UpdateCategoryDto } from './dto';

const prisma = new PrismaClient();

export class CategoryService {
    async getAll() {
        return prisma.category.findMany({
            include: { courses: true },
        });
    }

    async getById(id: string) {
        return prisma.category.findUnique({
            where: { id },
            include: { courses: true },
        });
    }

    async create(data: CreateCategoryDto) {
        return prisma.category.create({
            data: {
                name: data.name,
                slug: slugify(data.name),
            },
        });
    }

    async update(id: string, data: UpdateCategoryDto) {
        return prisma.category.update({
            where: { id },
            data: {
                ...data,
                slug: data.name ? slugify(data.name) : undefined,
            },
        });
    }

    async delete(id: string) {
        return prisma.category.delete({
            where: { id },
        });
    }
}
