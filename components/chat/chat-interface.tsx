'use client';

import { useState, useEffect, useRef } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { chatService, Chat, ChatMessage } from '@/lib/chat-service';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  MessageSquare, Send, Plus, Search, MoreVertical,
  Users, Settings, Archive, Trash2, Edit, Reply,
  Paperclip, Image, Smile, Phone, Video, Info
} from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { toast } from 'sonner';

interface ChatInterfaceProps {
  className?: string;
}

export function ChatInterface({ className = '' }: ChatInterfaceProps) {
  const { user } = useAuth();
  const [chats, setChats] = useState<Chat[]>([]);
  const [activeChat, setActiveChat] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showNewChatDialog, setShowNewChatDialog] = useState(false);
  const [showGroupChatDialog, setShowGroupChatDialog] = useState(false);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [newChatData, setNewChatData] = useState({
    type: 'direct' as 'direct' | 'group',
    name: '',
    description: '',
    selectedUsers: [] as string[]
  });

  const [availableUsers, setAvailableUsers] = useState<any[]>([]);

  useEffect(() => {
    if (user) {
      loadChats();
      loadAvailableUsers();
    }
  }, [user]);

  useEffect(() => {
    if (activeChat) {
      loadMessages(activeChat.id);
      
      // Subscribe to real-time messages
      const subscription = chatService.subscribeToChat(activeChat.id, (message) => {
        setMessages(prev => [...prev, message]);
        scrollToBottom();
      });

      return () => {
        chatService.unsubscribeFromChat(activeChat.id);
      };
    }
  }, [activeChat]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const loadChats = async () => {
    if (!user) return;
    
    setLoading(true);
    try {
      const userChats = await chatService.getUserChats(user.id);
      setChats(userChats);
    } catch (error) {
      console.error('Error loading chats:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadAvailableUsers = async () => {
    try {
      const { data, error } = await supabase
        .from('employees')
        .select('id, first_name, last_name, position, department')
        .neq('id', user?.id)
        .eq('status', 'active');

      if (error) throw error;
      setAvailableUsers(data || []);
    } catch (error) {
      console.error('Error loading users:', error);
    }
  };

  const loadMessages = async (chatId: string) => {
    try {
      const chatMessages = await chatService.getChatMessages(chatId);
      setMessages(chatMessages);
      
      // Mark as read
      if (user) {
        await chatService.markAsRead(chatId, user.id);
      }
    } catch (error) {
      console.error('Error loading messages:', error);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !activeChat || !user) return;

    const message = await chatService.sendMessage(
      activeChat.id,
      user.id,
      newMessage.trim()
    );

    if (message) {
      setMessages(prev => [...prev, message]);
      setNewMessage('');
      scrollToBottom();
    }
  };

  const handleCreateDirectChat = async (targetUserId: string) => {
    if (!user) return;

    const chat = await chatService.createDirectChat(user.id, targetUserId);
    if (chat) {
      setChats(prev => [chat, ...prev]);
      setActiveChat(chat);
      setShowNewChatDialog(false);
    }
  };

  const handleCreateGroupChat = async () => {
    if (!user || !newChatData.name || newChatData.selectedUsers.length === 0) {
      toast.error('Please fill in all required fields');
      return;
    }

    const chat = await chatService.createGroupChat(
      user.id,
      newChatData.name,
      newChatData.selectedUsers,
      newChatData.description
    );

    if (chat) {
      setChats(prev => [chat, ...prev]);
      setActiveChat(chat);
      setShowGroupChatDialog(false);
      setNewChatData({
        type: 'direct',
        name: '',
        description: '',
        selectedUsers: []
      });
    }
  };

  const handleUserSelection = (userId: string, checked: boolean) => {
    setNewChatData(prev => ({
      ...prev,
      selectedUsers: checked 
        ? [...prev.selectedUsers, userId]
        : prev.selectedUsers.filter(id => id !== userId)
    }));
  };

  const filteredChats = chats.filter(chat =>
    chat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getLastMessagePreview = (chat: Chat) => {
    if (!chat.last_message) return 'No messages yet';
    
    const content = chat.last_message.content;
    return content.length > 50 ? `${content.substring(0, 50)}...` : content;
  };

  const formatMessageTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);

    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } else {
      return date.toLocaleDateString();
    }
  };

  return (
    <div className={`flex h-full bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700 ${className}`}>
      {/* Chat List Sidebar */}
      <div className="w-80 border-r border-slate-200 dark:border-slate-700 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Messages</h2>
            <div className="flex items-center space-x-2">
              <Button size="sm" variant="outline" onClick={() => setShowNewChatDialog(true)}>
                <Plus className="w-4 h-4" />
              </Button>
              <Button size="sm" variant="outline" onClick={() => setShowGroupChatDialog(true)}>
                <Users className="w-4 h-4" />
              </Button>
            </div>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Chat List */}
        <ScrollArea className="flex-1">
          <div className="p-2 space-y-1">
            {filteredChats.map((chat) => (
              <div
                key={chat.id}
                className={`p-3 rounded-lg cursor-pointer transition-colors hover:bg-slate-100 dark:hover:bg-slate-800 ${
                  activeChat?.id === chat.id ? 'bg-blue-100 dark:bg-blue-900/30' : ''
                }`}
                onClick={() => setActiveChat(chat)}
              >
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={chat.avatar_url} alt={chat.name} />
                      <AvatarFallback className="bg-gradient-to-r from-blue-600 to-teal-600 text-white">
                        {chat.type === 'direct' ? chat.name.split(' ').map(n => n[0]).join('') : chat.name[0]}
                      </AvatarFallback>
                    </Avatar>
                    {chat.type === 'group' && (
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-blue-600 rounded-full flex items-center justify-center">
                        <Users className="w-2 h-2 text-white" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-slate-900 dark:text-white truncate">{chat.name}</p>
                      {chat.unread_count > 0 && (
                        <Badge variant="destructive" className="text-xs">
                          {chat.unread_count}
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 truncate">
                      {getLastMessagePreview(chat)}
                    </p>
                    {chat.last_message && (
                      <p className="text-xs text-slate-500 dark:text-slate-500">
                        {formatMessageTime(chat.last_message.created_at)}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {activeChat ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Avatar className="w-10 h-10">
                  <AvatarImage src={activeChat.avatar_url} alt={activeChat.name} />
                  <AvatarFallback className="bg-gradient-to-r from-blue-600 to-teal-600 text-white">
                    {activeChat.type === 'direct' ? activeChat.name.split(' ').map(n => n[0]).join('') : activeChat.name[0]}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white">{activeChat.name}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {activeChat.type === 'direct' ? 'Direct Message' : `${activeChat.participants.length} members`}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button size="sm" variant="outline">
                  <Phone className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="outline">
                  <Video className="w-4 h-4" />
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button size="sm" variant="outline">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Info className="w-4 h-4 mr-2" />
                      Chat Info
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Archive className="w-4 h-4 mr-2" />
                      Archive Chat
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-red-600">
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete Chat
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender_id === user?.id ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[70%] ${message.sender_id === user?.id ? 'order-2' : 'order-1'}`}>
                      {message.sender_id !== user?.id && (
                        <div className="flex items-center space-x-2 mb-1">
                          <Avatar className="w-6 h-6">
                            <AvatarFallback className="bg-gradient-to-r from-blue-600 to-teal-600 text-white text-xs">
                              {message.sender_avatar}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-xs text-slate-600 dark:text-slate-400">{message.sender_name}</span>
                        </div>
                      )}
                      <div
                        className={`rounded-lg p-3 ${
                          message.sender_id === user?.id
                            ? 'bg-blue-600 text-white'
                            : message.type === 'system'
                            ? 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-center'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white'
                        }`}
                      >
                        <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                        <div className="flex items-center justify-between mt-2">
                          <span className={`text-xs ${
                            message.sender_id === user?.id ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'
                          }`}>
                            {formatMessageTime(message.created_at)}
                          </span>
                          {message.edited && (
                            <span className={`text-xs ${
                              message.sender_id === user?.id ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'
                            }`}>
                              (edited)
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>

            {/* Message Input */}
            <div className="p-4 border-t border-slate-200 dark:border-slate-700">
              <div className="flex items-center space-x-2">
                <Button size="sm" variant="outline">
                  <Paperclip className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="outline">
                  <Image className="w-4 h-4" />
                </Button>
                <div className="flex-1 relative">
                  <Input
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type a message..."
                    className="pr-12"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                  />
                  <Button
                    size="sm"
                    variant="ghost"
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1 h-6 w-6"
                  >
                    <Smile className="w-4 h-4" />
                  </Button>
                </div>
                <Button 
                  onClick={handleSendMessage}
                  disabled={!newMessage.trim()}
                  className="bg-gradient-to-r from-blue-600 to-teal-600"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <MessageSquare className="w-16 h-16 text-slate-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Select a conversation</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-4">
                Choose a chat from the sidebar to start messaging
              </p>
              <Button onClick={() => setShowNewChatDialog(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Start New Chat
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* New Direct Chat Dialog */}
      <Dialog open={showNewChatDialog} onOpenChange={setShowNewChatDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Start New Chat</DialogTitle>
            <DialogDescription>
              Select a colleague to start a direct conversation
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input placeholder="Search colleagues..." className="pl-10" />
            </div>
            <ScrollArea className="h-64">
              <div className="space-y-2">
                {availableUsers.map((user) => (
                  <div
                    key={user.id}
                    className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                    onClick={() => handleCreateDirectChat(user.id)}
                  >
                    <Avatar className="w-8 h-8">
                      <AvatarFallback className="bg-gradient-to-r from-blue-600 to-teal-600 text-white text-sm">
                        {user.first_name[0]}{user.last_name[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">
                        {user.first_name} {user.last_name}
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">{user.position}</p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
        </DialogContent>
      </Dialog>

      {/* New Group Chat Dialog */}
      <Dialog open={showGroupChatDialog} onOpenChange={setShowGroupChatDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Create Group Chat</DialogTitle>
            <DialogDescription>
              Create a group conversation with multiple colleagues
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="group-name">Group Name</Label>
              <Input
                id="group-name"
                value={newChatData.name}
                onChange={(e) => setNewChatData(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Enter group name..."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="group-description">Description (Optional)</Label>
              <Textarea
                id="group-description"
                value={newChatData.description}
                onChange={(e) => setNewChatData(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Group description..."
                rows={2}
              />
            </div>
            <div className="space-y-2">
              <Label>Select Members</Label>
              <ScrollArea className="h-48 border border-slate-200 dark:border-slate-700 rounded-lg p-2">
                <div className="space-y-2">
                  {availableUsers.map((user) => (
                    <div key={user.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={user.id}
                        checked={newChatData.selectedUsers.includes(user.id)}
                        onCheckedChange={(checked) => handleUserSelection(user.id, checked as boolean)}
                      />
                      <Avatar className="w-6 h-6">
                        <AvatarFallback className="bg-gradient-to-r from-blue-600 to-teal-600 text-white text-xs">
                          {user.first_name[0]}{user.last_name[0]}
                        </AvatarFallback>
                      </Avatar>
                      <Label htmlFor={user.id} className="text-sm">
                        {user.first_name} {user.last_name} - {user.position}
                      </Label>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </div>
            <div className="flex justify-end space-x-3">
              <Button variant="outline" onClick={() => setShowGroupChatDialog(false)}>
                Cancel
              </Button>
              <Button 
                onClick={handleCreateGroupChat}
                disabled={!newChatData.name || newChatData.selectedUsers.length === 0}
                className="bg-gradient-to-r from-blue-600 to-teal-600"
              >
                Create Group
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}