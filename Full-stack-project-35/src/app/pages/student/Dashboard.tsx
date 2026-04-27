import { GlassCard } from '../../components/GlassCard';
import { FolderKanban, ListTodo, Clock, CheckCircle2, AlertCircle, Target } from 'lucide-react';

const stats = [
  { label: 'My Projects', value: '3', icon: FolderKanban, color: 'from-blue-500 to-blue-600' },
  { label: 'Active Tasks', value: '12', icon: ListTodo, color: 'from-purple-500 to-purple-600' },
  { label: 'Completed', value: '8', icon: CheckCircle2, color: 'from-green-500 to-green-600' },
  { label: 'Upcoming Deadlines', value: '5', icon: Clock, color: 'from-orange-500 to-orange-600' },
];

const assignedProjects = [
  {
    id: 1,
    title: 'Web Application Development',
    description: 'Build a full-stack web application using React and Node.js',
    deadline: '2026-03-15',
    progress: 65,
    status: 'In Progress',
    group: 'Group 1'
  },
  {
    id: 2,
    title: 'Database Management System',
    description: 'Design and implement a relational database for library management',
    deadline: '2026-03-10',
    progress: 90,
    status: 'In Progress',
    group: 'Group 1'
  },
  {
    id: 3,
    title: 'Mobile App Design',
    description: 'Create UI/UX designs for a campus services mobile app',
    deadline: '2026-04-01',
    progress: 30,
    status: 'In Progress',
    group: 'Group 1'
  },
];

const upcomingDeadlines = [
  { task: 'Database Schema Design', project: 'Database Management System', dueDate: '2026-02-25', priority: 'high' },
  { task: 'Frontend Component Development', project: 'Web Application Development', dueDate: '2026-02-28', priority: 'medium' },
  { task: 'User Research Report', project: 'Mobile App Design', dueDate: '2026-03-05', priority: 'low' },
];

const recentActivity = [
  { type: 'submission', message: 'Your group submitted Database Design Document', time: '2 hours ago' },
  { type: 'feedback', message: 'New feedback received on Web App Project', time: '5 hours ago' },
  { type: 'task', message: 'Task "API Development" marked as complete', time: '1 day ago' },
  { type: 'milestone', message: 'Milestone "Phase 2" completed', time: '2 days ago' },
];

export function StudentDashboard() {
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
                  <h3 className="text-blue-900">{stat.value}</h3>
                </div>
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white shadow-lg`}>
                  <Icon size={24} />
                </div>
              </div>
            </GlassCard>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Assigned Projects */}
        <div className="lg:col-span-2 space-y-6">
          <GlassCard>
            <h3 className="text-blue-900 mb-4">My Assigned Projects</h3>
            <div className="space-y-4">
              {assignedProjects.map((project) => (
                <div key={project.id} className="p-4 bg-white/50 rounded-xl hover:bg-white/70 transition-all cursor-pointer">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-1">
                        <h4 className="text-blue-900">{project.title}</h4>
                        <span className="px-3 py-1 rounded-full text-xs bg-blue-100 text-blue-700">
                          {project.group}
                        </span>
                      </div>
                      <p className="text-sm text-blue-600 mb-2">{project.description}</p>
                      <p className="text-xs text-blue-600">Due: {new Date(project.deadline).toLocaleDateString()}</p>
                    </div>
                  </div>
                  
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-sm text-blue-700 mb-2">
                      <span>Progress</span>
                      <span>{project.progress}%</span>
                    </div>
                    <div className="h-2 bg-white/50 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Recent Activity */}
          <GlassCard>
            <h3 className="text-blue-900 mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {recentActivity.map((activity, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 bg-white/50 rounded-xl">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    activity.type === 'submission' ? 'bg-blue-100 text-blue-600' :
                    activity.type === 'feedback' ? 'bg-purple-100 text-purple-600' :
                    activity.type === 'task' ? 'bg-green-100 text-green-600' :
                    'bg-orange-100 text-orange-600'
                  }`}>
                    {activity.type === 'submission' ? <FolderKanban size={16} /> :
                     activity.type === 'feedback' ? <AlertCircle size={16} /> :
                     activity.type === 'task' ? <CheckCircle2 size={16} /> :
                     <Target size={16} />}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-blue-900">{activity.message}</p>
                    <p className="text-xs text-blue-600">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Sidebar - Deadlines and Quick Actions */}
        <div className="space-y-6">
          {/* Upcoming Deadlines */}
          <GlassCard>
            <h3 className="text-blue-900 mb-4">Upcoming Deadlines</h3>
            <div className="space-y-3">
              {upcomingDeadlines.map((deadline, idx) => (
                <div key={idx} className="p-3 bg-white/50 rounded-xl">
                  <div className="flex items-start justify-between mb-1">
                    <p className="text-sm text-blue-900 font-medium">{deadline.task}</p>
                    <span className={`px-2 py-0.5 rounded-full text-xs ${
                      deadline.priority === 'high' ? 'bg-red-100 text-red-700' :
                      deadline.priority === 'medium' ? 'bg-orange-100 text-orange-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {deadline.priority}
                    </span>
                  </div>
                  <p className="text-xs text-blue-600 mb-1">{deadline.project}</p>
                  <div className="flex items-center gap-1 text-xs text-blue-700">
                    <Clock size={12} />
                    <span>{new Date(deadline.dueDate).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Quick Actions */}
          <GlassCard>
            <h3 className="text-blue-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full p-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all text-left">
                <p className="font-medium text-sm">Submit Work</p>
                <p className="text-xs text-blue-100">Upload your project files</p>
              </button>
              <button className="w-full p-3 bg-white/50 rounded-xl hover:bg-white/70 transition-all text-left">
                <p className="font-medium text-sm text-blue-900">View Tasks</p>
                <p className="text-xs text-blue-600">12 active tasks</p>
              </button>
              <button className="w-full p-3 bg-white/50 rounded-xl hover:bg-white/70 transition-all text-left">
                <p className="font-medium text-sm text-blue-900">Team Chat</p>
                <p className="text-xs text-blue-600">3 unread messages</p>
              </button>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
