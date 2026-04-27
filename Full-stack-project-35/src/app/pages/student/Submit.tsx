import { useState } from 'react';
import { GlassCard } from '../../components/GlassCard';
import { Upload, File, CheckCircle, Clock } from 'lucide-react';

const submissionHistory = [
  { id: 1, project: 'Database Management System', file: 'database-schema.pdf', date: '2026-02-20', status: 'Approved', feedback: 'Excellent work! Well structured.' },
  { id: 2, project: 'Web Application Development', file: 'milestone-2.zip', date: '2026-02-15', status: 'Reviewed', feedback: 'Good progress. Add more comments to code.' },
  { id: 3, project: 'Mobile App Design', file: 'wireframes-v1.pdf', date: '2026-02-10', status: 'Pending', feedback: null },
];

export function StudentSubmit() {
  const [selectedProject, setSelectedProject] = useState('');

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-blue-900">Submit Work</h2>
        <p className="text-blue-700 mt-1">Upload your project deliverables</p>
      </div>

      {/* Submit Form */}
      <GlassCard>
        <h3 className="text-blue-900 mb-4">New Submission</h3>
        <form className="space-y-5">
          <div>
            <label className="block text-blue-900 mb-2">Select Project</label>
            <select
              className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              value={selectedProject}
              onChange={(e) => setSelectedProject(e.target.value)}
            >
              <option value="">Choose a project...</option>
              <option value="web-app">Web Application Development</option>
              <option value="database">Database Management System</option>
              <option value="mobile">Mobile App Design</option>
            </select>
          </div>

          <div>
            <label className="block text-blue-900 mb-2">Upload Files</label>
            <div className="border-2 border-dashed border-blue-300 rounded-xl p-12 text-center bg-white/30 hover:bg-white/50 transition-all cursor-pointer">
              <Upload className="mx-auto text-blue-600 mb-3" size={48} />
              <p className="text-blue-900 mb-2">Drag and drop files here</p>
              <p className="text-sm text-blue-600 mb-4">or click to browse</p>
              <button type="button" className="px-6 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-all">
                Choose Files
              </button>
              <p className="text-xs text-blue-600 mt-3">Supported: PDF, ZIP, DOC, DOCX (max 50MB)</p>
            </div>
          </div>

          <div>
            <label className="block text-blue-900 mb-2">Submission Notes</label>
            <textarea
              className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50 resize-none"
              rows={4}
              placeholder="Add any notes or comments about your submission..."
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all"
          >
            Submit Work
          </button>
        </form>
      </GlassCard>

      {/* Submission History */}
      <GlassCard>
        <h3 className="text-blue-900 mb-4">Submission History</h3>
        <div className="space-y-4">
          {submissionHistory.map((submission) => (
            <div key={submission.id} className="p-4 bg-white/50 rounded-xl">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    submission.status === 'Approved' ? 'bg-green-100 text-green-600' :
                    submission.status === 'Reviewed' ? 'bg-blue-100 text-blue-600' :
                    'bg-orange-100 text-orange-600'
                  }`}>
                    {submission.status === 'Approved' || submission.status === 'Reviewed' ? (
                      <CheckCircle size={20} />
                    ) : (
                      <Clock size={20} />
                    )}
                  </div>
                  <div>
                    <h4 className="text-blue-900">{submission.project}</h4>
                    <p className="text-sm text-blue-600">{new Date(submission.date).toLocaleDateString()}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs ${
                  submission.status === 'Approved' ? 'bg-green-100 text-green-700' :
                  submission.status === 'Reviewed' ? 'bg-blue-100 text-blue-700' :
                  'bg-orange-100 text-orange-700'
                }`}>
                  {submission.status}
                </span>
              </div>

              <div className="flex items-center gap-2 mb-3">
                <File size={16} className="text-blue-600" />
                <span className="text-sm text-blue-900">{submission.file}</span>
              </div>

              {submission.feedback && (
                <div className="p-3 bg-blue-50/50 rounded-lg">
                  <p className="text-sm text-blue-700 mb-1">Teacher Feedback:</p>
                  <p className="text-sm text-blue-900">{submission.feedback}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
