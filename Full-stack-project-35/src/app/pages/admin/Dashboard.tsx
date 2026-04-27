import { GlassCard } from '../../components/GlassCard';
import { FolderKanban, Users, TrendingUp, FileCheck, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const stats = [
  { label: 'Total Projects', value: '12', icon: FolderKanban, color: 'from-blue-500 to-blue-600', trend: '+3 this month' },
  { label: 'Active Projects', value: '8', icon: TrendingUp, color: 'from-purple-500 to-purple-600', trend: '4 in progress' },
  { label: 'Total Students', value: '156', icon: Users, color: 'from-cyan-500 to-cyan-600', trend: '32 groups' },
  { label: 'Pending Reviews', value: '15', icon: FileCheck, color: 'from-orange-500 to-orange-600', trend: 'needs attention' },
];

const projectData = [
  { name: 'Project A', completed: 85, inProgress: 15 },
  { name: 'Project B', completed: 65, inProgress: 35 },
  { name: 'Project C', completed: 90, inProgress: 10 },
  { name: 'Project D', completed: 45, inProgress: 55 },
  { name: 'Project E', completed: 70, inProgress: 30 },
];

const weeklyActivity = [
  { day: 'Mon', submissions: 12, reviews: 8 },
  { day: 'Tue', submissions: 15, reviews: 10 },
  { day: 'Wed', submissions: 8, reviews: 12 },
  { day: 'Thu', submissions: 18, reviews: 15 },
  { day: 'Fri', submissions: 22, reviews: 18 },
  { day: 'Sat', submissions: 5, reviews: 8 },
  { day: 'Sun', submissions: 3, reviews: 5 },
];

const recentActivity = [
  { id: 1, type: 'submission', group: 'Group 5', project: 'Web App Development', time: '10 minutes ago', status: 'pending' },
  { id: 2, type: 'milestone', group: 'Group 2', project: 'Mobile App Design', time: '1 hour ago', status: 'completed' },
  { id: 3, type: 'submission', group: 'Group 8', project: 'Database Project', time: '2 hours ago', status: 'pending' },
  { id: 4, type: 'comment', group: 'Group 1', project: 'AI Research', time: '3 hours ago', status: 'info' },
];

export function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <GlassCard key={index} className="hover:shadow-xl transition-all duration-300">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-blue-700 text-sm mb-1">{stat.label}</p>
                  <h3 className="text-blue-900 mb-1">{stat.value}</h3>
                  <p className="text-xs text-blue-600">{stat.trend}</p>
                </div>
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white shadow-lg`}>
                  <Icon size={24} />
                </div>
              </div>
            </GlassCard>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Project Progress Chart */}
        <GlassCard>
          <h3 className="text-blue-900 mb-4">Project Progress Overview</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={projectData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.2)" />
              <XAxis dataKey="name" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip 
                contentStyle={{ 
                  background: 'rgba(255, 255, 255, 0.9)', 
                  border: '1px solid rgba(148, 163, 184, 0.2)',
                  borderRadius: '12px',
                  backdropFilter: 'blur(12px)'
                }} 
              />
              <Bar dataKey="completed" fill="#3b82f6" radius={[8, 8, 0, 0]} />
              <Bar dataKey="inProgress" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Weekly Activity Chart */}
        <GlassCard>
          <h3 className="text-blue-900 mb-4">Weekly Activity</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={weeklyActivity}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.2)" />
              <XAxis dataKey="day" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip 
                contentStyle={{ 
                  background: 'rgba(255, 255, 255, 0.9)', 
                  border: '1px solid rgba(148, 163, 184, 0.2)',
                  borderRadius: '12px',
                  backdropFilter: 'blur(12px)'
                }} 
              />
              <Line type="monotone" dataKey="submissions" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="reviews" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      {/* Recent Activity and Notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <GlassCard className="lg:col-span-2">
          <h3 className="text-blue-900 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-center gap-4 p-4 bg-white/50 rounded-xl hover:bg-white/70 transition-all">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  activity.status === 'pending' ? 'bg-orange-100 text-orange-600' :
                  activity.status === 'completed' ? 'bg-green-100 text-green-600' :
                  'bg-blue-100 text-blue-600'
                }`}>
                  {activity.status === 'pending' ? <Clock size={20} /> :
                   activity.status === 'completed' ? <CheckCircle2 size={20} /> :
                   <AlertCircle size={20} />}
                </div>
                <div className="flex-1">
                  <p className="text-blue-900">{activity.group} - {activity.project}</p>
                  <p className="text-sm text-blue-600">{activity.time}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs ${
                  activity.status === 'pending' ? 'bg-orange-100 text-orange-700' :
                  activity.status === 'completed' ? 'bg-green-100 text-green-700' :
                  'bg-blue-100 text-blue-700'
                }`}>
                  {activity.status}
                </span>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Quick Actions */}
        <GlassCard>
          <h3 className="text-blue-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full p-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all text-left">
              <p className="font-medium">Create New Project</p>
              <p className="text-sm text-blue-100">Set up a new group project</p>
            </button>
            <button className="w-full p-4 bg-white/50 rounded-xl hover:bg-white/70 transition-all text-left">
              <p className="font-medium text-blue-900">Review Submissions</p>
              <p className="text-sm text-blue-600">15 pending reviews</p>
            </button>
            <button className="w-full p-4 bg-white/50 rounded-xl hover:bg-white/70 transition-all text-left">
              <p className="font-medium text-blue-900">Send Feedback</p>
              <p className="text-sm text-blue-600">Provide group feedback</p>
            </button>
            <button className="w-full p-4 bg-white/50 rounded-xl hover:bg-white/70 transition-all text-left">
              <p className="font-medium text-blue-900">View Reports</p>
              <p className="text-sm text-blue-600">Generate progress reports</p>
            </button>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
