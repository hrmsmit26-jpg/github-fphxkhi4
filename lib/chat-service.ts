'use client';

import { supabase } from './supabase';
import { toast } from 'sonner';

export interface ChatMessage {
  id: string;
  chat_id: string;
  sender_id: string;
  sender_name: string;
  sender_avatar: string;
  content: string;
  type: 'text' | 'file' | 'image' | 'system';
  file_url?: string;
  file_name?: string;
  reply_to?: string;
  edited: boolean;
  created_at: string;
  updated_at: string;
}

export interface Chat {
  id: string;
  name: string;
  type: 'direct' | 'group' | 'team' | 'department';
  description?: string;
  avatar_url?: string;
  created_by: string;
  participants: string[];
  last_message?: ChatMessage;
  unread_count: number;
  is_archived: boolean;
  created_at: string;
  updated_at: string;
}

export interface ChatParticipant {
  id: string;
  chat_id: string;
  user_id: string;
  user_name: string;
  user_avatar: string;
  role: 'admin' | 'member';
  joined_at: string;
  last_read_at?: string;
}

class ChatService {
  private static instance: ChatService;
  private activeSubscriptions: Map<string, any> = new Map();

  static getInstance(): ChatService {
    if (!ChatService.instance) {
      ChatService.instance = new ChatService();
    }
    return ChatService.instance;
  }

