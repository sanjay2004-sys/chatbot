import { useState, useEffect, useRef } from 'react';
import { AlertCircle } from 'lucide-react';
import Sidebar from './components/Sidebar';
import ChatMessage from './components/ChatMessage';
import ChatInput from './components/ChatInput';
import { ChatSession, ChatMessage as ChatMessageType } from './lib/supabase';
import {
  createChatSession,
  updateSessionTitle,
  getSessionMessages,
  addMessage,
  getAllSessions
} from './services/chatService';
import { generateLegalResponse } from './services/legalAI';

function App() {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessageType[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    loadSessions();
  }, []);

  useEffect(() => {
    if (currentSessionId) {
      loadMessages(currentSessionId);
    }
  }, [currentSessionId]);

  const loadSessions = async () => {
    try {
      const allSessions = await getAllSessions();
      setSessions(allSessions);
    } catch (err) {
      setError('Failed to load sessions');
      console.error(err);
    }
  };

  const loadMessages = async (sessionId: string) => {
    try {
      const sessionMessages = await getSessionMessages(sessionId);
      setMessages(sessionMessages);
    } catch (err) {
      setError('Failed to load messages');
      console.error(err);
    }
  };

  const handleNewChat = async () => {
    try {
      setError(null);
      const newSessionId = await createChatSession('New Consultation');
      setCurrentSessionId(newSessionId);
      setMessages([]);
      await loadSessions();
    } catch (err) {
      setError('Failed to create new chat');
      console.error(err);
    }
  };

  const handleSelectSession = (sessionId: string) => {
    setCurrentSessionId(sessionId);
    setError(null);
  };

  const generateSessionTitle = (message: string): string => {
    const words = message.split(' ').slice(0, 6).join(' ');
    return words.length < message.length ? `${words}...` : words;
  };

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return;

    try {
      setError(null);
      setIsLoading(true);

      let sessionId = currentSessionId;

      if (!sessionId) {
        sessionId = await createChatSession('New Consultation');
        setCurrentSessionId(sessionId);
        await loadSessions();
      }

      const userMessage = await addMessage(sessionId, 'user', content);
      setMessages((prev) => [...prev, userMessage]);

      if (messages.length === 0) {
        const title = generateSessionTitle(content);
        await updateSessionTitle(sessionId, title);
        await loadSessions();
      }

      const aiResponse = await generateLegalResponse(content);
      const assistantMessage = await addMessage(sessionId, 'assistant', aiResponse);
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err) {
      setError('Failed to send message');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-slate-100">
      <Sidebar
        sessions={sessions}
        currentSessionId={currentSessionId}
        onNewChat={handleNewChat}
        onSelectSession={handleSelectSession}
      />

      <div className="flex-1 flex flex-col">
        <div className="bg-white border-b px-6 py-4 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900">Business Legal Consultation</h2>
          <p className="text-sm text-slate-600 mt-1">
            Get information on contracts, corporate law, employment, IP, and more
          </p>
        </div>

        {error && (
          <div className="mx-6 mt-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-red-800 font-medium">Error</p>
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto">
          {messages.length === 0 ? (
            <div className="h-full flex items-center justify-center p-8">
              <div className="max-w-2xl text-center space-y-6">
                <div className="w-20 h-20 bg-slate-700 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-4xl">⚖️</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3">
                    Welcome to Legal Consultant
                  </h3>
                  <p className="text-slate-600 mb-6 leading-relaxed">
                    I'm here to help you understand business law concepts and provide general legal information.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4 text-left">
                  <div className="p-4 bg-white rounded-lg border border-slate-200">
                    <h4 className="font-semibold text-slate-900 mb-2">Contract Law</h4>
                    <p className="text-sm text-slate-600">Agreements, terms, and enforcement</p>
                  </div>
                  <div className="p-4 bg-white rounded-lg border border-slate-200">
                    <h4 className="font-semibold text-slate-900 mb-2">Corporate Law</h4>
                    <p className="text-sm text-slate-600">Business formation and governance</p>
                  </div>
                  <div className="p-4 bg-white rounded-lg border border-slate-200">
                    <h4 className="font-semibold text-slate-900 mb-2">Employment Law</h4>
                    <p className="text-sm text-slate-600">Workplace rights and compliance</p>
                  </div>
                  <div className="p-4 bg-white rounded-lg border border-slate-200">
                    <h4 className="font-semibold text-slate-900 mb-2">Intellectual Property</h4>
                    <p className="text-sm text-slate-600">Trademarks, copyrights, and patents</p>
                  </div>
                </div>
                <p className="text-sm text-slate-500 pt-4">
                  Start by asking a question about any business legal topic
                </p>
              </div>
            </div>
          ) : (
            <div className="divide-y">
              {messages.map((message) => (
                <ChatMessage key={message.id} message={message} />
              ))}
              {isLoading && (
                <div className="flex gap-4 p-6 bg-slate-50">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center">
                    <span className="text-white">⚖️</span>
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-slate-900 mb-2">Legal Consultant</div>
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        <ChatInput onSendMessage={handleSendMessage} disabled={isLoading} />
      </div>
    </div>
  );
}

export default App;
