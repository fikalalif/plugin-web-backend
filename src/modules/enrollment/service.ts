import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';
import {CreateEnrollmentDto, UpdateEnrollmentStatusDto, EnrollmentStatus, FilterEnrollmentDto} from './dto';
import { MailerService } from '../mailer/service';

const prisma = new PrismaClient();
const mailer = new MailerService();

export class EnrollmentService {
    /**
     * (PUBLIC) Member daftar course via landing page (tanpa login):
     * - resolve course dari courseId atau courseSlug
     * - jika user belum ada -> create user role MEMBER + kirim welcome email
     * - create enrollment status PENDING
     */
    async enroll(dto: CreateEnrollmentDto) {
        const course =
            dto.courseId
                ? await prisma.course.findUnique({ where: { id: dto.courseId } })
                : dto.courseSlug
                    ? await prisma.course.findUnique({ where: { slug: dto.courseSlug } })
                    : null;

        if (!course) throw new Error('Course tidak ditemukan');

        let user = await prisma.user.findUnique({ where: { email: dto.email } });

        let generatedPassword: string | null = null;
        if (!user) {
            generatedPassword = Math.random().toString(36).slice(-10);
            const hash = await bcrypt.hash(generatedPassword, 10);

            user = await prisma.user.create({
                data: {
                    email: dto.email,
                    name: dto.name,
                    password: hash,
                    role: 'MEMBER',
                },
            });

            try {
                await mailer.sendWelcomeEmail(user.email, user.name, generatedPassword);
            } catch {}
        }

        const enrollment = await prisma.enrollment.create({
            data: {
                userId: user.id,
                courseId: course.id,
                status: 'PENDING',
            },
            include: {
                user: { select: { id: true, name: true, email: true } },
                course: { select: { id: true, title: true, slug: true } },
            },
        });

        return enrollment;
    }

    /**
     * (ADMIN, MENTOR) Lihat pendaftar pada course tertentu
     */
    async listByCourse(
        courseId: string,
        requester: { id: string; role: 'ADMIN' | 'MENTOR' | 'TREASURER' | 'MEMBER'; name: string }
    ) {
        if (requester.role === 'MENTOR') {
            const course = await prisma.course.findFirst({
                where: { id: courseId, mentorName: requester.name },
                select: { id: true },
            });
            if (!course) throw new Error('Anda tidak berhak melihat enrollment course ini');
        } else if (requester.role !== 'ADMIN') {
            throw new Error('Forbidden');
        }

        return prisma.enrollment.findMany({
            where: { courseId },
            include: {
                user: { select: { id: true, name: true, email: true } },
                course: { select: { id: true, title: true, slug: true } },
            },
            orderBy: { createdAt: 'desc' },
        });
    }

    /**
     * (ADMIN, MENTOR) Ubah status pendaftaran
     */
    async listAll(user: { id: string; role: string }, filter: FilterEnrollmentDto) {
        const { status, courseId, userId } = filter;

        let where: any = {};
        if (status) where.status = status;
        if (courseId) where.courseId = courseId;
        if (userId) where.userId = userId;

        if (user.role === "ADMIN") {
            return prisma.enrollment.findMany({
                where,
                include: {
                    course: { include: { category: true, mentor: true } },
                    user: true,
                },
            });
        }

        if (user.role === "MENTOR") {
            return prisma.enrollment.findMany({
                where: {
                    ...where,
                    course: {
                        mentorId: user.id,
                    },
                },
                include: {
                    course: { include: { category: true, mentor: true } },
                    user: true,
                },
            });
        }

        throw new Error("FORBIDDEN");
    }

    async updateStatus(id: string, data: UpdateEnrollmentStatusDto) {
        return prisma.enrollment.update({
            where: { id },
            data: { status: data.status },
        });
    }

    /**
     * (MEMBER) Lihat enrollment miliknya
     */
    async getMine(userId: string) {
        return prisma.enrollment.findMany({
            where: { userId },
            include: { course: true },
        });
    }
}
