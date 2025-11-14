import { supabase, ChatSession, ChatMessage } from '../lib/supabase';

export const createChatSession = async (title: string = 'New Consultation'): Promise<string> => {
  const { data, error } = await supabase
    .from('chat_sessions')
    .insert({ title })
    .select('id')
    .single();

  if (error) throw error;
  return data.id;
};

export const updateSessionTitle = async (sessionId: string, title: string): Promise<void> => {
  const { error } = await supabase
    .from('chat_sessions')
    .update({ title, updated_at: new Date().toISOString() })
    .eq('id', sessionId);

  if (error) throw error;
};

export const getSessionMessages = async (sessionId: string): Promise<ChatMessage[]> => {
  const { data, error } = await supabase
    .from('chat_messages')
    .select('*')
    .eq('session_id', sessionId)
    .order('created_at', { ascending: true });

  if (error) throw error;
  return data || [];
};

export const addMessage = async (
  sessionId: string,
  role: 'user' | 'assistant',
  content: string
): Promise<ChatMessage> => {
  const { data, error } = await supabase
    .from('chat_messages')
    .insert({ session_id: sessionId, role, content })
    .select()
    .single();

  if (error) throw error;
  return data;
};

export const getAllSessions = async (): Promise<ChatSession[]> => {
  const { data, error } = await supabase
    .from('chat_sessions')
    .select('*')
    .order('updated_at', { ascending: false })
    .limit(10);

  if (error) throw error;
  return data || [];
};
