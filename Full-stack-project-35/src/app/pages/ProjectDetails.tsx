import { useParams, useNavigate } from 'react-router';
import { GlassCard } from '../components/GlassCard';
import { ArrowLeft, Users, Calendar, FileText, MessageCircle, Paperclip } from 'lucide-react';

const projectData = {
  1: {
    title: 'Web Application Development',
    description: 'Build a full-stack web application using React and Node.js with authentication, database integration, and RESTful API.',
    deadline: '2026-03-15',
    status: 'In Progress',
    progress: 65,
    group: 'Group 1',
    members: ['Alice Johnson', 'Bob Smith', 'Carol Williams', 'David Brown'],
    milestones: [
      { name: 'Planning', status: 'completed', dueDate: '2026-02-05' },
      { name: 'Design', status: 'completed', dueDate: '2026-02-12' },
      { name: 'Development', status: 'in-progress', dueDate: '2026-03-05' },
      { name: 'Testing', status: 'pending', dueDate: '2026-03-12' },
      { name: 'Deployment', status: 'pending', dueDate: '2026-03-15' },
    ],
    files: [
      { name: 'Project Requirements.pdf', size: '2.4 MB', uploadedBy: 'Teacher' },
      { name: 'Design Mockups.fig', size: '5.1 MB', uploadedBy: 'Carol Williams' },
      { name: 'API Documentation.pdf', size: '1.8 MB', uploadedBy: 'Bob Smith' },
    ],
    comments: [
      { author: 'Dr. Sarah Johnson', role: 'Teacher', message: 'Great progress so far! Keep up the good work.', time: '2 days ago' },
      { author: 'Alice Johnson', role: 'Student', message: 'We completed the frontend design. Moving to backend next.', time: '3 days ago' },
    ]
  },
  2: {
    title: 'Database Management System',
    description: 'Design and implement a relational database for library management system.',
    deadline: '2026-03-10',
    status: 'In Progress',
    progress: 90,
    group: 'Group 1',
    members: ['Alice Johnson', 'Bob Smith', 'Carol Williams', 'David Brown'],
    milestones: [
      { name: 'Planning', status: 'completed', dueDate: '2026-01-28' },
      { name: 'Schema Design', status: 'completed', dueDate: '2026-02-08' },
      { name: 'Implementation', status: 'completed', dueDate: '2026-02-20' },
      { name: 'Testing', status: 'in-progress', dueDate: '2026-03-05' },
      { name: 'Documentation', status: 'pending', dueDate: '2026-03-10' },
    ],
    files: [
      { name: 'ER Diagram.pdf', size: '1.2 MB', uploadedBy: 'Alice Johnson' },
      { name: 'SQL Scripts.zip', size: '3.5 MB', uploadedBy: 'Bob Smith' },
    ],
    comments: []
  }
};

export function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projectData[Number(id) as keyof typeof projectData];

  if (!project) {
    return <div>Project not found</div>;
  }

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-blue-700 hover:text-blue-900 transition-colors"
      >
        <ArrowLeft size={20} />
        Back
      </button>

      {/* Project Header */}
      <GlassCard>
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-blue-900">{project.title}</h2>
              <span className="px-4 py-1 rounded-full text-sm bg-blue-100 text-blue-700">
                {project.status}
              </span>
            </div>
            <p className="text-blue-700 mb-4">{project.description}</p>
            
            <div className="flex items-center gap-6 text-sm text-blue-600">
              <div className="flex items-center gap-2">
                <Users size={16} />
                <span>{project.group}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={16} />
                <span>Due: {new Date(project.deadline).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div>
          <div className="flex items-center justify-between text-sm text-blue-700 mb-2">
            <span>Overall Progress</span>
            <span>{project.progress}%</span>
          </div>
          <div className="h-3 bg-white/50 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"
              style={{ width: `${project.progress}%` }}
            ></div>
          </div>
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Milestones */}
          <GlassCard>
            <h3 className="text-blue-900 mb-4">Project Milestones</h3>
            <div className="space-y-3">
              {project.milestones.map((milestone, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 bg-white/50 rounded-xl">
                  <div className={`w-3 h-3 rounded-full ${
                    milestone.status === 'completed' ? 'bg-green-500' :
                    milestone.status === 'in-progress' ? 'bg-blue-500' :
                    'bg-gray-300'
                  }`}></div>
                  <div className="flex-1">
                    <p className="text-blue-900">{milestone.name}</p>
                    <p className="text-xs text-blue-600">Due: {new Date(milestone.dueDate).toLocaleDateString()}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs ${
                    milestone.status === 'completed' ? 'bg-green-100 text-green-700' :
                    milestone.status === 'in-progress' ? 'bg-blue-100 text-blue-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {milestone.status === 'in-progress' ? 'In Progress' : milestone.status.charAt(0).toUpperCase() + milestone.status.slice(1)}
                  </span>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Files */}
          <GlassCard>
            <h3 className="text-blue-900 mb-4 flex items-center gap-2">
              <Paperclip size={20} />
              Project Files
            </h3>
            <div className="space-y-3">
              {project.files.map((file, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-white/50 rounded-xl hover:bg-white/70 transition-all">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600">
                      <FileText size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-blue-900">{file.name}</p>
                      <p className="text-xs text-blue-600">{file.size} • Uploaded by {file.uploadedBy}</p>
                    </div>
                  </div>
                  <button className="px-3 py-1 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all text-sm">
                    Download
                  </button>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Comments */}
          <GlassCard>
            <h3 className="text-blue-900 mb-4 flex items-center gap-2">
              <MessageCircle size={20} />
              Discussion
            </h3>
            <div className="space-y-4 mb-4">
              {project.comments.length > 0 ? (
                project.comments.map((comment, idx) => (
                  <div key={idx} className="p-4 bg-white/50 rounded-xl">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white text-sm">
                        {comment.author.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="text-sm text-blue-900">{comment.author}</p>
                        <p className="text-xs text-blue-600">{comment.role} • {comment.time}</p>
                      </div>
                    </div>
                    <p className="text-blue-800">{comment.message}</p>
                  </div>
                ))
              ) : (
                <p className="text-blue-600 text-center py-4">No comments yet</p>
              )}
            </div>
            
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Add a comment..."
                className="flex-1 px-4 py-2 rounded-xl bg-white/50 border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              />
              <button className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all">
                Post
              </button>
            </div>
          </GlassCard>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Team Members */}
          <GlassCard>
            <h3 className="text-blue-900 mb-4">Team Members</h3>
            <div className="space-y-2">
              {project.members.map((member, idx) => (
                <div key={idx} className="flex items-center gap-2 p-2 bg-white/50 rounded-lg">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-xs">
                    {member.split(' ').map(n => n[0]).join('')}
                  </div>
                  <span className="text-sm text-blue-900">{member}</span>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Quick Actions */}
          <GlassCard>
            <h3 className="text-blue-900 mb-4">Actions</h3>
            <div className="space-y-2">
              <button className="w-full px-4 py-2 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-all">
                Submit Work
              </button>
              <button className="w-full px-4 py-2 bg-white/50 text-blue-900 rounded-xl hover:bg-white/70 transition-all">
                View Tasks
              </button>
              <button className="w-full px-4 py-2 bg-white/50 text-blue-900 rounded-xl hover:bg-white/70 transition-all">
                Contact Teacher
              </button>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