  // Chat Management
  async getUserChats(userId: string): Promise<Chat[]> {
    try {
      const { data, error } = await supabase
        .from('chats')
        .select(`
          *,
          last_message:messages(content, created_at, sender_name),
          participants:chat_participants(user_id, user_name, user_avatar)
        `)
        .contains('participants', [userId])
        .eq('is_archived', false)
        .order('updated_at', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching chats:', error);
      toast.error('Failed to load chats');
      return [];
    }
  }

  async createDirectChat(currentUserId: string, targetUserId: string): Promise<Chat | null> {
    try {
      // Check if direct chat already exists
      const { data: existingChat } = await supabase
        .from('chats')
        .select('*')
        .eq('type', 'direct')
        .contains('participants', [currentUserId, targetUserId])
        .single();

      if (existingChat) {
        return existingChat;
      }

      // Get user details
      const { data: users } = await supabase
        .from('employees')
        .select('id, first_name, last_name')
        .in('id', [currentUserId, targetUserId]);

      if (!users || users.length !== 2) {
        throw new Error('Users not found');
      }

      const targetUser = users.find(u => u.id === targetUserId);
      const currentUser = users.find(u => u.id === currentUserId);

      // Create new direct chat
      const { data: newChat, error } = await supabase
        .from('chats')
        .insert({
          name: `${targetUser?.first_name} ${targetUser?.last_name}`,
          type: 'direct',
          created_by: currentUserId,
          participants: [currentUserId, targetUserId]
        })
        .select()
        .single();

      if (error) throw error;

      // Add participants
      await supabase
        .from('chat_participants')
        .insert([
          {
            chat_id: newChat.id,
            user_id: currentUserId,
            user_name: `${currentUser?.first_name} ${currentUser?.last_name}`,
            role: 'member'
          },
          {
            chat_id: newChat.id,
            user_id: targetUserId,
            user_name: `${targetUser?.first_name} ${targetUser?.last_name}`,
            role: 'member'
          }
        ]);

      toast.success(`Chat started with ${targetUser?.first_name} ${targetUser?.last_name}`);
      return newChat;
    } catch (error) {
      console.error('Error creating direct chat:', error);
      toast.error('Failed to create chat');
      return null;
    }
  }

  async createGroupChat(
    creatorId: string, 
    name: string, 
    participantIds: string[], 
    description?: string
  ): Promise<Chat | null> {
    try {
      // Get user details
      const { data: users } = await supabase
        .from('employees')
        .select('id, first_name, last_name')
        .in('id', [creatorId, ...participantIds]);

      if (!users) throw new Error('Users not found');

      const allParticipants = [creatorId, ...participantIds];

      // Create group chat
      const { data: newChat, error } = await supabase
        .from('chats')
        .insert({
          name,
          type: 'group',
          description,
          created_by: creatorId,
          participants: allParticipants
        })
        .select()
        .single();

      if (error) throw error;

      // Add participants
      const participantData = allParticipants.map(userId => {
        const user = users.find(u => u.id === userId);
        return {
          chat_id: newChat.id,
          user_id: userId,
          user_name: `${user?.first_name} ${user?.last_name}`,
          role: userId === creatorId ? 'admin' : 'member'
        };
      });

      await supabase
        .from('chat_participants')
        .insert(participantData);

      toast.success(`Group chat "${name}" created successfully`);
      return newChat;
    } catch (error) {
      console.error('Error creating group chat:', error);
      toast.error('Failed to create group chat');
      return null;
    }
  }

  // Message Management
  async getChatMessages(chatId: string, limit: number = 50): Promise<ChatMessage[]> {
    try {
      const { data, error } = await supabase
        .from('messages')
        .select('*')
        .eq('chat_id', chatId)
        .order('created_at', { ascending: false })
        .limit(limit);

      if (error) throw error;
      return (data || []).reverse();
    } catch (error) {
      console.error('Error fetching messages:', error);
      toast.error('Failed to load messages');
      return [];
    }
  }

  async sendMessage(
    chatId: string, 
    senderId: string, 
    content: string, 
    type: 'text' | 'file' | 'image' = 'text',
    replyTo?: string
  ): Promise<ChatMessage | null> {
    try {
      // Get sender details
      const { data: sender } = await supabase
        .from('employees')
        .select('first_name, last_name')
        .eq('id', senderId)
        .single();

      if (!sender) throw new Error('Sender not found');

      const { data: message, error } = await supabase
        .from('messages')
        .insert({
          chat_id: chatId,
          sender_id: senderId,
          sender_name: `${sender.first_name} ${sender.last_name}`,
          sender_avatar: `${sender.first_name[0]}${sender.last_name[0]}`,
          content,
          type,
          reply_to: replyTo
        })
        .select()
        .single();

      if (error) throw error;

      // Update chat's last activity
      await supabase
        .from('chats')
        .update({ updated_at: new Date().toISOString() })
        .eq('id', chatId);

      return message;
    } catch (error) {
      console.error('Error sending message:', error);
      toast.error('Failed to send message');
      return null;
    }
  }

  async editMessage(messageId: string, newContent: string): Promise<boolean> {
    try {
      const { error } = await supabase
        .from('messages')
        .update({
          content: newContent,
          edited: true,
          updated_at: new Date().toISOString()
        })
        .eq('id', messageId);

      if (error) throw error;
      toast.success('Message updated');
      return true;
    } catch (error) {
      console.error('Error editing message:', error);
      toast.error('Failed to edit message');
      return false;
    }
  }

  async deleteMessage(messageId: string): Promise<boolean> {
    try {
      const { error } = await supabase
        .from('messages')
        .delete()
        .eq('id', messageId);

      if (error) throw error;
      toast.success('Message deleted');
      return true;
    } catch (error) {
      console.error('Error deleting message:', error);
      toast.error('Failed to delete message');
      return false;
    }
  }

  // Real-time subscriptions
  subscribeToChat(chatId: string, onMessage: (message: ChatMessage) => void) {
    const channel = supabase
      .channel(`chat_${chatId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'messages',
          filter: `chat_id=eq.${chatId}`
        },
        (payload) => {
          onMessage(payload.new as ChatMessage);
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'messages',
          filter: `chat_id=eq.${chatId}`
        },
        (payload) => {
          onMessage(payload.new as ChatMessage);
        }
      )
      .subscribe();

    this.activeSubscriptions.set(chatId, channel);
    return channel;
  }

  subscribeToUserChats(userId: string, onChatUpdate: (chat: Chat) => void) {
    const channel = supabase
      .channel(`user_chats_${userId}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'chats'
        },
        async (payload) => {
          const chat = payload.new as Chat;
          if (chat.participants.includes(userId)) {
            onChatUpdate(chat);
          }
        }
      )
      .subscribe();

    this.activeSubscriptions.set(`user_chats_${userId}`, channel);
    return channel;
  }

