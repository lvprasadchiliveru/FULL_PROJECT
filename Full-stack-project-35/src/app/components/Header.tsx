import { useState } from 'react';
import { Search, Bell, User } from 'lucide-react';

interface HeaderProps {
  title: string;
  userName?: string;
  role?: string;
}

export function Header({ title, userName, role }: HeaderProps) {
  const displayName = userName ?? localStorage.getItem('name') ?? 'User';
  const displayRole = role ?? localStorage.getItem('role') ?? 'Role';
  const [showNotifications, setShowNotifications] = useState(false);


  return (
    <div className="glass-header h-16 fixed top-0 right-0 left-64 flex items-center justify-between px-8 z-10">
      <h1 className="text-blue-900">{title}</h1>

      <div className="flex items-center gap-6">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-600" size={20} />
          <input
            type="text"
            placeholder="Search..."
            className="pl-10 pr-4 py-2 rounded-xl bg-white/50 border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50 w-64"
          />
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-xl hover:bg-white/30 transition-all"
          >
            <Bell className="text-blue-900" size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 glass-card rounded-xl shadow-xl p-4">
              <h3 className="font-semibold text-blue-900 mb-3">Notifications</h3>
              <div className="space-y-3">
                <div className="p-3 bg-white/50 rounded-lg">
                  <p className="text-sm text-blue-900">New project submission received</p>
                  <p className="text-xs text-blue-600 mt-1">2 hours ago</p>
                </div>
                <div className="p-3 bg-white/50 rounded-lg">
                  <p className="text-sm text-blue-900">Group 3 completed milestone</p>
                  <p className="text-xs text-blue-600 mt-1">5 hours ago</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-3 pl-4 border-l border-white/30">
          <div className="text-right">
            <p className="text-sm text-blue-900">{displayName}</p>
            <p className="text-xs text-blue-600">{displayRole}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white">
            <User size={20} />
          </div>
        </div>
      </div>
    </div>
  );
}
