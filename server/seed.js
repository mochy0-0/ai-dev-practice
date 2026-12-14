import db from './db.js';

/**
 * 日本時間（Asia/Tokyo）での今日の YYYY-MM-DD を取得する
 */
function getTodayJst() {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Tokyo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

/**
 * YYYY-MM-DD 形式の日付文字列に指定日数を加算した YYYY-MM-DD を返す
 */
function addDays(dateStr, offsetDays) {
  const [year, month, day] = dateStr.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day + offsetDays));
  return date.toISOString().slice(0, 10);
}

const today = getTodayJst();

const categories = ['ノートPC', 'モニター', 'プロジェクター', 'その他'];

const items = [
  { code: 'PC-0001', name: 'ThinkPad X1 Carbon', category: 'ノートPC', status: 'lent', note: '総務管理・開発用' },
  { code: 'PC-0002', name: 'MacBook Air M3', category: 'ノートPC', status: 'lent', note: '営業プレゼン用' },
  { code: 'PC-0003', name: 'Dell Latitude 5440', category: 'ノートPC', status: 'available', note: null },
  { code: 'MON-0001', name: 'Dell 27インチ 4Kモニター', category: 'モニター', status: 'lent', note: 'USB-Cケーブル付属' },
  { code: 'MON-0002', name: 'LG 24インチ フルHDモニター', category: 'モニター', status: 'available', note: null },
  { code: 'MON-0003', name: 'EIZO FlexScan 27インチ', category: 'モニター', status: 'available', note: 'デザイン確認用' },
  { code: 'PRJ-0001', name: 'EPSON 旧型プロジェクター', category: 'プロジェクター', status: 'retired', note: 'ランプ故障のため廃棄' },
  { code: 'PRJ-0002', name: 'EPSON EB-FH52', category: 'プロジェクター', status: 'available', note: '会議室持ち出し可' },
  { code: 'PRJ-0003', name: 'Anker Nebula Cosmos', category: 'プロジェクター', status: 'available', note: '小型モバイル機' },
  { code: 'ETC-0001', name: 'ロジクール Webカメラ C920', category: 'その他', status: 'available', note: null },
  { code: 'ETC-0002', name: 'サンワサプライ 会議用スピーカーフォン', category: 'その他', status: 'available', note: null },
  { code: 'ETC-0003', name: 'エレコム 電源タップ（5m）', category: 'その他', status: 'available', note: 'イベント用' },
];

const PLACEHOLDER_PASSWORD_HASH = 'placeholder_password_hash';

const users = [
  { name: '総務 太郎', email: 'admin@example.com', department: '総務部', role: 'admin', password_hash: PLACEHOLDER_PASSWORD_HASH },
  { name: '佐藤 花子', email: 'sato@example.com', department: '開発部', role: 'user', password_hash: PLACEHOLDER_PASSWORD_HASH },
  { name: '鈴木 一郎', email: 'suzuki@example.com', department: '営業部', role: 'user', password_hash: PLACEHOLDER_PASSWORD_HASH },
  { name: '高橋 美咲', email: 'takahashi@example.com', department: '企画部', role: 'user', password_hash: PLACEHOLDER_PASSWORD_HASH },
];

const loans = [
  {
    itemCode: 'PC-0001',
    userEmail: 'sato@example.com',
    lentAt: `${addDays(today, -10)} 09:30:00`,
    dueDate: addDays(today, -1),
    returnedAt: null,
  },
  {
    itemCode: 'PC-0002',
    userEmail: 'suzuki@example.com',
    lentAt: `${addDays(today, -5)} 13:15:00`,
    dueDate: today,
    returnedAt: null,
  },
  {
    itemCode: 'MON-0001',
    userEmail: 'takahashi@example.com',
    lentAt: `${addDays(today, -2)} 10:00:00`,
    dueDate: addDays(today, 7),
    returnedAt: null,
  },
  {
    itemCode: 'PC-0003',
    userEmail: 'sato@example.com',
    lentAt: `${addDays(today, -20)} 11:00:00`,
    dueDate: addDays(today, -10),
    returnedAt: `${addDays(today, -11)} 16:45:00`,
  },
  {
    itemCode: 'PRJ-0002',
    userEmail: 'suzuki@example.com',
    lentAt: `${addDays(today, -15)} 14:00:00`,
    dueDate: addDays(today, -5),
    returnedAt: `${addDays(today, -6)} 17:20:00`,
  },
];

db.exec('BEGIN');
try {
  db.exec('DELETE FROM loans; DELETE FROM items; DELETE FROM users; DELETE FROM categories;');

  const hasSequenceTable = db
    .prepare("SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = ?")
    .get('sqlite_sequence');
  if (hasSequenceTable) {
    const resetSeqStmt = db.prepare('DELETE FROM sqlite_sequence WHERE name = ?');
    for (const tableName of ['categories', 'items', 'users', 'loans']) {
      resetSeqStmt.run(tableName);
    }
  }

  const insertCategoryStmt = db.prepare('INSERT INTO categories (name) VALUES (?)');
  const categoryIds = new Map();
  for (const name of categories) {
    const result = insertCategoryStmt.run(name);
    categoryIds.set(name, Number(result.lastInsertRowid));
  }

  const insertItemStmt = db.prepare(
    'INSERT INTO items (code, name, category_id, status, note) VALUES (?, ?, ?, ?, ?)'
  );
  const itemIds = new Map();
  for (const item of items) {
    const result = insertItemStmt.run(
      item.code,
      item.name,
      categoryIds.get(item.category),
      item.status,
      item.note
    );
    itemIds.set(item.code, Number(result.lastInsertRowid));
  }

  const insertUserStmt = db.prepare(
    'INSERT INTO users (name, email, department, role, password_hash) VALUES (?, ?, ?, ?, ?)'
  );
  const userIds = new Map();
  for (const user of users) {
    const result = insertUserStmt.run(
      user.name,
      user.email,
      user.department,
      user.role,
      user.password_hash
    );
    userIds.set(user.email, Number(result.lastInsertRowid));
  }

  const insertLoanStmt = db.prepare(
    'INSERT INTO loans (item_id, user_id, lent_at, due_date, returned_at) VALUES (?, ?, ?, ?, ?)'
  );
  for (const loan of loans) {
    insertLoanStmt.run(
      itemIds.get(loan.itemCode),
      userIds.get(loan.userEmail),
      loan.lentAt,
      loan.dueDate,
      loan.returnedAt
    );
  }

  db.exec('COMMIT');
  console.log(
    `シードデータを投入しました: categories=${categories.length}, items=${items.length}, users=${users.length}, loans=${loans.length}`
  );
} catch (err) {
  db.exec('ROLLBACK');
  console.error('シードデータの投入に失敗しました:', err);
  process.exit(1);
}
