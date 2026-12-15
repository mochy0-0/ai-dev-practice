import { Router } from 'express';
import db from '../db.js';

const router = Router();

export class AppError extends Error {
  constructor(status, code, message, details) {
    super(message);
    this.name = 'AppError';
    this.status = status;
    this.code = code;
    if (details !== undefined) {
      this.details = details;
    }
  }
}

function parsePositiveInt(value) {
  if (typeof value === 'number') {
    return Number.isSafeInteger(value) && value > 0 ? value : null;
  }
  if (typeof value === 'string' && /^\d+$/.test(value)) {
    const parsed = Number(value);
    return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : null;
  }
  return null;
}

function validateItemInput(body, { isCreate }) {
  const { code, name, category_id, note } = body ?? {};
  const details = [];

  if (isCreate && (typeof code !== 'string' || !/^[A-Z]{2,4}-[0-9]{4}$/.test(code))) {
    details.push({
      field: 'code',
      message: '備品コードは「英大文字2〜4文字-数字4桁」で入力してください',
    });
  }

  const trimmedName = typeof name === 'string' ? name.trim() : '';
  if (trimmedName.length < 1 || trimmedName.length > 50) {
    details.push({
      field: 'name',
      message: '備品名は1〜50文字で入力してください',
    });
  }

  const categoryId = parsePositiveInt(category_id);
  const categoryExists =
    categoryId !== null && Boolean(db.prepare('SELECT id FROM categories WHERE id = ?').get(categoryId));
  if (!categoryExists) {
    details.push({
      field: 'category_id',
      message: 'カテゴリを選択してください',
    });
  }

  let normalizedNote = null;
  if (note !== undefined && note !== null) {
    if (typeof note !== 'string' || note.length > 200) {
      details.push({
        field: 'note',
        message: '備考は200文字以内で入力してください',
      });
    } else {
      normalizedNote = note;
    }
  }

  if (details.length > 0) {
    throw new AppError(400, 'VALIDATION_ERROR', '入力内容に誤りがあります', details);
  }

  return {
    code,
    name: trimmedName,
    category_id: categoryId,
    note: normalizedNote,
  };
}

function createItemNotFoundError() {
  return new AppError(404, 'NOT_FOUND', '指定された備品は存在しません');
}

router.get('/', (req, res, next) => {
  try {
    const items = db
      .prepare(
        `
        SELECT
          i.id,
          i.code,
          i.name,
          i.category_id,
          c.name AS category_name,
          i.status,
          i.note
        FROM items i
        JOIN categories c ON i.category_id = c.id
        WHERE i.status != ?
        ORDER BY i.id
        `
      )
      .all('retired');

    res.json({
      items,
      total: items.length,
      page: 1,
      total_pages: 1,
    });
  } catch (err) {
    next(err);
  }
});

router.get('/:id', (req, res, next) => {
  try {
    const itemId = parsePositiveInt(req.params.id);
    if (itemId === null) {
      throw createItemNotFoundError();
    }

    const item = db
      .prepare(
        `
        SELECT
          i.id,
          i.code,
          i.name,
          i.category_id,
          c.name AS category_name,
          i.status,
          i.note,
          l.id AS loan_id,
          l.user_id,
          u.name AS user_name,
          l.due_date
        FROM items i
        JOIN categories c ON i.category_id = c.id
        LEFT JOIN loans l ON l.item_id = i.id AND l.returned_at IS NULL
        LEFT JOIN users u ON u.id = l.user_id
        WHERE i.id = ?
        `
      )
      .get(itemId);

    if (!item) {
      throw createItemNotFoundError();
    }

    return res.json(item);
  } catch (err) {
    return next(err);
  }
});

router.post('/', (req, res, next) => {
  try {
    const { code, name, category_id, note } = validateItemInput(req.body, { isCreate: true });

    const existing = db.prepare('SELECT id FROM items WHERE code = ?').get(code);
    if (existing) {
      throw new AppError(409, 'CONFLICT', 'この備品コードはすでに使われています');
    }

    const result = db
      .prepare('INSERT INTO items (code, name, category_id, note) VALUES (?, ?, ?, ?)')
      .run(code, name, category_id, note);

    const created = db
      .prepare(
        `
        SELECT
          i.id,
          i.code,
          i.name,
          i.category_id,
          c.name AS category_name,
          i.status,
          i.note
        FROM items i
        JOIN categories c ON i.category_id = c.id
        WHERE i.id = ?
        `
      )
      .get(Number(result.lastInsertRowid));

    return res.status(201).json(created);
  } catch (err) {
    return next(err);
  }
});

router.put('/:id', (req, res, next) => {
  try {
    const itemId = parsePositiveInt(req.params.id);
    if (itemId === null) {
      throw createItemNotFoundError();
    }

    const existing = db.prepare('SELECT id FROM items WHERE id = ?').get(itemId);
    if (!existing) {
      throw createItemNotFoundError();
    }

    const { name, category_id, note } = validateItemInput(req.body, { isCreate: false });

    db.prepare('UPDATE items SET name = ?, category_id = ?, note = ? WHERE id = ?').run(
      name,
      category_id,
      note,
      itemId
    );

    const updated = db
      .prepare(
        `
        SELECT
          i.id,
          i.code,
          i.name,
          i.category_id,
          c.name AS category_name,
          i.status,
          i.note
        FROM items i
        JOIN categories c ON i.category_id = c.id
        WHERE i.id = ?
        `
      )
      .get(itemId);

    return res.json(updated);
  } catch (err) {
    return next(err);
  }
});

router.delete('/:id', (req, res, next) => {
  try {
    const itemId = parsePositiveInt(req.params.id);
    if (itemId === null) {
      throw createItemNotFoundError();
    }

    const existing = db.prepare('SELECT id, status FROM items WHERE id = ?').get(itemId);
    if (!existing) {
      throw createItemNotFoundError();
    }

    if (existing.status === 'lent') {
      throw new AppError(409, 'CONFLICT', '貸出中の備品は廃棄できません');
    }

    db.prepare('UPDATE items SET status = ? WHERE id = ?').run('retired', itemId);
    return res.status(204).end();
  } catch (err) {
    return next(err);
  }
});

export default router;
