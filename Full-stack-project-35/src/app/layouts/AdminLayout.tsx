import { Outlet } from 'react-router';
import { Sidebar } from '../components/Sidebar';
import { Header } from '../components/Header';

export function AdminLayout() {
  return (
    <div className="min-h-screen">
      <Sidebar role="admin" />
      <div className="ml-64">
        <Header title="Admin Dashboard" userName="Dr. Sarah Johnson" role="Teacher" />
        <main className="pt-20 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
