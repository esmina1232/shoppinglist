# Smart Shopping List — Итоговый проект

Проект состоит из двух папок: `server/` (Express + MongoDB) и `client/` (React).

Quick start:

1. Backend

```
cd server
npm install
copy .env.example .env
# заполните MONGO_URI и JWT_SECRET
npm run dev
```

2. Frontend (пример: можно использовать Vite or CRA; здесь предоставлены исходники)

```
cd client
npm install
# собрать/запустить в зависимости от выбранного набора инструментов
```

Сервер содержит: регистрация, логин (JWT), CRUD для сущности Item с проверкой владельца.
Клиент: минимальный React с авторизацией, хранением JWT в localStorage и защищёнными маршрутами.
