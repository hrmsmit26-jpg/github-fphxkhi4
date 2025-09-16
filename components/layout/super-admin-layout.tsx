'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  LayoutDashboard, Users, Building2, Settings, BarChart3,
  Shield, Bot, CreditCard, Puzzle, FileText, HelpCircle,
  User, LogOut, Bell, Search, Menu, X, Crown,
  Database, Activity, Globe, Zap, MessageSquare
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { ChatInterface } from '@/components/chat/chat-interface';
import { supabase } from '@/lib/supabase';
import { toast } from 'sonner';

interface SuperAdminLayoutProps {
  children: React.ReactNode;
}

export function SuperAdminLayout({ children }: SuperAdminLayoutProps) {
  const { user, signOut } = useAuth();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [systemStatus, setSystemStatus] = useState({
    database: 'checking',
    realtime: 'checking',
    users: 0,
    organizations: 0
  });

  const navigation = [
    {
      name: 'Dashboard',
      href: '/super-admin/dashboard',
      icon: LayoutDashboard,
      description: 'System overview and metrics'
    },
    {
      name: 'Users & Roles',
      href: '/super-admin/users',
      icon: Users,
      description: 'User management and permissions'
    },
    {
      name: 'Organizations',
      href: '/super-admin/organizations',
      icon: Building2,
      description: 'Multi-company management'
    },
    {
      name: 'Analytics',
      href: '/super-admin/analytics',
      icon: BarChart3,
      description: 'System analytics and insights'
    },
    {
      name: 'Billing',
      href: '/super-admin/billing',
      icon: CreditCard,
      description: 'Subscription and billing management'
    },
    {
      name: 'Modules',
      href: '/super-admin/modules',
      icon: Puzzle,
      description: 'Feature and module management'
    },
    {
      name: 'Compliance',
      href: '/super-admin/compliance',
      icon: Shield,
      description: 'Security and compliance monitoring'
    },
    {
      name: 'AI Settings',
      href: '/super-admin/ai-settings',
      icon: Bot,
      description: 'AI configuration and management'
    },
    {
      name: 'Support',
      href: '/super-admin/support',
      icon: HelpCircle,
      description: 'Support tickets and help desk'
    },
    {
      name: 'Settings',
      href: '/super-admin/settings',
      icon: Settings,
      description: 'System configuration'
    },
    {
      name: 'Profile',
      href: '/super-admin/profile',
      icon: User,
      description: 'Admin profile management'
    }
  ];

  useEffect(() => {
    // Check system status
    checkSystemStatus();
    
    // Load notifications
    loadNotifications();
    
    // Set up real-time subscriptions
    const channel = supabase
      .channel('super_admin_updates')
      .on('postgres_changes', { 
        event: '*', 
        schema: 'public', 
        table: 'employees' 
      }, () => {
        checkSystemStatus();
      })
      .on('postgres_changes', { 
        event: 'INSERT', 
        schema: 'public', 
        table: 'notifications' 
      }, (payload) => {
        if (payload.new.user_id === user?.id) {
          loadNotifications();
          toast.info('New notification received');
        }
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user]);

  const checkSystemStatus = async () => {
    try {
      // Test database connection
      const { data: dbTest, error: dbError } = await supabase
        .from('employees')
        .select('count')
        .limit(1);
      
      // Get user count
      const { data: users } = await supabase
        .from('employees')
        .select('id');
      
      // Get organization count (simulated)
      const organizations = Math.floor((users?.length || 0) / 50) + 1;
      
      setSystemStatus({
        database: dbError ? 'error' : 'connected',
        realtime: 'connected', // Assume connected for demo
        users: users?.length || 0,
        organizations: organizations
      });
    } catch (error) {
      console.error('System status check failed:', error);
      setSystemStatus(prev => ({ ...prev, database: 'error' }));
    }
  };

  const loadNotifications = async () => {
    if (!user) return;
    
    try {
      const { data } = await supabase
        .from('notifications')
        .select('*')
        .eq('user_id', user.id)
        .eq('read', false)
        .order('created_at', { ascending: false })
        .limit(5);
      
      setNotifications(data || []);
    } catch (error) {
      console.error('Failed to load notifications:', error);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    router.push('/');
  };

  const handleToggleChat = () => {
    setShowChat(!showChat);
  };

  const currentPath = typeof window !== 'undefined' ? window.location.pathname : '';

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex">
      {/* Sidebar */}
      <div className={cn(
        "fixed inset-y-0 left-0 z-50 w-72 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 transform transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:inset-0",
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-700">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg">
                <Crown className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">Super Admin</h2>
                <p className="text-xs text-slate-600 dark:text-slate-400">System Control</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* System Status */}
          <div className="p-4 border-b border-slate-200 dark:border-slate-700">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600 dark:text-slate-400">Database</span>
                <Badge variant={systemStatus.database === 'connected' ? 'default' : 'destructive'}>
                  {systemStatus.database === 'connected' ? 'Online' : 'Error'}
                </Badge>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600 dark:text-slate-400">Users</span>
                <span className="font-medium text-slate-900 dark:text-white">{systemStatus.users}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600 dark:text-slate-400">Organizations</span>
                <span className="font-medium text-slate-900 dark:text-white">{systemStatus.organizations}</span>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <ScrollArea className="flex-1 px-4 py-6">
            <nav className="space-y-2">
              {navigation.map((item) => {
                const isActive = currentPath === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                      isActive
                        ? "bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300"
                        : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
                    )}
                  >
                    <item.icon className="w-5 h-5" />
                    <div className="flex-1">
                      <div>{item.name}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">{item.description}</div>
                    </div>
                  </Link>
                );
              })}
            </nav>
          </ScrollArea>

          {/* User Profile */}
          <div className="p-4 border-t border-slate-200 dark:border-slate-700">
            <div className="flex items-center space-x-3 mb-4">
              <Avatar className="w-10 h-10">
                <AvatarImage src="" alt={user?.first_name} />
                <AvatarFallback className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                  {user?.first_name?.[0]}{user?.last_name?.[0]}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
                  {user?.first_name} {user?.last_name}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400 truncate">
                  {user?.position}
                </p>
              </div>
            </div>
            
            <div className="space-y-2">
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start"
                onClick={handleToggleChat}
              >
                <MessageSquare className="w-4 h-4 mr-2" />
                {showChat ? 'Hide Chat' : 'Show Chat'}
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                className="w-full justify-start"
                onClick={handleSignOut}
              >
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 lg:ml-0">
        {/* Top Bar */}
        <header className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                className="lg:hidden"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="w-5 h-5" />
              </Button>
              
              <div className="flex items-center space-x-3">
                <Crown className="w-6 h-6 text-purple-600" />
                <div>
                  <h1 className="text-lg font-semibold text-slate-900 dark:text-white">Super Admin Portal</h1>
                  <p className="text-sm text-slate-600 dark:text-slate-400">System Administration</p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {/* System Status Indicators */}
              <div className="hidden md:flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <div className={`w-2 h-2 rounded-full ${
                    systemStatus.database === 'connected' ? 'bg-green-500' : 'bg-red-500'
                  }`} />
                  <span className="text-sm text-slate-600 dark:text-slate-400">DB</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Activity className="w-4 h-4 text-blue-600" />
                  <span className="text-sm text-slate-600 dark:text-slate-400">{systemStatus.users}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Globe className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-slate-600 dark:text-slate-400">{systemStatus.organizations}</span>
                </div>
              </div>

              {/* Notifications */}
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="w-5 h-5" />
                {notifications.length > 0 && (
                  <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center text-xs">
                    {notifications.length}
                  </Badge>
                )}
              </Button>

              {/* Chat Toggle */}
              <Button
                variant="ghost"
                size="sm"
                onClick={handleToggleChat}
                className={showChat ? 'bg-blue-100 dark:bg-blue-900/50' : ''}
              >
                <MessageSquare className="w-5 h-5" />
              </Button>

              {/* User Menu */}
              <Avatar className="w-8 h-8 cursor-pointer">
                <AvatarImage src="" alt={user?.first_name} />
                <AvatarFallback className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                  {user?.first_name?.[0]}{user?.last_name?.[0]}
                </AvatarFallback>
              </Avatar>
            </div>
          </div>
        </header>

        <div className="flex h-[calc(100vh-73px)]">
          {/* Main Content Area */}
          <main className={cn(
            "flex-1 overflow-auto",
            showChat ? "mr-80" : ""
          )}>
            <div className="p-6">
              {children}
            </div>
          </main>

          {/* Chat Sidebar */}
          {showChat && (
            <div className="w-80 border-l border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800">
              <div className="h-full flex flex-col">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-slate-900 dark:text-white">Admin Chat</h3>
                    <Button variant="ghost" size="sm" onClick={() => setShowChat(false)}>
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <div className="flex-1">
                  <ChatInterface className="h-full border-0" />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}