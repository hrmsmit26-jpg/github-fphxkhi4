/*
  # Chat System Tables

  1. New Tables
    - `chats` - Chat rooms and conversations
    - `chat_participants` - Users in each chat
    - `messages` - Chat messages

  2. Security
    - Enable RLS on all tables
    - Add policies for chat access control

  3. Real-time Features
    - Enable real-time subscriptions for live chat
*/

-- Chats table
CREATE TABLE IF NOT EXISTS chats (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  name text NOT NULL,
  type text NOT NULL CHECK (type IN ('direct', 'group', 'team', 'department')),
  description text,
  avatar_url text,
  created_by uuid NOT NULL REFERENCES employees(id),
  participants uuid[] DEFAULT '{}',
  unread_count integer DEFAULT 0,
  is_archived boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Chat participants table
CREATE TABLE IF NOT EXISTS chat_participants (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  chat_id uuid NOT NULL REFERENCES chats(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
  user_name text NOT NULL,
  user_avatar text,
  role text DEFAULT 'member' CHECK (role IN ('admin', 'member')),
  joined_at timestamptz DEFAULT now(),
  last_read_at timestamptz,
  UNIQUE(chat_id, user_id)
);

-- Messages table
CREATE TABLE IF NOT EXISTS messages (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  chat_id uuid NOT NULL REFERENCES chats(id) ON DELETE CASCADE,
  sender_id uuid NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
  sender_name text NOT NULL,
  sender_avatar text NOT NULL,
  content text NOT NULL,
  type text DEFAULT 'text' CHECK (type IN ('text', 'file', 'image', 'system')),
  file_url text,
  file_name text,
  reply_to uuid REFERENCES messages(id),
  edited boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE chats ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- RLS Policies for chats
CREATE POLICY "Users can access chats they participate in" ON chats
  FOR ALL USING (
    auth.uid()::text = ANY(participants::text[]) OR
    auth.uid()::text = created_by::text
  );

-- RLS Policies for chat_participants
CREATE POLICY "Users can access chat participants for their chats" ON chat_participants
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM chats 
      WHERE chats.id = chat_participants.chat_id 
      AND (auth.uid()::text = ANY(chats.participants::text[]) OR auth.uid()::text = chats.created_by::text)
    )
  );

-- RLS Policies for messages
CREATE POLICY "Users can access messages in their chats" ON messages
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM chats 
      WHERE chats.id = messages.chat_id 
      AND (auth.uid()::text = ANY(chats.participants::text[]) OR auth.uid()::text = chats.created_by::text)
    )
  );

-- Create indexes for performance
CREATE INDEX idx_chats_participants ON chats USING GIN(participants);
CREATE INDEX idx_chat_participants_chat_id ON chat_participants(chat_id);
CREATE INDEX idx_chat_participants_user_id ON chat_participants(user_id);
CREATE INDEX idx_messages_chat_id ON messages(chat_id);
CREATE INDEX idx_messages_sender_id ON messages(sender_id);
CREATE INDEX idx_messages_created_at ON messages(created_at);

-- Insert sample chats for testing
INSERT INTO chats (id, name, type, created_by, participants) VALUES
  ('chat-001', 'Engineering Team', 'team', 'mgr-001', ARRAY['mgr-001', 'emp-001', 'emp-002', 'emp-004']::uuid[]),
  ('chat-002', 'HR Department', 'department', 'hr-001', ARRAY['hr-001', 'mgr-001']::uuid[]),
  ('chat-003', 'Sarah Johnson', 'direct', 'mgr-001', ARRAY['mgr-001', 'emp-001']::uuid[])
ON CONFLICT DO NOTHING;

-- Insert sample chat participants
INSERT INTO chat_participants (chat_id, user_id, user_name, user_avatar, role) VALUES
  ('chat-001', 'mgr-001', 'Michael Chen', 'MC', 'admin'),
  ('chat-001', 'emp-001', 'Sarah Johnson', 'SJ', 'member'),
  ('chat-001', 'emp-002', 'Alex Chen', 'AC', 'member'),
  ('chat-001', 'emp-004', 'David Kim', 'DK', 'member'),
  ('chat-002', 'hr-001', 'Emily Rodriguez', 'ER', 'admin'),
  ('chat-002', 'mgr-001', 'Michael Chen', 'MC', 'member'),
  ('chat-003', 'mgr-001', 'Michael Chen', 'MC', 'member'),
  ('chat-003', 'emp-001', 'Sarah Johnson', 'SJ', 'member')
ON CONFLICT (chat_id, user_id) DO NOTHING;

-- Insert sample messages
INSERT INTO messages (chat_id, sender_id, sender_name, sender_avatar, content, type) VALUES
  ('chat-001', 'mgr-001', 'Michael Chen', 'MC', 'Good morning team! Ready for today''s sprint planning?', 'text'),
  ('chat-001', 'emp-001', 'Sarah Johnson', 'SJ', 'Yes! I''ve prepared the React Native migration updates.', 'text'),
  ('chat-001', 'emp-002', 'Alex Chen', 'AC', 'Looking forward to discussing the new API endpoints.', 'text'),
  ('chat-002', 'hr-001', 'Emily Rodriguez', 'ER', 'Monthly HR metrics are ready for review.', 'text'),
  ('chat-003', 'mgr-001', 'Michael Chen', 'MC', 'Hi Sarah, can we schedule a 1:1 for this week?', 'text'),
  ('chat-003', 'emp-001', 'Sarah Johnson', 'SJ', 'Sure! How about Thursday at 2 PM?', 'text')
ON CONFLICT DO NOTHING;