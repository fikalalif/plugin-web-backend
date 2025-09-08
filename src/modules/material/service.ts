import { PrismaClient } from '@prisma/client';
import { CreateMaterialDto, UpdateMaterialDto } from './dto';
import { uploadToCloudinary } from '../../lib/cloudinary';

const prisma = new PrismaClient();

export class MaterialService {
    async create(dto: CreateMaterialDto, fileBuffer?: Buffer, filename?: string) {
        // validate course exists
        const course = await prisma.course.findUnique({ where: { id: dto.courseId } });
        if (!course) throw new Error('Course not found');

        // optional upload
        let fileUrl: string | null = null;
        if (fileBuffer && filename) {
            const res = await uploadToCloudinary(fileBuffer, filename);
            fileUrl = res.url;
        }

        const material = await prisma.material.create({
            data: {
                courseId: dto.courseId,
                title: dto.title,
                content: dto.content ?? '',
                order: dto.order,
                fileUrl,
            },
        });

        return material;
    }

    async update(id: string, dto: UpdateMaterialDto, fileBuffer?: Buffer, filename?: string) {
        const existing = await prisma.material.findUnique({ where: { id } });
        if (!existing) throw new Error('Material not found');

        let fileUrl = existing.fileUrl;
        if (fileBuffer && filename) {
            const res = await uploadToCloudinary(fileBuffer, filename);
            fileUrl = res.url;
        }

        const updated = await prisma.material.update({
            where: { id },
            data: {
                title: dto.title ?? existing.title,
                content: dto.content ?? existing.content,
                order: dto.order ?? existing.order,
                fileUrl,
            },
        });

        return updated;
    }

    async delete(id: string) {
        const m = await prisma.material.delete({ where: { id } });
        return m;
    }

    async listByCourse(courseId: string) {
        return prisma.material.findMany({
            where: { courseId },
            orderBy: { order: 'asc' },
        });
    }

    async getById(id: string) {
        return prisma.material.findUnique({ where: { id } });
    }
}
