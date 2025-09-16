'use client';

import { supabase } from './supabase';
import { User, AuthState, authService } from './auth';
import { toast } from 'sonner';

// Real-time subscription manager
class RealtimeManager {
  private channels: Map<string, any> = new Map();

  subscribe(table: string, callback: (payload: any) => void, filter?: string) {
    const channelName = `${table}_${filter || 'all'}`;
    
    if (this.channels.has(channelName)) {
      return this.channels.get(channelName);
    }

    const channel = supabase
      .channel(channelName)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: table,
          filter: filter
        },
        callback
      )
      .subscribe();

    this.channels.set(channelName, channel);
    return channel;
  }

  unsubscribe(channelName: string) {
    const channel = this.channels.get(channelName);
    if (channel) {
      supabase.removeChannel(channel);
      this.channels.delete(channelName);
    }
  }

  unsubscribeAll() {
    this.channels.forEach((channel) => {
      supabase.removeChannel(channel);
    });
    this.channels.clear();
  }
}

export const realtimeManager = new RealtimeManager();

// Export the consolidated auth service
export { authService };

// Employee API
export const employeeApi = {
  async getAll() {
    try {
      const { data, error } = await supabase
        .from('employees')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Employee fetch error:', error);
      toast.error('Failed to fetch employees');
      return [];
    }
  },

  async getById(id: string) {
    try {
      const { data, error } = await supabase
        .from('employees')
        .select('*')
        .eq('id', id)
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Employee fetch error:', error);
      toast.error('Failed to fetch employee');
      return null;
    }
  },

  async create(employee: any) {
    try {
      // Add real-time optimistic update
      const tempId = `temp-${Date.now()}`;
      const optimisticEmployee = { ...employee, id: tempId, created_at: new Date().toISOString() };
      
      const { data, error } = await supabase
        .from('employees')
        .insert(employee)
        .select()
        .single();
      
      if (error) throw error;
      toast.success('Employee created successfully');
      
      // Trigger real-time update
      realtimeManager.subscribe('employees', (payload) => {
        if (payload.eventType === 'INSERT') {
          console.log('New employee added:', payload.new);
        }
      });
      
      return data;
    } catch (error) {
      console.error('Employee creation error:', error);
      toast.error('Failed to create employee');
      throw error;
    }
  },

  async update(id: string, updates: any) {
    try {
      const { data, error } = await supabase
        .from('employees')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single();
      
      if (error) throw error;
      toast.success('Employee updated successfully');
      return data;
    } catch (error) {
      console.error('Employee update error:', error);
      toast.error('Failed to update employee');
      throw error;
    }
  },

  async delete(id: string) {
    try {
      const { error } = await supabase
        .from('employees')
        .delete()
        .eq('id', id);
      
      if (error) throw error;
      toast.success('Employee deleted successfully');
    } catch (error) {
      console.error('Employee deletion error:', error);
      toast.error('Failed to delete employee');
      throw error;
    }
  }
};

