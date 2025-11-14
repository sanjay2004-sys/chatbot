import { Plus, MessageSquare } from 'lucide-react';
import { ChatSession } from '../lib/supabase';

interface SidebarProps {
  sessions: ChatSession[];
  currentSessionId: string | null;
  onNewChat: () => void;
  onSelectSession: (sessionId: string) => void;
}

export default function Sidebar({ sessions, currentSessionId, onNewChat, onSelectSession }: SidebarProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="w-80 bg-slate-900 text-white flex flex-col h-screen">
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-2xl font-bold mb-2">Legal Consultant</h1>
        <p className="text-slate-400 text-sm">Business Law Assistant</p>
      </div>

      <div className="p-4">
        <button
          onClick={onNewChat}
          className="w-full flex items-center gap-3 px-4 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors font-medium"
        >
          <Plus className="w-5 h-5" />
          New Consultation
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-4">
        <div className="space-y-2">
          {sessions.map((session) => (
            <button
              key={session.id}
              onClick={() => onSelectSession(session.id)}
              className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                currentSessionId === session.id
                  ? 'bg-slate-700'
                  : 'hover:bg-slate-800'
              }`}
            >
              <div className="flex items-start gap-3">
                <MessageSquare className="w-5 h-5 flex-shrink-0 mt-0.5 text-slate-400" />
                <div className="flex-1 min-w-0">
                  <div className="font-medium truncate">{session.title}</div>
                  <div className="text-xs text-slate-400 mt-1">
                    {formatDate(session.updated_at)}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 border-t border-slate-700">
        <div className="text-xs text-slate-400 leading-relaxed">
          <p className="font-semibold mb-1">Disclaimer:</p>
          <p>This chatbot provides general legal information only and does not constitute legal advice. Consult a licensed attorney for specific legal matters.</p>
        </div>
      </div>
    </div>
  );
}
