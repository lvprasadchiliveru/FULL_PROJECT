import { GlassCard } from '../../components/GlassCard';
import { TrendingUp, TrendingDown, Activity } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

const projectProgress = [
  { project: 'Web App', planning: 100, design: 90, development: 65, testing: 40, deployment: 20 },
  { project: 'Mobile App', planning: 100, design: 80, development: 45, testing: 20, deployment: 0 },
  { project: 'Database', planning: 100, design: 100, development: 100, testing: 95, deployment: 90 },
  { project: 'AI Research', planning: 50, design: 30, development: 10, testing: 0, deployment: 0 },
];

const groupPerformance = [
  { group: 'Group 1', completed: 8, inProgress: 3, delayed: 1 },
  { group: 'Group 2', completed: 6, inProgress: 4, delayed: 2 },
  { group: 'Group 3', completed: 10, inProgress: 2, delayed: 0 },
  { group: 'Group 4', completed: 5, inProgress: 5, delayed: 3 },
  { group: 'Group 5', completed: 7, inProgress: 4, delayed: 1 },
];

export function AdminProgress() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-blue-900">Monitor Progress</h2>
        <p className="text-blue-700 mt-1">Track project milestones and group performance</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassCard>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-700 mb-1">On Track</p>
              <h3 className="text-blue-900">75%</h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center text-green-600">
              <TrendingUp size={24} />
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-700 mb-1">At Risk</p>
              <h3 className="text-blue-900">15%</h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600">
              <Activity size={24} />
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-700 mb-1">Delayed</p>
              <h3 className="text-blue-900">10%</h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center text-red-600">
              <TrendingDown size={24} />
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard>
          <h3 className="text-blue-900 mb-4">Group Performance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={groupPerformance}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.2)" />
              <XAxis dataKey="group" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip contentStyle={{ background: 'rgba(255, 255, 255, 0.9)', border: '1px solid rgba(148, 163, 184, 0.2)', borderRadius: '12px' }} />
              <Bar dataKey="completed" fill="#10b981" radius={[8, 8, 0, 0]} />
              <Bar dataKey="inProgress" fill="#3b82f6" radius={[8, 8, 0, 0]} />
              <Bar dataKey="delayed" fill="#ef4444" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>

        <GlassCard>
          <h3 className="text-blue-900 mb-4">Project Phase Progress</h3>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={projectProgress[0] ? Object.entries(projectProgress[0]).filter(([key]) => key !== 'project').map(([phase, value]) => ({ phase, value })) : []}>
              <PolarGrid stroke="rgba(148, 163, 184, 0.2)" />
              <PolarAngleAxis dataKey="phase" stroke="#64748b" />
              <PolarRadiusAxis stroke="#64748b" />
              <Radar name="Progress" dataKey="value" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
            </RadarChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      {/* Detailed Progress */}
      <GlassCard>
        <h3 className="text-blue-900 mb-4">Detailed Project Progress</h3>
        <div className="space-y-4">
          {projectProgress.map((project, idx) => (
            <div key={idx} className="p-4 bg-white/50 rounded-xl">
              <h4 className="text-blue-900 mb-3">{project.project}</h4>
              <div className="grid grid-cols-5 gap-4">
                {Object.entries(project).filter(([key]) => key !== 'project').map(([phase, value]) => (
                  <div key={phase}>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-blue-700 capitalize">{phase}</span>
                      <span className="text-blue-900">{value}%</span>
                    </div>
                    <div className="h-2 bg-white/50 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${value === 100 ? 'bg-green-500' : value >= 50 ? 'bg-blue-500' : 'bg-orange-500'}`} style={{ width: `${value}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
