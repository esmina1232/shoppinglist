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

---

**Деплой и мониторинг (пошагово)**

1) Создать MongoDB Atlas
- Зарегистрируйтесь на https://www.mongodb.com/cloud/atlas
- Создайте кластер (Free tier OK)
- Database Access → Create Database User (запомните user/password)
- Network Access → Add IP Address: добавьте ваш IP или 0.0.0.0/0 для теста
- Connect → Connect your application → скопируйте URI

Пример строки подключения:
```
mongodb+srv://<user>:<password>@cluster0.abcdef.mongodb.net/shoppinglist?retryWrites=true&w=majority
```

2) Обновите `server/.env` (создайте файл, если нет)
```
MONGO_URI=mongodb+srv://user:password@cluster0.abcdef.mongodb.net/shoppinglist?retryWrites=true&w=majority
PORT=5000
JWT_SECRET=your_jwt_secret
```

3) Локальная проверка
```
cd server
npm install
npm start
# или через pm2 (практика):
pm2 start ecosystem.config.js --env production
pm2 list
pm2 logs shoppinglist-server
pm2 monit
```

4) Деплой backend на Render
- В Render: New → Web Service → Connect to GitHub → выберите `esmina1232/shoppinglist`
- Root Directory: `server`
- Start Command: `npm start`
- Environment → add `MONGO_URI`, `JWT_SECRET`, `PORT` если нужно
- Create Web Service → дождитесь деплоя → получите URL `https://<name>.onrender.com`

5) Деплой frontend на Vercel
- Vercel → New Project → Import Git Repository → выберите `esmina1232/shoppinglist`
- Root Directory: `client`
- Framework: Vite (build command `npm run build`, output `dist`)
- Environment Variables: `VITE_API_URL` = `https://<your-backend-on-render>`
- Deploy → получите URL `https://<your-app>.vercel.app`

6) Проверка
- Откройте фронтенд URL от Vercel — зарегистрируйтесь/войдите и проверьте CRUD
- Если ошибки — смотрите логи Render и Vercel, проверьте `MONGO_URI` и `JWT_SECRET`

7) PM2 (практическая часть)
- Установите pm2 глобально:
```
npm install -g pm2
```
- Запустите сервис локально (пример):
```
cd server
pm2 start ecosystem.config.js --env production
pm2 list
pm2 logs shoppinglist-server
pm2 monit
pm2 save
pm2 startup
```

Если нужен я — могу провести вас через создание Atlas / настройку Render и Vercel шаг за шагом и помочь проверить, дать ссылки.
