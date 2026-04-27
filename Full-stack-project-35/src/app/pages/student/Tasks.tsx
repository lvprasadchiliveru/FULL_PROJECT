import { useState } from 'react';
import { GlassCard } from '../../components/GlassCard';
import { Plus, Edit, Trash2, CheckCircle, Clock, AlertCircle } from 'lucide-react';

const tasks = [
  { id: 1, title: 'Design database schema', assignee: 'Alice Johnson', dueDate: '2026-02-25', priority: 'High', status: 'In Progress', project: 'Database Management' },
  { id: 2, title: 'Implement user authentication', assignee: 'Bob Smith', dueDate: '2026-02-28', priority: 'High', status: 'In Progress', project: 'Web Application' },
  { id: 3, title: 'Create wireframes', assignee: 'Carol Williams', dueDate: '2026-03-05', priority: 'Medium', status: 'Pending', project: 'Mobile App Design' },
  { id: 4, title: 'Write API documentation', assignee: 'David Brown', dueDate: '2026-03-01', priority: 'Low', status: 'Completed', project: 'Web Application' },
  { id: 5, title: 'Database testing', assignee: 'Alice Johnson', dueDate: '2026-03-08', priority: 'Medium', status: 'Pending', project: 'Database Management' },
];

export function StudentTasks() {
  const [filter, setFilter] = useState('all');

  const filteredTasks = filter === 'all' ? tasks : tasks.filter(task => task.status.toLowerCase().replace(' ', '') === filter);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-blue-900">My Tasks</h2>
          <p className="text-blue-700 mt-1">Manage and track your project tasks</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all">
          <Plus size={20} />
          Add Task
        </button>
      </div>

      {/* Filter Tabs */}
      <GlassCard className="p-2">
        <div className="flex items-center gap-2">
          {['all', 'pending', 'inprogress', 'completed'].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-lg transition-all ${
                filter === status
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                  : 'text-blue-900 hover:bg-white/50'
              }`}
            >
              {status === 'all' ? 'All Tasks' : status === 'inprogress' ? 'In Progress' : status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>
      </GlassCard>

      {/* Tasks Grid */}
      <div className="grid grid-cols-1 gap-4">
        {filteredTasks.map((task) => (
          <GlassCard key={task.id} className="hover:shadow-xl transition-all">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4 flex-1">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  task.status === 'Completed' ? 'bg-green-100 text-green-600' :
                  task.status === 'In Progress' ? 'bg-blue-100 text-blue-600' :
                  'bg-orange-100 text-orange-600'
                }`}>
                  {task.status === 'Completed' ? <CheckCircle size={20} /> :
                   task.status === 'In Progress' ? <Clock size={20} /> :
                   <AlertCircle size={20} />}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="text-blue-900">{task.title}</h4>
                    <span className={`px-3 py-1 rounded-full text-xs ${
                      task.priority === 'High' ? 'bg-red-100 text-red-700' :
                      task.priority === 'Medium' ? 'bg-orange-100 text-orange-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {task.priority}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs ${
                      task.status === 'Completed' ? 'bg-green-100 text-green-700' :
                      task.status === 'In Progress' ? 'bg-blue-100 text-blue-700' :
                      'bg-orange-100 text-orange-700'
                    }`}>
                      {task.status}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm text-blue-600">
                    <span>Project: {task.project}</span>
                    <span>•</span>
                    <span>Assigned to: {task.assignee}</span>
                    <span>•</span>
                    <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button className="p-2 rounded-lg bg-purple-100 text-purple-600 hover:bg-purple-200 transition-all">
                  <Edit size={18} />
                </button>
                <button className="p-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition-all">
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
