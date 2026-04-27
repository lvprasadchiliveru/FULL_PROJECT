import { GlassCard } from '../../components/GlassCard';
import { FileCheck, Download, Eye, CheckCircle, Clock, XCircle } from 'lucide-react';

const submissions = [
  { id: 1, group: 'Group 1', project: 'Web Application Development', submittedBy: 'Alice Johnson', date: '2026-02-20', status: 'Pending', files: ['project-report.pdf', 'source-code.zip'] },
  { id: 2, group: 'Group 3', project: 'Database Management System', submittedBy: 'Ivy Taylor', date: '2026-02-19', status: 'Approved', files: ['database-design.pdf', 'sql-scripts.zip'] },
  { id: 3, group: 'Group 5', project: 'IoT Smart Campus Solution', submittedBy: 'Quinn Garcia', date: '2026-02-21', status: 'Pending', files: ['iot-prototype.pdf'] },
  { id: 4, group: 'Group 2', project: 'Mobile App Design Project', submittedBy: 'Emma Davis', date: '2026-02-18', status: 'Revision Required', files: ['design-mockups.pdf'] },
  { id: 5, group: 'Group 4', project: 'AI Research Paper', submittedBy: 'Mia White', date: '2026-02-22', status: 'Approved', files: ['research-paper.pdf', 'references.pdf'] },
];

export function AdminSubmissions() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-blue-900">Submissions</h2>
        <p className="text-blue-700 mt-1">Review and approve project submissions</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassCard>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600">
              <Clock size={24} />
            </div>
            <div>
              <p className="text-blue-700">Pending Review</p>
              <h3 className="text-blue-900">15</h3>
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center text-green-600">
              <CheckCircle size={24} />
            </div>
            <div>
              <p className="text-blue-700">Approved</p>
              <h3 className="text-blue-900">42</h3>
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center text-red-600">
              <XCircle size={24} />
            </div>
            <div>
              <p className="text-blue-700">Revision Required</p>
              <h3 className="text-blue-900">8</h3>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Submissions List */}
      <GlassCard>
        <h3 className="text-blue-900 mb-4">Recent Submissions</h3>
        <div className="space-y-4">
          {submissions.map((submission) => (
            <div key={submission.id} className="p-4 bg-white/50 rounded-xl hover:bg-white/70 transition-all">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <h4 className="text-blue-900">{submission.group} - {submission.project}</h4>
                    <span className={`px-3 py-1 rounded-full text-xs ${
                      submission.status === 'Approved' ? 'bg-green-100 text-green-700' :
                      submission.status === 'Pending' ? 'bg-orange-100 text-orange-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {submission.status}
                    </span>
                  </div>
                  <p className="text-sm text-blue-600">Submitted by {submission.submittedBy} on {new Date(submission.date).toLocaleDateString()}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200 transition-all" title="View">
                    <Eye size={18} />
                  </button>
                  <button className="p-2 rounded-lg bg-purple-100 text-purple-600 hover:bg-purple-200 transition-all" title="Download">
                    <Download size={18} />
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-wrap mb-3">
                {submission.files.map((file, idx) => (
                  <span key={idx} className="flex items-center gap-1 px-3 py-1 bg-white/70 rounded-lg text-sm text-blue-900">
                    <FileCheck size={14} />
                    {file}
                  </span>
                ))}
              </div>

              {submission.status === 'Pending' && (
                <div className="flex items-center gap-2">
                  <button className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all">
                    Approve
                  </button>
                  <button className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all">
                    Request Revision
                  </button>
                  <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all">
                    Add Feedback
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
