import { GlassCard } from '../../components/GlassCard';
import { User, Mail, Phone, GraduationCap, Save, Camera } from 'lucide-react';

export function StudentProfile() {
  const fullName = localStorage.getItem('name') || 'Student';
  const email = localStorage.getItem('username') || localStorage.getItem('email') || '';
  const nameParts = fullName.split(' ');
  const firstName = nameParts[0] || '';
  const lastName = nameParts.slice(1).join(' ') || '';
  const initials = (firstName[0] || '') + (lastName[0] || '');
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-blue-900">My Profile</h2>
        <p className="text-blue-700 mt-1">Manage your personal information</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <GlassCard className="lg:col-span-1">
          <div className="text-center">
            <div className="relative inline-block mb-4">
              <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white text-4xl mx-auto">
                {initials.toUpperCase()}
              </div>
              <button className="absolute bottom-0 right-0 w-10 h-10 bg-white rounded-full flex items-center justify-center text-blue-600 shadow-lg hover:shadow-xl transition-all">
                <Camera size={18} />
              </button>
            </div>
            <h3 className="text-blue-900 mb-1">{fullName}</h3>
            <p className="text-blue-600 mb-4">Student ID: STU-2024-001</p>
            
            <div className="space-y-2 text-left">
              <div className="p-3 bg-white/50 rounded-xl">
                <p className="text-sm text-blue-700 mb-1">Department</p>
                <p className="text-blue-900">Computer Science</p>
              </div>
              <div className="p-3 bg-white/50 rounded-xl">
                <p className="text-sm text-blue-700 mb-1">Year</p>
                <p className="text-blue-900">3rd Year</p>
              </div>
              <div className="p-3 bg-white/50 rounded-xl">
                <p className="text-sm text-blue-700 mb-1">Current Group</p>
                <p className="text-blue-900">Group 1</p>
              </div>
            </div>
          </div>
        </GlassCard>

        {/* Profile Information Form */}
        <GlassCard className="lg:col-span-2">
          <h3 className="text-blue-900 mb-4">Personal Information</h3>
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="flex items-center gap-2 text-blue-900 mb-2">
                  <User size={18} />
                  First Name
                </label>
                <input
                  type="text"
                  defaultValue={firstName}
                  className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-blue-900 mb-2">
                  <User size={18} />
                  Last Name
                </label>
                <input
                  type="text"
                  defaultValue={lastName}
                  className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                />
              </div>
            </div>

            <div>
              <label className="flex items-center gap-2 text-blue-900 mb-2">
                <Mail size={18} />
                Email Address
              </label>
              <input
                type="email"
                defaultValue={email}
                className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-blue-900 mb-2">
                <Phone size={18} />
                Phone Number
              </label>
              <input
                type="tel"
                defaultValue="+1 234-567-8900"
                className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-blue-900 mb-2">
                <GraduationCap size={18} />
                Major
              </label>
              <input
                type="text"
                defaultValue="Computer Science"
                className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              />
            </div>

            <div>
              <label className="block text-blue-900 mb-2">Bio</label>
              <textarea
                className="w-full px-4 py-3 rounded-xl bg-white/50 border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50 resize-none"
                rows={4}
                placeholder="Tell us about yourself..."
                defaultValue="Passionate about full-stack development and AI. Love working on challenging projects."
              />
            </div>

            <button type="submit" className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all">
              <Save size={20} />
              Save Changes
            </button>
          </form>
        </GlassCard>
      </div>

      {/* Skills & Interests */}
      <GlassCard>
        <h3 className="text-blue-900 mb-4">Skills & Interests</h3>
        <div className="flex items-center gap-2 flex-wrap">
          {['React', 'Node.js', 'Python', 'Database Design', 'UI/UX', 'Git', 'Agile', 'Machine Learning'].map((skill, idx) => (
            <span key={idx} className="px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-900 rounded-xl">
              {skill}
            </span>
          ))}
          <button className="px-4 py-2 bg-white/50 text-blue-900 rounded-xl hover:bg-white/70 transition-all">
            + Add Skill
          </button>
        </div>
      </GlassCard>
    </div>
  );
}
