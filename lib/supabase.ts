import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-anon-key';

// Enhanced error handling for missing environment variables
if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
  console.warn('⚠️ Supabase environment variables not configured. Please set up your Supabase project.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  realtime: {
    params: {
      eventsPerSecond: 20,
    },
  },
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

// Enhanced connection testing
export async function testConnection() {
  try {
    console.log('🔍 Testing Supabase connection...');
    
    // Test basic connection
    const { data, error } = await supabase.from('employees').select('count').limit(1);
    
    if (error) {
      console.error('❌ Database connection failed:', error);
      return false;
    }
    
    console.log('✅ Database connection successful');
    
    // Test real-time connection
    if (typeof window !== 'undefined') {
      const channel = supabase.channel('connection_test');
      
      return new Promise((resolve) => {
        const timeout = setTimeout(() => {
          console.log('⚠️ Real-time connection timeout (expected in development)');
          supabase.removeChannel(channel);
          resolve(true); // Still consider success for basic functionality
        }, 5000);
        
        channel.subscribe((status) => {
          console.log('📡 Real-time status:', status);
          
          if (status === 'SUBSCRIBED') {
            console.log('✅ Real-time connection established');
            clearTimeout(timeout);
            supabase.removeChannel(channel);
            resolve(true);
          } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
            console.log('⚠️ Real-time connection issue (expected in development)');
            clearTimeout(timeout);
            supabase.removeChannel(channel);
            resolve(true); // Still allow basic functionality
          }
        });
      });
    }
    
    return true;
  } catch (error) {
    console.error('❌ Connection test failed:', error);
    return false;
  }
}

// Real-time connection monitoring with enhanced error handling
export function monitorRealtimeConnection() {
  if (typeof window === 'undefined') return () => {};
  
  const channel = supabase.channel('connection_monitor');
  
  channel.subscribe((status) => {
    console.log('📡 Real-time connection status:', status);
    
    switch (status) {
      case 'SUBSCRIBED':
        console.log('✅ Real-time connection established');
        break;
      case 'CHANNEL_ERROR':
        console.warn('⚠️ Real-time connection error - this is expected in development');
        break;
      case 'TIMED_OUT':
        console.warn('⚠️ Real-time connection timed out - this is expected in development');
        break;
      case 'CLOSED':
        console.log('📴 Real-time connection closed');
        break;
    }
  });
  
  return () => {
    try {
      supabase.removeChannel(channel);
    } catch (error) {
      console.warn('Warning: Error removing channel:', error);
    }
  };
}

// Initialize connection monitoring
if (typeof window !== 'undefined') {
  // Only initialize in browser after hydration
  if (document.readyState === 'complete') {
    setTimeout(() => {
      try {
        testConnection().then((success) => {
          if (success) {
            console.log('🚀 Supabase initialization complete');
            monitorRealtimeConnection();
          } else {
            console.error('❌ Supabase initialization failed');
          }
        });
      } catch (error) {
        console.warn('⚠️ Supabase initialization error:', error);
      }
    }, 1000);
  } else {
    window.addEventListener('load', () => {
      setTimeout(() => {
        try {
          testConnection().then((success) => {
            if (success) {
              console.log('🚀 Supabase initialization complete');
              monitorRealtimeConnection();
            } else {
              console.error('❌ Supabase initialization failed');
            }
          });
        } catch (error) {
          console.warn('⚠️ Supabase initialization error:', error);
        }
      }, 1000);
    });
  }
}

