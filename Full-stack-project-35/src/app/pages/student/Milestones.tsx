import { GlassCard } from '../../components/GlassCard';
import { CheckCircle, Circle, Clock } from 'lucide-react';

const milestones = [
  { id: 1, title: 'Phase 1: Planning & Research', description: 'Project planning, research, and requirement gathering', status: 'completed', dueDate: '2026-02-10', completedDate: '2026-02-08' },
  { id: 2, title: 'Phase 2: Design', description: 'UI/UX design, database schema, and architecture planning', status: 'completed', dueDate: '2026-02-20', completedDate: '2026-02-19' },
  { id: 3, title: 'Phase 3: Development', description: 'Implementation of core features and functionality', status: 'in-progress', dueDate: '2026-03-05', completedDate: null },
  { id: 4, title: 'Phase 4: Testing', description: 'Unit testing, integration testing, and bug fixes', status: 'pending', dueDate: '2026-03-15', completedDate: null },
  { id: 5, title: 'Phase 5: Deployment', description: 'Final deployment and documentation', status: 'pending', dueDate: '2026-03-25', completedDate: null },
];

export function StudentMilestones() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-blue-900">Project Milestones</h2>
        <p className="text-blue-700 mt-1">Track progress through project phases</p>
      </div>

      {/* Progress Overview */}
      <GlassCard>
        <h3 className="text-blue-900 mb-4">Overall Progress</h3>
        <div className="mb-4">
          <div className="flex items-center justify-between text-sm text-blue-700 mb-2">
            <span>2 of 5 milestones completed</span>
            <span>40%</span>
          </div>
          <div className="h-3 bg-white/50 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-blue-600 to-purple-600 rounded-full" style={{ width: '40%' }}></div>
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="p-4 bg-green-100/50 rounded-xl text-center">
            <p className="text-2xl text-green-700 mb-1">2</p>
            <p className="text-sm text-green-600">Completed</p>
          </div>
          <div className="p-4 bg-blue-100/50 rounded-xl text-center">
            <p className="text-2xl text-blue-700 mb-1">1</p>
            <p className="text-sm text-blue-600">In Progress</p>
          </div>
          <div className="p-4 bg-orange-100/50 rounded-xl text-center">
            <p className="text-2xl text-orange-700 mb-1">2</p>
            <p className="text-sm text-orange-600">Pending</p>
          </div>
        </div>
      </GlassCard>

      {/* Milestone Timeline */}
      <div className="space-y-4">
        {milestones.map((milestone, index) => (
          <GlassCard key={milestone.id} className={`hover:shadow-xl transition-all ${
            milestone.status === 'completed' ? 'opacity-75' : ''
          }`}>
            <div className="flex items-start gap-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                milestone.status === 'completed' ? 'bg-green-100 text-green-600' :
                milestone.status === 'in-progress' ? 'bg-blue-100 text-blue-600' :
                'bg-gray-100 text-gray-400'
              }`}>
                {milestone.status === 'completed' ? <CheckCircle size={24} /> :
                 milestone.status === 'in-progress' ? <Clock size={24} /> :
                 <Circle size={24} />}
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h4 className="text-blue-900">{milestone.title}</h4>
                  <span className={`px-3 py-1 rounded-full text-xs ${
                    milestone.status === 'completed' ? 'bg-green-100 text-green-700' :
                    milestone.status === 'in-progress' ? 'bg-blue-100 text-blue-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {milestone.status === 'in-progress' ? 'In Progress' : milestone.status.charAt(0).toUpperCase() + milestone.status.slice(1)}
                  </span>
                </div>
                
                <p className="text-blue-700 mb-3">{milestone.description}</p>
                
                <div className="flex items-center gap-4 text-sm text-blue-600">
                  <span>Due: {new Date(milestone.dueDate).toLocaleDateString()}</span>
                  {milestone.completedDate && (
                    <>
                      <span>•</span>
                      <span>Completed: {new Date(milestone.completedDate).toLocaleDateString()}</span>
                    </>
                  )}
                </div>

                {milestone.status === 'in-progress' && (
                  <button className="mt-3 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all">
                    Mark as Complete
                  </button>
                )}
              </div>
            </div>

            {index < milestones.length - 1 && (
              <div className="ml-6 mt-4 border-l-2 border-blue-300/50 h-4"></div>
            )}
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
