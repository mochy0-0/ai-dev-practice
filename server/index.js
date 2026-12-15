import express from 'express';
import session from 'express-session';
import db from './db.js';
import categoriesRouter from './routes/categories.js';
import itemsRouter, { AppError } from './routes/items.js';

if (!process.env.SESSION_SECRET) {
  console.error('環境変数 SESSION_SECRET が設定されていません。サーバーを起動できません。');
  process.exit(1);
}

const app = express();
const PORT = 3001;

app.use(express.json());
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: 'lax',
    },
  })
);

app.get('/api/health', (req, res, next) => {
  try {
    db.prepare('SELECT 1').get();
    res.json({ status: 'ok' });
  } catch (err) {
    next(err);
  }
});

app.use('/api/categories', categoriesRouter);
app.use('/api/items', itemsRouter);

app.use((err, req, res, _next) => {
  if (err instanceof AppError) {
    const errorBody = {
      code: err.code,
      message: err.message,
    };
    if (err.details !== undefined) {
      errorBody.details = err.details;
    }
    return res.status(err.status).json({ error: errorBody });
  }

  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      error: {
        code: 'VALIDATION_ERROR',
        message: '入力内容に誤りがあります',
      },
    });
  }

  console.error(err);
  return res.status(500).json({
    error: {
      code: 'INTERNAL_ERROR',
      message: 'サーバーでエラーが発生しました',
    },
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
