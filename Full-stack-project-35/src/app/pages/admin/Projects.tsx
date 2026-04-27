import { Link } from 'react-router';
import { GlassCard } from '../../components/GlassCard';
import { Plus, Eye, Edit, Trash2, Users, Clock, CheckCircle } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Web Application Development',
    description: 'Build a full-stack web application using React and Node.js',
    deadline: '2026-03-15',
    status: 'In Progress',
    groups: 5,
    progress: 65,
  },
  {
    id: 2,
    title: 'Mobile App Design Project',
    description: 'Design and prototype a mobile application for campus services',
    deadline: '2026-03-20',
    status: 'In Progress',
    groups: 4,
    progress: 45,
  },
  {
    id: 3,
    title: 'Database Management System',
    description: 'Design and implement a relational database for library management',
    deadline: '2026-03-10',
    status: 'Completed',
    groups: 6,
    progress: 100,
  },
  {
    id: 4,
    title: 'AI Research Paper',
    description: 'Research and document recent advances in machine learning',
    deadline: '2026-04-01',
    status: 'Not Started',
    groups: 3,
    progress: 0,
  },
  {
    id: 5,
    title: 'IoT Smart Campus Solution',
    description: 'Develop an IoT-based solution for campus energy management',
    deadline: '2026-03-25',
    status: 'In Progress',
    groups: 4,
    progress: 30,
  },
];

export function AdminProjects() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-blue-900">Manage Projects</h2>
          <p className="text-blue-700 mt-1">Create, edit, and monitor all projects</p>
        </div>
        <Link
          to="/admin/projects/create"
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg hover:shadow-blue-500/30 transition-all"
        >
          <Plus size={20} />
          Create Project
        </Link>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 gap-6">
        {projects.map((project) => (
          <GlassCard key={project.id} className="hover:shadow-xl transition-all duration-300">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-blue-900">{project.title}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs ${
                    project.status === 'Completed' ? 'bg-green-100 text-green-700' :
                    project.status === 'In Progress' ? 'bg-blue-100 text-blue-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {project.status}
                  </span>
                </div>
                <p className="text-blue-700 mb-4">{project.description}</p>
                
                <div className="flex items-center gap-6 text-sm text-blue-600">
                  <div className="flex items-center gap-2">
                    <Users size={16} />
                    <span>{project.groups} Groups</span>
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

              <div className="flex items-center gap-2">
                <Link
                  to={`/admin/projects/${project.id}`}
                  className="p-2 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200 transition-all"
                  title="View Details"
                >
                  <Eye size={18} />
                </Link>
                <button
                  className="p-2 rounded-lg bg-purple-100 text-purple-600 hover:bg-purple-200 transition-all"
                  title="Edit Project"
                >
                  <Edit size={18} />
                </button>
                <button
                  className="p-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition-all"
                  title="Delete Project"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-4">
              <div className="flex items-center justify-between text-sm text-blue-700 mb-2">
                <span>Progress</span>
                <span>{project.progress}%</span>
              </div>
              <div className="h-2 bg-white/50 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-600 to-purple-600 rounded-full transition-all duration-300"
                  style={{ width: `${project.progress}%` }}
                ></div>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
