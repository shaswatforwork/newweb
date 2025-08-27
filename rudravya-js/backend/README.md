# RUDRAVYA Backend (Express + Prisma + PostgreSQL)

- JWT auth (email/password), `ADMIN_CODE` makes first admin.
- Products CRUD (admin).
- Orders (COD placeholder).
- S3 presigned uploads.
- Prices in paise (integers).

## Dev Quickstart

```bash
cp .env.example .env
npm i
npx prisma generate
npx prisma migrate dev --name init
npm run seed
npm run dev
```
