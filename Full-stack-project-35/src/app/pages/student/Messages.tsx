import { useState } from 'react';
import { GlassCard } from '../../components/GlassCard';
import { Send, Paperclip, Smile } from 'lucide-react';

const teamMembers = [
  { id: 1, name: 'Alice Johnson', avatar: 'AJ', status: 'online' },
  { id: 2, name: 'Bob Smith', avatar: 'BS', status: 'online' },
  { id: 3, name: 'Carol Williams', avatar: 'CW', status: 'offline' },
  { id: 4, name: 'David Brown', avatar: 'DB', status: 'online' },
];

const messages = [
  { id: 1, sender: 'Alice Johnson', avatar: 'AJ', message: 'Hey team! How is everyone doing with their tasks?', time: '10:30 AM', isOwn: false },
  { id: 2, sender: 'You', avatar: 'ME', message: 'Working on the database schema. Should be done by tomorrow.', time: '10:32 AM', isOwn: true },
  { id: 3, sender: 'Bob Smith', avatar: 'BS', message: 'I finished the API endpoints. Will push to GitHub soon.', time: '10:35 AM', isOwn: false },
  { id: 4, sender: 'Carol Williams', avatar: 'CW', message: 'Great! I am working on the UI mockups. Will share them later today.', time: '10:38 AM', isOwn: false },
  { id: 5, sender: 'You', avatar: 'ME', message: 'Sounds good! Let me know if anyone needs help.', time: '10:40 AM', isOwn: true },
];

export function StudentMessages() {
  const [newMessage, setNewMessage] = useState('');

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-blue-900">Team Messages</h2>
        <p className="text-blue-700 mt-1">Collaborate and communicate with your team</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Team Members Sidebar */}
        <GlassCard className="lg:col-span-1">
          <h3 className="text-blue-900 mb-4">Team Members</h3>
          <div className="space-y-2">
            {teamMembers.map((member) => (
              <div key={member.id} className="flex items-center gap-3 p-3 bg-white/50 rounded-xl hover:bg-white/70 transition-all cursor-pointer">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white text-sm">
                    {member.avatar}
                  </div>
                  <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${
                    member.status === 'online' ? 'bg-green-500' : 'bg-gray-400'
                  }`}></div>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-blue-900">{member.name}</p>
                  <p className="text-xs text-blue-600">{member.status}</p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Chat Area */}
        <GlassCard className="lg:col-span-3 flex flex-col h-[600px]">
          <h3 className="text-blue-900 mb-4">Group Chat - Team 1</h3>
          
          {/* Messages */}
          <div className="flex-1 overflow-y-auto space-y-4 mb-4">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex items-start gap-3 ${msg.isOwn ? 'flex-row-reverse' : ''}`}>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white text-sm flex-shrink-0">
                  {msg.avatar}
                </div>
                <div className={`flex-1 max-w-md ${msg.isOwn ? 'text-right' : ''}`}>
                  <div className={`inline-block p-3 rounded-xl ${
                    msg.isOwn 
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white' 
                      : 'bg-white/50 text-blue-900'
                  }`}>
                    {!msg.isOwn && (
                      <p className="text-xs mb-1 opacity-80">{msg.sender}</p>
                    )}
                    <p className="text-sm">{msg.message}</p>
                  </div>
                  <p className="text-xs text-blue-600 mt-1">{msg.time}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Message Input */}
          <div className="flex items-center gap-2 p-3 bg-white/50 rounded-xl">
            <button className="p-2 rounded-lg hover:bg-white/70 transition-all text-blue-600">
              <Paperclip size={20} />
            </button>
            <button className="p-2 rounded-lg hover:bg-white/70 transition-all text-blue-600">
              <Smile size={20} />
            </button>
            <input
              type="text"
              placeholder="Type a message..."
              className="flex-1 px-4 py-2 bg-white/50 rounded-lg border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
            />
            <button className="p-2 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all flex items-center gap-2">
              <Send size={20} />
              Send
            </button>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
