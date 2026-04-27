import { Link } from 'react-router';
import { GlassCard } from '../../components/GlassCard';
import { Eye, Users, Clock, CheckCircle } from 'lucide-react';

const projects = [
  { id: 1, title: 'Web Application Development', description: 'Build a full-stack web application', deadline: '2026-03-15', progress: 65, group: 'Group 1', status: 'In Progress' },
  { id: 2, title: 'Database Management System', description: 'Design and implement a relational database', deadline: '2026-03-10', progress: 90, group: 'Group 1', status: 'In Progress' },
  { id: 3, title: 'Mobile App Design', description: 'Create UI/UX designs for campus services', deadline: '2026-04-01', progress: 30, group: 'Group 1', status: 'In Progress' },
];

export function StudentProjects() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-blue-900">My Projects</h2>
        <p className="text-blue-700 mt-1">View and manage your assigned projects</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {projects.map((project) => (
          <GlassCard key={project.id} className="hover:shadow-xl transition-all">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-blue-900">{project.title}</h3>
                  <span className="px-3 py-1 rounded-full text-xs bg-blue-100 text-blue-700">{project.status}</span>
                </div>
                <p className="text-blue-700 mb-4">{project.description}</p>
                
                <div className="flex items-center gap-6 text-sm text-blue-600">
                  <div className="flex items-center gap-2">
                    <Users size={16} />
                    <span>{project.group}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={16} />
                    <span>Due: {new Date(project.deadline).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle size={16} />
                    <span>{project.progress}% Complete</span>
                  </div>
                </div>
              </div>

              <Link to={`/student/projects/${project.id}`} className="p-2 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200 transition-all">
                <Eye size={18} />
              </Link>
            </div>

            <div className="mt-4">
              <div className="flex items-center justify-between text-sm text-blue-700 mb-2">
                <span>Progress</span>
                <span>{project.progress}%</span>
              </div>
              <div className="h-2 bg-white/50 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-600 to-purple-600 rounded-full" style={{ width: `${project.progress}%` }}></div>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