  unsubscribeFromChat(chatId: string) {
    const channel = this.activeSubscriptions.get(chatId);
    if (channel) {
      supabase.removeChannel(channel);
      this.activeSubscriptions.delete(chatId);
    }
  }

  unsubscribeAll() {
    this.activeSubscriptions.forEach((channel) => {
      supabase.removeChannel(channel);
    });
    this.activeSubscriptions.clear();
  }

  // Utility functions
  async markAsRead(chatId: string, userId: string): Promise<void> {
    try {
      await supabase
        .from('chat_participants')
        .update({ last_read_at: new Date().toISOString() })
        .eq('chat_id', chatId)
        .eq('user_id', userId);
    } catch (error) {
      console.error('Error marking as read:', error);
    }
  }

  async getUnreadCount(userId: string): Promise<number> {
    try {
      const { data, error } = await supabase
        .from('chats')
        .select('unread_count')
        .contains('participants', [userId]);

      if (error) throw error;
      return data?.reduce((acc, chat) => acc + (chat.unread_count || 0), 0) || 0;
    } catch (error) {
      console.error('Error getting unread count:', error);
      return 0;
    }
  }

  async searchMessages(chatId: string, query: string): Promise<ChatMessage[]> {
    try {
      const { data, error } = await supabase
        .from('messages')
        .select('*')
        .eq('chat_id', chatId)
        .textSearch('content', query)
        .order('created_at', { ascending: false })
        .limit(20);

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error searching messages:', error);
      return [];
    }
  }

  // Team and department chats
  async createTeamChat(managerId: string, teamName: string): Promise<Chat | null> {
    try {
      // Get team members
      const { data: teamMembers } = await supabase
        .from('employees')
        .select('id, first_name, last_name')
        .eq('manager_id', managerId);

      if (!teamMembers || teamMembers.length === 0) {
        throw new Error('No team members found');
      }

      const participantIds = [managerId, ...teamMembers.map(m => m.id)];

      return await this.createGroupChat(
        managerId,
        teamName,
        teamMembers.map(m => m.id),
        `Team chat for ${teamName}`
      );
    } catch (error) {
      console.error('Error creating team chat:', error);
      toast.error('Failed to create team chat');
      return null;
    }
  }

  async createDepartmentChat(departmentName: string, creatorId: string): Promise<Chat | null> {
    try {
      // Get department members
      const { data: deptMembers } = await supabase
        .from('employees')
        .select('id, first_name, last_name')
        .eq('department', departmentName);

      if (!deptMembers || deptMembers.length === 0) {
        throw new Error('No department members found');
      }

      const participantIds = deptMembers.map(m => m.id);

      return await this.createGroupChat(
        creatorId,
        `${departmentName} Department`,
        participantIds.filter(id => id !== creatorId),
        `Department-wide chat for ${departmentName}`
      );
    } catch (error) {
      console.error('Error creating department chat:', error);
      toast.error('Failed to create department chat');
      return null;
    }
  }

  // File sharing
  async uploadFile(file: File, chatId: string): Promise<string | null> {
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}.${fileExt}`;
      const filePath = `chat-files/${chatId}/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('chat-files')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage
        .from('chat-files')
        .getPublicUrl(filePath);

