import { Outlet } from 'react-router';
import { Sidebar } from '../components/Sidebar';
import { Header } from '../components/Header';

export function AdminLayout() {
  const userName = localStorage.getItem('name') || 'Admin';
  const role = localStorage.getItem('role') === 'ADMIN' ? 'Teacher' : 'Admin';

  return (
    <div className="min-h-screen">
      <Sidebar role="admin" />
      <div className="ml-64">
        <Header title="Admin Dashboard" userName={userName} role={role} />
        <main className="pt-20 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
