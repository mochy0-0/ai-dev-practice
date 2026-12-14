import { Link, Outlet } from 'react-router-dom';

function Layout() {
  return (
    <div style={{ fontFamily: 'sans-serif', minHeight: '100vh' }}>
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 24px',
          borderBottom: '1px solid #ddd',
          gap: '16px',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px', flexWrap: 'wrap' }}>
          <Link to="/items" style={{ fontWeight: 'bold', fontSize: '1.1rem', textDecoration: 'none', color: '#111' }}>
            備品貸出管理システム
          </Link>
          <nav style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <Link to="/items">備品一覧</Link>
            <Link to="/items/new">備品登録</Link>
            <Link to="/overdue">延滞一覧</Link>
            <Link to="/mypage">マイページ</Link>
            <Link to="/login">ログイン</Link>
          </nav>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span>未ログイン（仮）</span>
          <button type="button" disabled>
            ログアウト
          </button>
        </div>
      </header>

      <main style={{ padding: '24px' }}>
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
