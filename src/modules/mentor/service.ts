import { PrismaClient, Role } from '@prisma/client';
import bcrypt from 'bcrypt';
import { CreateMentorDto, UpdateMentorDto } from './dto';

const prisma = new PrismaClient();

export class MentorService {
    async create(dto: CreateMentorDto) {
        const existing = await prisma.user.findUnique({ where: { email: dto.email } });
        if (existing) throw new Error('Email already used');

        const password = dto.password ?? Math.random().toString(36).slice(-10);
        const hash = await bcrypt.hash(password, 10);

        const user = await prisma.user.create({
            data: {
                name: dto.name,
                email: dto.email,
                password: hash,
                role: Role.MENTOR,
            },
        });

        return { user, rawPassword: dto.password ? null : password };
    }

    async list() {
        return prisma.user.findMany({ where: { role: 'MENTOR' } });
    }

    async getById(id: string) {
        return prisma.user.findUnique({ where: { id } });
    }

    async update(id: string, dto: UpdateMentorDto) {
        const data: any = {};
        if (dto.name) data.name = dto.name;
        if (dto.email) data.email = dto.email;
        if (dto.password) data.password = await bcrypt.hash(dto.password, 10);

        return prisma.user.update({ where: { id }, data });
    }

    async delete(id: string) {
        return prisma.user.delete({ where: { id } });
    }
}