      return data.publicUrl;
    } catch (error) {
      console.error('Error uploading file:', error);
      toast.error('Failed to upload file');
      return null;
    }
  }

  // Chat actions
  async addParticipant(chatId: string, userId: string, addedBy: string): Promise<boolean> {
    try {
      const { data: user } = await supabase
        .from('employees')
        .select('first_name, last_name')
        .eq('id', userId)
        .single();

      if (!user) throw new Error('User not found');

      // Add to participants array
      const { data: chat } = await supabase
        .from('chats')
        .select('participants')
        .eq('id', chatId)
        .single();

      if (!chat) throw new Error('Chat not found');

      const updatedParticipants = [...chat.participants, userId];

      await supabase
        .from('chats')
        .update({ participants: updatedParticipants })
        .eq('id', chatId);

      // Add participant record
      await supabase
        .from('chat_participants')
        .insert({
          chat_id: chatId,
          user_id: userId,
          user_name: `${user.first_name} ${user.last_name}`,
          role: 'member'
        });

      // Send system message
      await this.sendSystemMessage(
        chatId,
        `${user.first_name} ${user.last_name} was added to the chat`
      );

      toast.success(`${user.first_name} ${user.last_name} added to chat`);
      return true;
    } catch (error) {
      console.error('Error adding participant:', error);
      toast.error('Failed to add participant');
      return false;
    }
  }

  async removeParticipant(chatId: string, userId: string): Promise<boolean> {
    try {
      const { data: user } = await supabase
        .from('employees')
        .select('first_name, last_name')
        .eq('id', userId)
        .single();

      // Remove from participants array
      const { data: chat } = await supabase
        .from('chats')
        .select('participants')
        .eq('id', chatId)
        .single();

      if (!chat) throw new Error('Chat not found');

      const updatedParticipants = chat.participants.filter((id: string) => id !== userId);

      await supabase
        .from('chats')
        .update({ participants: updatedParticipants })
        .eq('id', chatId);

      // Remove participant record
      await supabase
        .from('chat_participants')
        .delete()
        .eq('chat_id', chatId)
        .eq('user_id', userId);

      // Send system message
      if (user) {
        await this.sendSystemMessage(
          chatId,
          `${user.first_name} ${user.last_name} left the chat`
        );
      }

      toast.success('Participant removed from chat');
      return true;
    } catch (error) {
      console.error('Error removing participant:', error);
      toast.error('Failed to remove participant');
      return false;
    }
  }

  private async sendSystemMessage(chatId: string, content: string): Promise<void> {
    await supabase
      .from('messages')
      .insert({
        chat_id: chatId,
        sender_id: 'system',
        sender_name: 'System',
        sender_avatar: 'SY',
        content,
        type: 'system'
      });
  }

  // Chat settings
  async updateChatName(chatId: string, newName: string): Promise<boolean> {
    try {
      const { error } = await supabase
        .from('chats')
        .update({ name: newName })
        .eq('id', chatId);

      if (error) throw error;
      toast.success('Chat name updated');
      return true;
    } catch (error) {
      console.error('Error updating chat name:', error);
      toast.error('Failed to update chat name');
      return false;
    }
  }

  async archiveChat(chatId: string): Promise<boolean> {
    try {
      const { error } = await supabase
        .from('chats')
        .update({ is_archived: true })
        .eq('id', chatId);

      if (error) throw error;
      toast.success('Chat archived');
      return true;
    } catch (error) {
      console.error('Error archiving chat:', error);
      toast.error('Failed to archive chat');
      return false;
    }
  }

  async deleteChat(chatId: string): Promise<boolean> {
    try {
      // Delete all messages first
      await supabase
        .from('messages')
        .delete()
        .eq('chat_id', chatId);

      // Delete participants
      await supabase
        .from('chat_participants')
        .delete()
        .eq('chat_id', chatId);

      // Delete chat
      const { error } = await supabase
        .from('chats')
        .delete()
        .eq('id', chatId);

      if (error) throw error;
      toast.success('Chat deleted');
      return true;
    } catch (error) {
      console.error('Error deleting chat:', error);
      toast.error('Failed to delete chat');
      return false;
    }
  }
}

export const chatService = ChatService.getInstance();