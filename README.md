LMS Backend (Express + TypeScript + Prisma + Postgres)

Setup (local dev):
1. cd lms-backend-final
2. npm install
3. npx prisma generate
4. npx prisma migrate dev --name init
5. npx prisma db seed
6. npm run dev

Notes:
- Database uses SQLite by default (DATABASE_URL in .env.example). To use MySQL, update datasource in prisma/schema.prisma and DATABASE_URL in .env.
- Seed creates dummy users: admin@example.com, mentor@example.com, treasurer@example.com, member@example.com (password: password).
