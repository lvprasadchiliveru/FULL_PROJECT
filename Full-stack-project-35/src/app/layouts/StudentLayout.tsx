import { Outlet } from 'react-router';
import { Sidebar } from '../components/Sidebar';
import { Header } from '../components/Header';

export function StudentLayout() {
  return (
    <div className="min-h-screen">
      <Sidebar role="student" />
      <div className="ml-64">
        <Header title="Student Dashboard" userName="Alex Martinez" role="Student" />
        <main className="pt-20 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
