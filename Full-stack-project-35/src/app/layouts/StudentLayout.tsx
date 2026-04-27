import { Outlet } from 'react-router';
import { Sidebar } from '../components/Sidebar';
import { Header } from '../components/Header';

export function StudentLayout() {
  const userName = localStorage.getItem('name') || 'Student';
  const role = localStorage.getItem('role') === 'STUDENT' ? 'Student' : 'Student';

  return (
    <div className="min-h-screen">
      <Sidebar role="student" />
      <div className="ml-64">
        <Header title="Student Dashboard" userName={userName} role={role} />
        <main className="pt-20 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
