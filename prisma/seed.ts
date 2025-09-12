import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'   // ✅ ganti ke bcryptjs
import { slugify } from '../src/utils/slugify'

const prisma = new PrismaClient()

async function main() {
    console.log('🌱 Start seeding...')

    const pwd = await bcrypt.hash('password', 10) // ✅ bcryptjs hash

    // --- Users ---
    const admin = await prisma.user.upsert({
        where: { email: 'admin@example.com' },
        update: {},
        create: {
            email: 'admin@example.com',
            name: 'Super Admin',
            role: 'ADMIN',
            password: pwd,
            provider: 'credentials',   // ✅ tambahin
        },
    })

    const mentor = await prisma.user.upsert({
        where: { email: 'mentor@example.com' },
        update: {},
        create: {
            email: 'mentor@example.com',
            name: 'Mentor Jane',
            role: 'MENTOR',
            password: pwd,
            provider: 'credentials',   // ✅ tambahin
        },
    })

    const treasurer = await prisma.user.upsert({
        where: { email: 'treasurer@example.com' },
        update: {},
        create: {
            email: 'treasurer@example.com',
            name: 'Treasurer John',
            role: 'TREASURER',
            password: pwd,
            provider: 'credentials',   // ✅ tambahin
        },
    })

    const member = await prisma.user.upsert({
        where: { email: 'member@example.com' },
        update: {},
        create: {
            email: 'member@example.com',
            name: 'Member Alice',
            role: 'MEMBER',
            password: pwd,
            provider: 'credentials',   // ✅ tambahin
        },
    })

    // --- Categories ---
    const webDevCat = await prisma.category.upsert({
        where: { slug: 'web-development' },
        update: {},
        create: {
            name: 'Web Development',
            slug: 'web-development',
        },
    })

    const designCat = await prisma.category.upsert({
        where: { slug: 'design' },
        update: {},
        create: {
            name: 'Design',
            slug: 'design',
        },
    })

    // --- Courses with syllabus ---
    const course1Title = 'Intro to Web Development'
    const course1 = await prisma.course.upsert({
        where: { slug: slugify(course1Title) },
        update: {},
        create: {
            slug: slugify(course1Title),
            title: course1Title,
            subtitle: 'HTML, CSS & JavaScript basics',
            description: 'Belajar dasar-dasar web development.',
            mentorId: mentor.id,
            categoryId: webDevCat.id,
        },
    })

    const course2Title = 'UI/UX Fundamentals'
    const course2 = await prisma.course.upsert({
        where: { slug: slugify(course2Title) },
        update: {},
        create: {
            slug: slugify(course2Title),
            title: course2Title,
            subtitle: 'Design basics with Figma',
            description: 'Belajar fundamental UI/UX dan prototyping.',
            mentorId: mentor.id,
            categoryId: designCat.id,
        },
    })

    // --- Enrollment contoh ---
    await prisma.enrollment.upsert({
        where: { id: 'dummy-enroll-1' },
        update: {},
        create: {
            id: 'dummy-enroll-1',
            courseId: course1.id,
            userId: member.id,
            status: 'PENDING',
        },
    })

    console.log('✅ Seeding done')
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
