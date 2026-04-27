import { GlassCard } from '../../components/GlassCard';
import { MessageSquare, Send, Star } from 'lucide-react';

const feedback = [
  { id: 1, group: 'Group 1', project: 'Web Application Development', date: '2026-02-20', rating: 4, comment: 'Great progress on the frontend. Backend needs more work on API security.' },
  { id: 2, group: 'Group 3', project: 'Database Management System', date: '2026-02-19', rating: 5, comment: 'Excellent work! Database design is well-structured and normalized.' },
  { id: 3, group: 'Group 5', project: 'IoT Smart Campus Solution', date: '2026-02-18', rating: 3, comment: 'Good concept but needs more detail in implementation plan.' },
];

export function AdminFeedback() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-blue-900">Feedback</h2>
        <p className="text-blue-700 mt-1">Provide feedback and guidance to student groups</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Feedback Form */}
        <GlassCard className="lg:col-span-2">
          <h3 className="text-blue-900 mb-4">Provide New Feedback</h3>
          <form className="space-y-4">
            <div>
              <label className="block text-blue-900 mb-2">Select Group</label>
              <select className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50">
                <option>Group 1</option>
                <option>Group 2</option>
                <option>Group 3</option>
                <option>Group 4</option>
                <option>Group 5</option>
              </select>
            </div>

            <div>
              <label className="block text-blue-900 mb-2">Rating</label>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button key={star} type="button" className="text-yellow-400 hover:text-yellow-500 transition-colors">
                    <Star size={28} fill="currentColor" />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-blue-900 mb-2">Feedback Message</label>
              <textarea
                className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50 resize-none"
                rows={6}
                placeholder="Provide detailed feedback on the project progress, strengths, and areas for improvement..."
              />
            </div>

            <button type="submit" className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all">
              <Send size={20} />
              Send Feedback
            </button>
          </form>
        </GlassCard>

        {/* Quick Stats */}
        <div className="space-y-6">
          <GlassCard>
            <h4 className="text-blue-900 mb-4">Feedback Statistics</h4>
            <div className="space-y-3">
              <div className="p-3 bg-white/50 rounded-lg">
                <p className="text-sm text-blue-700">Total Feedback</p>
                <p className="text-2xl text-blue-900">128</p>
              </div>
              <div className="p-3 bg-white/50 rounded-lg">
                <p className="text-sm text-blue-700">This Week</p>
                <p className="text-2xl text-blue-900">18</p>
              </div>
              <div className="p-3 bg-white/50 rounded-lg">
                <p className="text-sm text-blue-700">Avg Rating</p>
                <div className="flex items-center gap-1">
                  <Star size={20} fill="#fbbf24" className="text-yellow-400" />
                  <p className="text-2xl text-blue-900">4.2</p>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Recent Feedback */}
      <GlassCard>
        <h3 className="text-blue-900 mb-4">Recent Feedback</h3>
        <div className="space-y-4">
          {feedback.map((item) => (
            <div key={item.id} className="p-4 bg-white/50 rounded-xl">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h4 className="text-blue-900">{item.group} - {item.project}</h4>
                  <p className="text-sm text-blue-600">{new Date(item.date).toLocaleDateString()}</p>
                </div>
                <div className="flex items-center gap-1">
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <Star key={idx} size={16} fill="#fbbf24" className="text-yellow-400" />
                  ))}
                </div>
              </div>
              <p className="text-blue-800">{item.comment}</p>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
