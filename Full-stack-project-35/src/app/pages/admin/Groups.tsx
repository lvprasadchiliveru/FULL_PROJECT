import { GlassCard } from '../../components/GlassCard';
import { Users, Mail, UserPlus } from 'lucide-react';

const groups = [
  { id: 1, name: 'Group 1', members: ['Alice Johnson', 'Bob Smith', 'Carol Williams', 'David Brown'], project: 'Web Application Development' },
  { id: 2, name: 'Group 2', members: ['Emma Davis', 'Frank Miller', 'Grace Wilson', 'Henry Moore'], project: 'Mobile App Design Project' },
  { id: 3, name: 'Group 3', members: ['Ivy Taylor', 'Jack Anderson', 'Kate Thomas', 'Liam Jackson'], project: 'Database Management System' },
  { id: 4, name: 'Group 4', members: ['Mia White', 'Noah Harris', 'Olivia Martin', 'Peter Thompson'], project: 'AI Research Paper' },
  { id: 5, name: 'Group 5', members: ['Quinn Garcia', 'Ryan Martinez', 'Sophia Robinson', 'Tom Clark'], project: 'IoT Smart Campus Solution' },
];

export function AdminGroups() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-blue-900">Assign Groups</h2>
          <p className="text-blue-700 mt-1">Manage student groups and assignments</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all">
          <UserPlus size={20} />
          Create Group
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {groups.map((group) => (
          <GlassCard key={group.id} className="hover:shadow-xl transition-all">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white">
                  <Users size={24} />
                </div>
                <div>
                  <h3 className="text-blue-900">{group.name}</h3>
                  <p className="text-sm text-blue-600">{group.members.length} members</p>
                </div>
              </div>
            </div>

            <div className="mb-4">
              <p className="text-sm text-blue-700 mb-2">Assigned Project:</p>
              <p className="text-blue-900 font-medium">{group.project}</p>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-blue-700">Members:</p>
              {group.members.map((member, idx) => (
                <div key={idx} className="flex items-center gap-2 p-2 bg-white/50 rounded-lg">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-sm">
                    {member.split(' ').map(n => n[0]).join('')}
                  </div>
                  <span className="text-sm text-blue-900">{member}</span>
                </div>
              ))}
            </div>

            <button className="mt-4 w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-xl hover:bg-blue-200 transition-all">
              <Mail size={16} />
              Contact Group
            </button>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
