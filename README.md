ДніпроАвтоклімат — сайт-каталог (стартовий шаблон)

Запуск локально:

1. Backend

```bash
cd backend
npm install
# заповнити .env за прикладом .env.example
npm run dev
```

2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Описание:

- Backend: Node.js + Express + Sequelize (PostgreSQL)
- Frontend: Next.js + Ant Design

Admin access:

- Set `ADMIN_TOKEN` in `backend/.env` to a secret value and `NEXT_PUBLIC_ADMIN_TOKEN` in frontend `.env.local` to same (for convenience only).
- Admin endpoints are under `/api/admin/*` and protected via `x-admin-token` header or `admin_token` query param.

Дальше: реализация CRUD, админки, фильтров, и интеграции email/Telegram.
