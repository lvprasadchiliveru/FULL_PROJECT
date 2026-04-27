import { GlassCard } from '../../components/GlassCard';
import { Mail, Phone } from 'lucide-react';

const teamMembers = [
  { id: 1, name: 'Alice Johnson', role: 'Team Leader', email: 'alice.j@university.edu', phone: '+1 234-567-8901', skills: ['Frontend', 'UI/UX'], avatar: 'AJ' },
  { id: 2, name: 'Bob Smith', role: 'Backend Developer', email: 'bob.s@university.edu', phone: '+1 234-567-8902', skills: ['Node.js', 'Database'], avatar: 'BS' },
  { id: 3, name: 'Carol Williams', role: 'Designer', email: 'carol.w@university.edu', phone: '+1 234-567-8903', skills: ['Figma', 'Illustration'], avatar: 'CW' },
  { id: 4, name: 'David Brown', role: 'Full Stack Developer', email: 'david.b@university.edu', phone: '+1 234-567-8904', skills: ['React', 'Python'], avatar: 'DB' },
];

export function StudentTeam() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-blue-900">Team Members</h2>
        <p className="text-blue-700 mt-1">Connect and collaborate with your group</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {teamMembers.map((member) => (
          <GlassCard key={member.id} className="hover:shadow-xl transition-all">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white text-xl flex-shrink-0">
                {member.avatar}
              </div>
              
              <div className="flex-1">
                <h4 className="text-blue-900 mb-1">{member.name}</h4>
                <p className="text-sm text-blue-600 mb-3">{member.role}</p>
                
                <div className="space-y-2 mb-3">
                  <div className="flex items-center gap-2 text-sm text-blue-700">
                    <Mail size={14} />
                    <a href={`mailto:${member.email}`} className="hover:text-blue-900">
                      {member.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-blue-700">
                    <Phone size={14} />
                    <span>{member.phone}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  {member.skills.map((skill, idx) => (
                    <span key={idx} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 mt-4 pt-4 border-t border-white/30">
              <button className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all">
                Message
              </button>
              <button className="flex-1 px-4 py-2 bg-white/50 text-blue-900 rounded-lg hover:bg-white/70 transition-all">
                View Profile
              </button>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Team Stats */}
      <GlassCard>
        <h3 className="text-blue-900 mb-4">Team Statistics</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="p-4 bg-white/50 rounded-xl text-center">
            <p className="text-2xl text-blue-900 mb-1">4</p>
            <p className="text-sm text-blue-700">Team Members</p>
          </div>
          <div className="p-4 bg-white/50 rounded-xl text-center">
            <p className="text-2xl text-blue-900 mb-1">12</p>
            <p className="text-sm text-blue-700">Tasks Completed</p>
          </div>
          <div className="p-4 bg-white/50 rounded-xl text-center">
            <p className="text-2xl text-blue-900 mb-1">3</p>
            <p className="text-sm text-blue-700">Active Projects</p>
          </div>
          <div className="p-4 bg-white/50 rounded-xl text-center">
            <p className="text-2xl text-blue-900 mb-1">85%</p>
            <p className="text-sm text-blue-700">Success Rate</p>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