// Leave Requests API
export const leaveRequestsApi = {
  async getAll() {
    try {
      const { data, error } = await supabase
        .from('leave_requests')
        .select(`
          *,
          employee:employees(first_name, last_name, position, department)
        `)
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Leave requests fetch error:', error);
      toast.error('Failed to fetch leave requests');
      return [];
    }
  },

  async getByEmployeeId(employeeId: string) {
    try {
      const { data, error } = await supabase
        .from('leave_requests')
        .select('*')
        .eq('employee_id', employeeId)
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Employee leave requests fetch error:', error);
      toast.error('Failed to fetch leave requests');
      return [];
    }
  },

  async create(leaveRequest: any) {
    try {
      // Validate required fields
      if (!leaveRequest.employee_id || !leaveRequest.type || !leaveRequest.start_date || !leaveRequest.end_date) {
        throw new Error('Missing required fields for leave request');
      }

      const { data, error } = await supabase
        .from('leave_requests')
        .insert(leaveRequest)
        .select()
        .single();
      
      if (error) throw error;
      toast.success('Leave request submitted successfully');
      
      // Send notification to manager
      if (leaveRequest.employee_id) {
        await this.notifyManager(leaveRequest.employee_id, 'New leave request submitted');
      }
      
      return data;
    } catch (error) {
      console.error('Leave request creation error:', error);
      toast.error('Failed to submit leave request');
      throw error;
    }
  },

  async approve(id: string, approverId: string) {
    try {
      // Get leave request details first
      const { data: leaveRequest } = await supabase
        .from('leave_requests')
        .select('*, employee:employees(first_name, last_name)')
        .eq('id', id)
        .single();

      const { data, error } = await supabase
        .from('leave_requests')
        .update({
          status: 'approved',
          approved_by: approverId,
          approved_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        })
        .eq('id', id)
        .select()
        .single();
      
      if (error) throw error;
      
      const employeeName = leaveRequest?.employee ? 
        `${leaveRequest.employee.first_name} ${leaveRequest.employee.last_name}` : 'Employee';
      
      toast.success(`Leave request approved for ${employeeName}`);
      
      // Send notification to employee
      if (leaveRequest?.employee_id) {
        await notificationsApi.create({
          user_id: leaveRequest.employee_id,
          title: 'Leave Request Approved',
          message: 'Your leave request has been approved by your manager',
          type: 'success'
        });
      }
      
      return data;
    } catch (error) {
      console.error('Leave approval error:', error);
      toast.error('Failed to approve leave request');
      throw error;
    }
  },

  async reject(id: string, approverId: string) {
    try {
      // Get leave request details first
      const { data: leaveRequest } = await supabase
        .from('leave_requests')
        .select('*, employee:employees(first_name, last_name)')
        .eq('id', id)
        .single();

      const { data, error } = await supabase
        .from('leave_requests')
        .update({
          status: 'rejected',
          approved_by: approverId,
          approved_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        })
        .eq('id', id)
        .select()
        .single();
      
      if (error) throw error;
      
      const employeeName = leaveRequest?.employee ? 
        `${leaveRequest.employee.first_name} ${leaveRequest.employee.last_name}` : 'Employee';
      
      toast.success(`Leave request rejected for ${employeeName}`);
      
      // Send notification to employee
      if (leaveRequest?.employee_id) {
        await notificationsApi.create({
          user_id: leaveRequest.employee_id,
          title: 'Leave Request Rejected',
          message: 'Your leave request has been rejected. Please contact your manager for details.',
          type: 'warning'
        });
      }
      
      return data;
    } catch (error) {
      console.error('Leave rejection error:', error);
      toast.error('Failed to reject leave request');
      throw error;
    }
  },

  async notifyManager(employeeId: string, message: string) {
    try {
      // Get employee's manager
      const { data: employee } = await supabase
        .from('employees')
        .select('manager_id, first_name, last_name')
        .eq('id', employeeId)
        .single();

      if (employee?.manager_id) {
        await notificationsApi.create({
          user_id: employee.manager_id,
          title: 'Team Member Update',
          message: `${employee.first_name} ${employee.last_name}: ${message}`,
          type: 'info'
        });
      }
    } catch (error) {
      console.error('Manager notification error:', error);
    }
  }
};

// Notifications API
export const notificationsApi = {
  async getByUserId(userId: string) {
    try {
      const { data, error } = await supabase
        .from('notifications')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Notifications fetch error:', error);
      return [];
    }
  },

  async create(notification: any) {
    try {
      const { data, error } = await supabase
        .from('notifications')
        .insert(notification)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Notification creation error:', error);
      throw error;
    }
  },

  async markAsRead(id: string) {
    try {
      const { data, error } = await supabase
        .from('notifications')
        .update({ read: true, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Notification update error:', error);
      throw error;
    }
  }
};