export type Database = {
  public: {
    Tables: {
      employees: {
        Row: {
          id: string;
          email: string;
          first_name: string;
          last_name: string;
          position: string;
          department: string;
          manager_id: string | null;
          hire_date: string;
          status: 'active' | 'inactive' | 'on_leave';
          location: string;
          phone: string | null;
          avatar_url: string | null;
          role: 'employee' | 'manager' | 'hr' | 'admin';
          salary: number | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          first_name: string;
          last_name: string;
          position: string;
          department: string;
          manager_id?: string | null;
          hire_date: string;
          status?: 'active' | 'inactive' | 'on_leave';
          location: string;
          phone?: string | null;
          avatar_url?: string | null;
          role?: 'employee' | 'manager' | 'hr' | 'admin';
          salary?: number | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          first_name?: string;
          last_name?: string;
          position?: string;
          department?: string;
          manager_id?: string | null;
          hire_date?: string;
          status?: 'active' | 'inactive' | 'on_leave';
          location?: string;
          phone?: string | null;
          avatar_url?: string | null;
          role?: 'employee' | 'manager' | 'hr' | 'admin';
          salary?: number | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      leave_requests: {
        Row: {
          id: string;
          employee_id: string;
          type: 'annual' | 'sick' | 'personal' | 'maternity' | 'paternity';
          start_date: string;
          end_date: string;
          days: number;
          reason: string | null;
          status: 'pending' | 'approved' | 'rejected';
          approved_by: string | null;
          approved_at: string | null;
          emergency_contact: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          employee_id: string;
          type: 'annual' | 'sick' | 'personal' | 'maternity' | 'paternity';
          start_date: string;
          end_date: string;
          days: number;
          reason?: string | null;
          status?: 'pending' | 'approved' | 'rejected';
          approved_by?: string | null;
          approved_at?: string | null;
          emergency_contact?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          employee_id?: string;
          type?: 'annual' | 'sick' | 'personal' | 'maternity' | 'paternity';
          start_date?: string;
          end_date?: string;
          days?: number;
          reason?: string | null;
          status?: 'pending' | 'approved' | 'rejected';
          approved_by?: string | null;
          approved_at?: string | null;
          emergency_contact?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      goals: {
        Row: {
          id: string;
          employee_id: string;
          title: string;
          description: string;
          category: 'technical' | 'learning' | 'leadership' | 'personal';
          priority: 'high' | 'medium' | 'low';
          progress: number;
          status: 'not_started' | 'in_progress' | 'completed' | 'on_hold';
          start_date: string;
          due_date: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          employee_id: string;
          title: string;
          description: string;
          category: 'technical' | 'learning' | 'leadership' | 'personal';
          priority?: 'high' | 'medium' | 'low';
          progress?: number;
          status?: 'not_started' | 'in_progress' | 'completed' | 'on_hold';
          start_date: string;
          due_date: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          employee_id?: string;
          title?: string;
          description?: string;
          category?: 'technical' | 'learning' | 'leadership' | 'personal';
          priority?: 'high' | 'medium' | 'low';
          progress?: number;
          status?: 'not_started' | 'in_progress' | 'completed' | 'on_hold';
          start_date?: string;
          due_date?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      candidates: {
        Row: {
          id: string;
          name: string;
          email: string;
          phone: string | null;
          position: string;
          location: string;
          experience_years: number;
          skills: string[];
          education: string | null;
          status: 'new' | 'screening' | 'interview' | 'offer' | 'hired' | 'rejected';
          stage: string;
          match_score: number;
          salary_expectation: string | null;
          availability: string | null;
          source: string | null;
          resume_url: string | null;
          applied_date: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          email: string;
          phone?: string | null;
          position: string;
          location: string;
          experience_years?: number;
          skills?: string[];
          education?: string | null;
          status?: 'new' | 'screening' | 'interview' | 'offer' | 'hired' | 'rejected';
          stage: string;
          match_score?: number;
          salary_expectation?: string | null;
          availability?: string | null;
          source?: string | null;
          resume_url?: string | null;
          applied_date?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          email?: string;
          phone?: string | null;
          position?: string;
          location?: string;
          experience_years?: number;
          skills?: string[];
          education?: string | null;
          status?: 'new' | 'screening' | 'interview' | 'offer' | 'hired' | 'rejected';
          stage?: string;
          match_score?: number;
          salary_expectation?: string | null;
          availability?: string | null;
          source?: string | null;
          resume_url?: string | null;
          applied_date?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      job_postings: {
        Row: {
          id: string;
          title: string;
          department: string;
          location: string;
          type: 'full_time' | 'part_time' | 'contract' | 'internship';
          salary_min: number | null;
          salary_max: number | null;
          description: string;
          requirements: string[];
          status: 'active' | 'draft' | 'closed' | 'on_hold';
          posted_date: string;
          deadline: string | null;
          created_by: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          department: string;
          location: string;
          type?: 'full_time' | 'part_time' | 'contract' | 'internship';
          salary_min?: number | null;
          salary_max?: number | null;
          description: string;
          requirements?: string[];
          status?: 'active' | 'draft' | 'closed' | 'on_hold';
          posted_date?: string;
          deadline?: string | null;
          created_by: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          department?: string;
          location?: string;
          type?: 'full_time' | 'part_time' | 'contract' | 'internship';
          salary_min?: number | null;
          salary_max?: number | null;
          description?: string;
          requirements?: string[];
          status?: 'active' | 'draft' | 'closed' | 'on_hold';
          posted_date?: string;
          deadline?: string | null;
          created_by?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      attendance: {
        Row: {
          id: string;
          employee_id: string;
          date: string;
          check_in: string | null;
          check_out: string | null;
          break_start: string | null;
          break_end: string | null;
          total_hours: number | null;
          status: 'present' | 'absent' | 'late' | 'half_day';
          location: 'office' | 'remote' | 'client_site';
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          employee_id: string;
          date: string;
          check_in?: string | null;
          check_out?: string | null;
          break_start?: string | null;
          break_end?: string | null;
          total_hours?: number | null;
          status?: 'present' | 'absent' | 'late' | 'half_day';
          location?: 'office' | 'remote' | 'client_site';
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          employee_id?: string;
          date?: string;
          check_in?: string | null;
          check_out?: string | null;
          break_start?: string | null;
          break_end?: string | null;
          total_hours?: number | null;
          status?: 'present' | 'absent' | 'late' | 'half_day';
          location?: 'office' | 'remote' | 'client_site';
          created_at?: string;
          updated_at?: string;
        };
      };
      notifications: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          message: string;
          type: 'info' | 'success' | 'warning' | 'error';
          read: boolean;
          action_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title: string;
          message: string;
          type?: 'info' | 'success' | 'warning' | 'error';
          read?: boolean;
          action_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          title?: string;
          message?: string;
          type?: 'info' | 'success' | 'warning' | 'error';
          read?: boolean;
          action_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      feedback: {
        Row: {
          id: string;
          from_employee_id: string;
          to_employee_id: string;
          type: 'peer' | 'manager' | 'subordinate' | 'self';
          category: string;
          message: string;
          rating: number | null;
          status: 'draft' | 'submitted' | 'acknowledged';
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          from_employee_id: string;
          to_employee_id: string;
          type: 'peer' | 'manager' | 'subordinate' | 'self';
          category: string;
          message: string;
          rating?: number | null;
          status?: 'draft' | 'submitted' | 'acknowledged';
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          from_employee_id?: string;
          to_employee_id?: string;
          type?: 'peer' | 'manager' | 'subordinate' | 'self';
          category?: string;
          message?: string;
          rating?: number | null;
          status?: 'draft' | 'submitted' | 'acknowledged';
          created_at?: string;
          updated_at?: string;
        };
      };
      chats: {
        Row: {
          id: string;
          name: string;
          type: 'direct' | 'group' | 'team' | 'department';
          description: string | null;
          avatar_url: string | null;
          created_by: string;
          participants: string[];
          unread_count: number;
          is_archived: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          type: 'direct' | 'group' | 'team' | 'department';
          description?: string | null;
          avatar_url?: string | null;
          created_by: string;
          participants?: string[];
          unread_count?: number;
          is_archived?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          type?: 'direct' | 'group' | 'team' | 'department';
          description?: string | null;
          avatar_url?: string | null;
          created_by?: string;
          participants?: string[];
          unread_count?: number;
          is_archived?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      chat_participants: {
        Row: {
          id: string;
          chat_id: string;
          user_id: string;
          user_name: string;
          user_avatar: string | null;
          role: 'admin' | 'member';
          joined_at: string;
          last_read_at: string | null;
        };
        Insert: {
          id?: string;
          chat_id: string;
          user_id: string;
          user_name: string;
          user_avatar?: string | null;
          role?: 'admin' | 'member';
          joined_at?: string;
          last_read_at?: string | null;
        };
        Update: {
          id?: string;
          chat_id?: string;
          user_id?: string;
          user_name?: string;
          user_avatar?: string | null;
          role?: 'admin' | 'member';
          joined_at?: string;
          last_read_at?: string | null;
        };
      };
      messages: {
        Row: {
          id: string;
          chat_id: string;
          sender_id: string;
          sender_name: string;
          sender_avatar: string;
          content: string;
          type: 'text' | 'file' | 'image' | 'system';
          file_url: string | null;
          file_name: string | null;
          reply_to: string | null;
          edited: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          chat_id: string;
          sender_id: string;
          sender_name: string;
          sender_avatar: string;
          content: string;
          type?: 'text' | 'file' | 'image' | 'system';
          file_url?: string | null;
          file_name?: string | null;
          reply_to?: string | null;
          edited?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          chat_id?: string;
          sender_id?: string;
          sender_name?: string;
          sender_avatar?: string;
          content?: string;
          type?: 'text' | 'file' | 'image' | 'system';
          file_url?: string | null;
          file_name?: string | null;
          reply_to?: string | null;
          edited?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
  };
};