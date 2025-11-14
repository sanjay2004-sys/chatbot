import { Scale, User } from 'lucide-react';
import { ChatMessage as ChatMessageType } from '../lib/supabase';

interface ChatMessageProps {
  message: ChatMessageType;
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isAssistant = message.role === 'assistant';

  return (
    <div className={`flex gap-4 p-6 ${isAssistant ? 'bg-slate-50' : 'bg-white'}`}>
      <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
        isAssistant ? 'bg-slate-700' : 'bg-blue-600'
      }`}>
        {isAssistant ? (
          <Scale className="w-5 h-5 text-white" />
        ) : (
          <User className="w-5 h-5 text-white" />
        )}
      </div>
      <div className="flex-1 space-y-2">
        <div className="font-semibold text-slate-900">
          {isAssistant ? 'Legal Consultant' : 'You'}
        </div>
        <div className="text-slate-700 whitespace-pre-wrap leading-relaxed">
          {message.content}
        </div>
      </div>
    </div>
  );
}
