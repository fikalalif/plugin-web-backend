import { PrismaClient } from '@prisma/client';
import { CreateCourseDto, UpdateCourseDto } from './dto';
import { slugify } from '../../utils/slugify';

const prisma = new PrismaClient();

export class CourseService {
    async create(dto: CreateCourseDto) {
        // ensure mentor exists & role MENTOR
        const mentor = await prisma.user.findUnique({ where: { id: dto.mentorId } });
        if (!mentor || mentor.role !== 'MENTOR') throw new Error('Invalid mentor');

        // ensure at least 4 syllabus items if provided
        if (dto.syllabus && dto.syllabus.length < 4) throw new Error('Syllabus must contain at least 4 items');

        const slug = dto.slug ?? slugify(dto.title);

        const course = await prisma.course.create({
            data: {
                slug,
                title: dto.title,
                subtitle: dto.subtitle,
                description: dto.description,
                coverUrl: dto.coverUrl,
                categoryId: dto.categoryId,
                mentorId: dto.mentorId,
                // keep mentorName snapshot if provided
                ...(dto.mentorName ? { mentorName: dto.mentorName } : {}),
                syllabus: dto.syllabus ? { create: dto.syllabus.map(s => ({ title: s.title, content: s.content, order: s.order })) } : undefined,
            },
            include: { syllabus: true, mentor: { select: { id: true, name: true, email: true } } },
        });

        return course;
    }

    async list() {
        return prisma.course.findMany({
            include: {
                mentor: { select: { id: true, name: true } },
                syllabus: { orderBy: { order: 'asc' } },
            },
            orderBy: { createdAt: 'desc' },
        });
    }

    async getById(id: string) {
        return prisma.course.findUnique({
            where: { id },
            include: {
                mentor: { select: { id: true, name: true } },
                syllabus: { orderBy: { order: 'asc' } },
                materials: { orderBy: { order: 'asc' } },
                category: true,
            },
        });
    }

    async update(id: string, dto: UpdateCourseDto, requester: { id: string; role: string; name?: string }) {
        const existing = await prisma.course.findUnique({ where: { id } });
        if (!existing) throw new Error('Course not found');

        // if requester is mentor, ensure he owns the course
        if (requester.role === 'MENTOR' && existing.mentorId !== requester.id) throw new Error('Forbidden');

        // if syllabus provided, ensure >=4
        if (dto.syllabus && dto.syllabus.length < 4) throw new Error('Syllabus must contain at least 4 items');

        // upsert syllabus items (simple approach: delete and recreate) — safer for demo
        if (dto.syllabus) {
            await prisma.syllabus.deleteMany({ where: { courseId: id } });
        }

        const updated = await prisma.course.update({
            where: { id },
            data: {
                title: dto.title,
                subtitle: dto.subtitle,
                description: dto.description,
                coverUrl: dto.coverUrl,
                categoryId: dto.categoryId,
                mentorId: dto.mentorId,
                mentorName: dto.mentorName,
                syllabus: dto.syllabus ? { create: dto.syllabus.map(s => ({ title: s.title, content: s.content, order: s.order })) } : undefined,
            },
            include: { mentor: { select: { id: true, name: true } }, syllabus: true },
        });

        return updated;
    }

    async delete(id: string) {
        return prisma.course.delete({ where: { id } });
    }
}
