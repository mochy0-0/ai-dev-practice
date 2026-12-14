import { BrowserRouter, Link, Navigate, Route, Routes, useParams } from 'react-router-dom';
import Layout from './components/Layout.jsx';

function PlaceholderPage({ title }) {
  return (
    <section>
      <h1>{title}</h1>
      <p>未実装</p>
    </section>
  );
}

function ItemsPlaceholderPage() {
  return (
    <section>
      <h1>備品一覧</h1>
      <p>未実装</p>
      <p>
        <Link to="/items/1">備品詳細（サンプルID: 1）へ</Link>
      </p>
    </section>
  );
}

function ItemDetailPlaceholderPage() {
  const { id } = useParams();
  return (
    <section>
      <h1>備品詳細（ID: {id}）</h1>
      <p>未実装</p>
      <p>
        <Link to={`/items/${id}/edit`}>この備品を編集（仮）</Link>
      </p>
    </section>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Navigate to="/items" replace />} />
          <Route path="/login" element={<PlaceholderPage title="ログイン" />} />
          <Route path="/items" element={<ItemsPlaceholderPage />} />
          <Route path="/items/new" element={<PlaceholderPage title="備品登録" />} />
          <Route path="/items/:id" element={<ItemDetailPlaceholderPage />} />
          <Route path="/items/:id/edit" element={<PlaceholderPage title="備品編集" />} />
          <Route path="/overdue" element={<PlaceholderPage title="延滞一覧" />} />
          <Route path="/mypage" element={<PlaceholderPage title="マイページ" />} />
          <Route
            path="*"
            element={
              <section>
                <h1>ページが見つかりません</h1>
                <Link to="/items">備品一覧へ戻る</Link>
              </section>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
