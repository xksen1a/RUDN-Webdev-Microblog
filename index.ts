import express, { Request, Response, NextFunction } from 'express';
import { usersRouter } from './src/routes/users.routes.ts';
import { postsRouter } from './src/routes/posts.routes.ts';
import { commentsRouter } from './src/routes/comments.routes.ts';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

app.use('/users', usersRouter);
app.use('/posts', postsRouter);
app.use('/comments', commentsRouter);

app.use((req: Request, res: Response) => {
  res.status(404).json({ error: `Маршрут ${req.method} ${req.url} не найден` });
});

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(err);
  res.status(500).json({ error: 'Внутренняя ошибка сервера' });
});

app.listen(PORT, () => {
  console.log(`Сервер запущен на порту ${PORT}`);
});
