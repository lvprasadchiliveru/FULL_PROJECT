import { GlassCard } from '../../components/GlassCard';
import { User, Mail, Lock, Bell, Save } from 'lucide-react';

export function AdminSettings() {
  const fullName = localStorage.getItem('name') || 'Admin';
  const email = localStorage.getItem('username') || '';

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-blue-900">Settings</h2>
        <p className="text-blue-700 mt-1">Manage your account and preferences</p>
      </div>

      {/* Profile Settings */}
      <GlassCard>
        <h3 className="text-blue-900 mb-4">Profile Information</h3>
        <form className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="flex items-center gap-2 text-blue-900 mb-2">
                <User size={18} />
                Full Name
              </label>
              <input
                type="text"
                defaultValue={fullName}
                className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-blue-900 mb-2">
                <Mail size={18} />
                Email Address
              </label>
              <input
                type="email"
                defaultValue={email}
                className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              />
            </div>
          </div>

          <div>
            <label className="block text-blue-900 mb-2">Department</label>
            <input
              type="text"
              defaultValue="Computer Science"
              className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            />
          </div>

          <button type="submit" className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all">
            <Save size={20} />
            Save Changes
          </button>
        </form>
      </GlassCard>

      {/* Security Settings */}
      <GlassCard>
        <h3 className="text-blue-900 mb-4">Security Settings</h3>
        <form className="space-y-4">
          <div>
            <label className="flex items-center gap-2 text-blue-900 mb-2">
              <Lock size={18} />
              Current Password
            </label>
            <input
              type="password"
              className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-blue-900 mb-2">
              <Lock size={18} />
              New Password
            </label>
            <input
              type="password"
              className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-blue-900 mb-2">
              <Lock size={18} />
              Confirm New Password
            </label>
            <input
              type="password"
              className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            />
          </div>

          <button type="submit" className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all">
            <Save size={20} />
            Update Password
          </button>
        </form>
      </GlassCard>

      {/* Notification Preferences */}
      <GlassCard>
        <h3 className="text-blue-900 mb-4 flex items-center gap-2">
          <Bell size={20} />
          Notification Preferences
        </h3>
        <div className="space-y-3">
          <label className="flex items-center gap-3 p-3 bg-white/50 rounded-xl cursor-pointer hover:bg-white/70 transition-all">
            <input type="checkbox" defaultChecked className="w-4 h-4 rounded text-blue-600" />
            <div>
              <p className="text-blue-900">Email notifications</p>
              <p className="text-sm text-blue-600">Receive email updates about project submissions</p>
            </div>
          </label>

          <label className="flex items-center gap-3 p-3 bg-white/50 rounded-xl cursor-pointer hover:bg-white/70 transition-all">
            <input type="checkbox" defaultChecked className="w-4 h-4 rounded text-blue-600" />
            <div>
              <p className="text-blue-900">Push notifications</p>
              <p className="text-sm text-blue-600">Get notified about pending reviews</p>
            </div>
          </label>

          <label className="flex items-center gap-3 p-3 bg-white/50 rounded-xl cursor-pointer hover:bg-white/70 transition-all">
            <input type="checkbox" className="w-4 h-4 rounded text-blue-600" />
            <div>
              <p className="text-blue-900">Weekly summary</p>
              <p className="text-sm text-blue-600">Receive weekly project progress reports</p>
            </div>
          </label>
        </div>
      </GlassCard>
    </div>
  );
}
