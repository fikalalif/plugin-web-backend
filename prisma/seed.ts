import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt'
import { slugify } from '../src/utils/slugify'

const prisma = new PrismaClient()

async function main() {
    console.log('🌱 Start seeding...')

    const pwd = await bcrypt.hash('password', 10)

    // --- Users ---
    const admin = await prisma.user.upsert({
        where: { email: 'admin@example.com' },
        update: {},
        create: {
            email: 'admin@example.com',
            name: 'Super Admin',
            role: 'ADMIN',
            password: pwd,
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
            mentorId: mentor.id, // relasi ke mentor
            categoryId: webDevCat.id,
            faqs: {
                create: [
                    { question: 'Apakah ada sertifikat?', answer: 'Ya, sertifikat digital akan diberikan.' },
                    { question: 'Berapa durasi kursus?', answer: '4 minggu' },
                ],
            },
            discussions: {
                create: [
                    { author: 'Alice', title: 'Video tidak bisa diputar', body: 'Video lesson 2 error' },
                ],
            },
            reviews: {
                create: [
                    { user: 'Cici', rating: 5, text: 'Bagus sekali!' },
                ],
            },
            syllabus: {
                create: [
                    { order: 1, title: 'Pengenalan HTML', content: 'Dasar struktur HTML.' },
                    { order: 2, title: 'CSS Styling', content: 'Cara menggunakan CSS untuk mempercantik halaman.' },
                    { order: 3, title: 'Dasar JavaScript', content: 'Belajar variabel, fungsi, dan event handling.' },
                    { order: 4, title: 'Mini Project', content: 'Membuat halaman web sederhana.' },
                ],
            },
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
            mentorId: mentor.id, // tetap bisa pakai mentor yang sama
            categoryId: designCat.id,
            syllabus: {
                create: [
                    { order: 1, title: 'Intro to UI/UX', content: 'Apa itu UI dan UX?' },
                    { order: 2, title: 'Design Principles', content: 'Belajar prinsip desain dasar.' },
                    { order: 3, title: 'Wireframing', content: 'Membuat wireframe untuk aplikasi.' },
                    { order: 4, title: 'Prototyping', content: 'Membuat prototype interaktif dengan Figma.' },
                ],
            },
        },
    })

    // --- Enrollment contoh ---
    await prisma.enrollment.upsert({
        where: { id: 'dummy-enroll-1' }, // upsert butuh unique, pakai id dummy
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
