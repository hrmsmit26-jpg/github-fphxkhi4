'use client';

import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { toast } from 'sonner';

export interface RealtimeSubscription {
  id: string;
  table: string;
  event: string;
  callback: (payload: any) => void;
  channel: any;
}

export function useRealtime() {
  const [subscriptions, setSubscriptions] = useState<Map<string, RealtimeSubscription>>(new Map());
  const [connectionStatus, setConnectionStatus] = useState<'connecting' | 'connected' | 'disconnected'>('connecting');

  useEffect(() => {
    // Monitor real-time connection status
    const statusChannel = supabase.channel('connection_status');
    
    statusChannel.subscribe((status) => {
      console.log('📡 Real-time connection status:', status);
      
      switch (status) {
        case 'SUBSCRIBED':
          setConnectionStatus('connected');
          console.log('✅ Real-time connection established');
          break;
        case 'CHANNEL_ERROR':
        case 'TIMED_OUT':
          setConnectionStatus('disconnected');
          console.warn('⚠️ Real-time connection issue');
          break;
        case 'CLOSED':
          setConnectionStatus('disconnected');
          console.log('📴 Real-time connection closed');
          break;
      }
    });

    return () => {
      supabase.removeChannel(statusChannel);
      // Clean up all subscriptions
      subscriptions.forEach((sub) => {
        supabase.removeChannel(sub.channel);
      });
    };
  }, []);

  const subscribe = useCallback((
    table: string,
    event: '*' | 'INSERT' | 'UPDATE' | 'DELETE',
    callback: (payload: any) => void,
    filter?: string
  ) => {
    const subscriptionId = `${table}_${event}_${filter || 'all'}_${Date.now()}`;
    
    console.log(`📡 Setting up real-time subscription for ${table}:${event}`);
    
    const channel = supabase
      .channel(subscriptionId)
      .on(
        'postgres_changes',
        {
          event: event,
          schema: 'public',
          table: table,
          filter: filter
        },
        (payload) => {
          console.log(`📨 Real-time update received for ${table}:`, payload);
          callback(payload);
        }
      )
      .subscribe((status) => {
        console.log(`📡 Subscription ${subscriptionId} status:`, status);
        
        if (status === 'SUBSCRIBED') {
          console.log(`✅ Successfully subscribed to ${table}:${event}`);
        } else if (status === 'CHANNEL_ERROR') {
          console.warn(`⚠️ Subscription error for ${table}:${event}`);
        }
      });

    const subscription: RealtimeSubscription = {
      id: subscriptionId,
      table,
      event,
      callback,
      channel
    };

    setSubscriptions(prev => new Map(prev.set(subscriptionId, subscription)));
    
    return subscriptionId;
  }, []);

  const unsubscribe = useCallback((subscriptionId: string) => {
    const subscription = subscriptions.get(subscriptionId);
    
    if (subscription) {
      console.log(`📡 Unsubscribing from ${subscription.table}:${subscription.event}`);
      supabase.removeChannel(subscription.channel);
      setSubscriptions(prev => {
        const newMap = new Map(prev);
        newMap.delete(subscriptionId);
        return newMap;
      });
    }
  }, [subscriptions]);

  const unsubscribeAll = useCallback(() => {
    console.log('📡 Unsubscribing from all real-time channels');
    
    subscriptions.forEach((subscription) => {
      supabase.removeChannel(subscription.channel);
    });
    
    setSubscriptions(new Map());
  }, [subscriptions]);

  // Specific subscription helpers
  const subscribeToEmployeeUpdates = useCallback((callback: (payload: any) => void) => {
    return subscribe('employees', '*', (payload) => {
      if (payload.eventType === 'INSERT') {
        toast.info('👤 New employee added to system');
      } else if (payload.eventType === 'UPDATE') {
        toast.info('👤 Employee information updated');
      }
      callback(payload);
    });
  }, [subscribe]);

  const subscribeToLeaveRequests = useCallback((callback: (payload: any) => void) => {
    return subscribe('leave_requests', '*', (payload) => {
      if (payload.eventType === 'INSERT') {
        toast.info('📅 New leave request submitted');
      } else if (payload.eventType === 'UPDATE') {
        const status = payload.new.status;
        if (status === 'approved') {
          toast.success('✅ Leave request approved');
        } else if (status === 'rejected') {
          toast.error('❌ Leave request rejected');
        }
      }
      callback(payload);
    });
  }, [subscribe]);

  const subscribeToNotifications = useCallback((userId: string, callback: (payload: any) => void) => {
    return subscribe('notifications', 'INSERT', (payload) => {
      if (payload.new.user_id === userId) {
        const notification = payload.new;
        
        // Show toast based on notification type
        switch (notification.type) {
          case 'success':
            toast.success(notification.title);
            break;
          case 'warning':
            toast.warning(notification.title);
            break;
          case 'error':
            toast.error(notification.title);
            break;
          default:
            toast.info(notification.title);
        }
        
        callback(payload);
      }
    }, `user_id=eq.${userId}`);
  }, [subscribe]);

  const subscribeToSystemUpdates = useCallback((callback: (payload: any) => void) => {
    // Subscribe to multiple tables for system-wide updates
    const employeesSub = subscribe('employees', '*', callback);
    const leavesSub = subscribe('leave_requests', '*', callback);
    const goalsSub = subscribe('goals', '*', callback);
    
    return () => {
      unsubscribe(employeesSub);
      unsubscribe(leavesSub);
      unsubscribe(goalsSub);
    };
  }, [subscribe, unsubscribe]);

  return {
    connectionStatus,
    subscriptions: Array.from(subscriptions.values()),
    subscribe,
    unsubscribe,
    unsubscribeAll,
    subscribeToEmployeeUpdates,
    subscribeToLeaveRequests,
    subscribeToNotifications,
    subscribeToSystemUpdates
  };
}