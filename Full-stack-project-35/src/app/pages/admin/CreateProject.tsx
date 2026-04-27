import { useState } from 'react';
import { useNavigate } from 'react-router';
import { GlassCard } from '../../components/GlassCard';
import { ArrowLeft, FileText, Calendar, Users, Upload } from 'lucide-react';

export function AdminCreateProject() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    deadline: '',
    groups: [] as string[],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/admin/projects');
  };

  const availableGroups = [
    'Group 1', 'Group 2', 'Group 3', 'Group 4', 'Group 5',
    'Group 6', 'Group 7', 'Group 8', 'Group 9', 'Group 10'
  ];

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Back Button */}
      <button
        onClick={() => navigate('/admin/projects')}
        className="flex items-center gap-2 text-blue-700 hover:text-blue-900 transition-colors"
      >
        <ArrowLeft size={20} />
        Back to Projects
      </button>

      {/* Header */}
      <div>
        <h2 className="text-blue-900">Create New Project</h2>
        <p className="text-blue-700 mt-1">Set up a new group project with details and assignments</p>
      </div>

      {/* Form */}
      <GlassCard>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Project Title */}
          <div>
            <label className="flex items-center gap-2 text-blue-900 mb-2">
              <FileText size={18} />
              Project Title
            </label>
            <input
              type="text"
              placeholder="Enter project title"
              className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
          </div>

          {/* Project Description */}
          <div>
            <label className="flex items-center gap-2 text-blue-900 mb-2">
              <FileText size={18} />
              Project Description
            </label>
            <textarea
              placeholder="Describe the project objectives, requirements, and expected deliverables..."
              className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all resize-none"
              rows={6}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
            />
          </div>

          {/* Deadline */}
          <div>
            <label className="flex items-center gap-2 text-blue-900 mb-2">
              <Calendar size={18} />
              Project Deadline
            </label>
            <input
              type="date"
              className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
              value={formData.deadline}
              onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
              required
            />
          </div>

          {/* Assign Groups */}
          <div>
            <label className="flex items-center gap-2 text-blue-900 mb-2">
              <Users size={18} />
              Assign to Groups
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {availableGroups.map((group) => (
                <label key={group} className="flex items-center gap-2 p-3 bg-white/50 rounded-xl cursor-pointer hover:bg-white/70 transition-all">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-blue-300 text-blue-600 focus:ring-blue-500"
                    checked={formData.groups.includes(group)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setFormData({ ...formData, groups: [...formData.groups, group] });
                      } else {
                        setFormData({ ...formData, groups: formData.groups.filter(g => g !== group) });
                      }
                    }}
                  />
                  <span className="text-sm text-blue-900">{group}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Upload Instructions */}
          <div>
            <label className="flex items-center gap-2 text-blue-900 mb-2">
              <Upload size={18} />
              Upload Project Instructions (Optional)
            </label>
            <div className="border-2 border-dashed border-blue-300 rounded-xl p-8 text-center bg-white/30 hover:bg-white/50 transition-all cursor-pointer">
              <Upload className="mx-auto text-blue-600 mb-2" size={32} />
              <p className="text-blue-900 mb-1">Click to upload or drag and drop</p>
              <p className="text-sm text-blue-600">PDF, DOC, DOCX (max 10MB)</p>
              <input type="file" className="hidden" accept=".pdf,.doc,.docx" />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-4 pt-4">
            <button
              type="submit"
              className="flex-1 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium hover:shadow-lg hover:shadow-blue-500/30 transition-all"
            >
              Create Project
            </button>
            <button
              type="button"
              onClick={() => navigate('/admin/projects')}
              className="px-6 py-3 rounded-xl bg-white/50 text-blue-900 font-medium hover:bg-white/70 transition-all"
            >
              Cancel
            </button>
          </div>
        </form>
      </GlassCard>
    </div>
  );
}
