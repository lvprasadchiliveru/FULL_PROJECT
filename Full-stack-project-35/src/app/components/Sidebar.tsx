import { Link, useLocation, useNavigate } from 'react-router';
import { 
  LayoutDashboard, 
  FolderKanban, 
  Users, 
  TrendingUp, 
  FileCheck, 
  MessageSquare, 
  Settings, 
  LogOut,
  ListTodo,
  Target,
  UsersRound,
  Upload,
  User
} from 'lucide-react';

interface SidebarProps {
  role: 'admin' | 'student';
}

export function Sidebar({ role }: SidebarProps) {
  const location = useLocation();
  const navigate = useNavigate();

  const adminMenuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
    { icon: FolderKanban, label: 'Manage Projects', path: '/admin/projects' },
    { icon: Users, label: 'Assign Groups', path: '/admin/groups' },
    { icon: TrendingUp, label: 'Monitor Progress', path: '/admin/progress' },
    { icon: FileCheck, label: 'Submissions', path: '/admin/submissions' },
    { icon: MessageSquare, label: 'Feedback', path: '/admin/feedback' },
    { icon: Settings, label: 'Settings', path: '/admin/settings' },
  ];

  const studentMenuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/student' },
    { icon: FolderKanban, label: 'My Projects', path: '/student/projects' },
    { icon: ListTodo, label: 'Tasks', path: '/student/tasks' },
    { icon: Target, label: 'Milestones', path: '/student/milestones' },
    { icon: UsersRound, label: 'Team Members', path: '/student/team' },
    { icon: Upload, label: 'Submit Work', path: '/student/submit' },
    { icon: MessageSquare, label: 'Messages', path: '/student/messages' },
    { icon: User, label: 'Profile', path: '/student/profile' },
  ];

  const menuItems = role === 'admin' ? adminMenuItems : studentMenuItems;

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('name');
    localStorage.removeItem('userId');
    navigate('/');
  };

  return (
    <div className="glass-sidebar w-64 h-screen fixed left-0 top-0 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-white/20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white">
            <FolderKanban size={24} />
          </div>
          <div>
            <h2 className="font-semibold text-blue-900">UniProject</h2>
            <p className="text-xs text-blue-700">{role === 'admin' ? 'Teacher Portal' : 'Student Portal'}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                  : 'text-blue-900 hover:bg-white/30'
              }`}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-white/20">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50/50 w-full transition-all duration-200"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}
