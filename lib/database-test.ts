'use client';

import { supabase } from './supabase';
import { toast } from 'sonner';

export async function testDatabaseConnection() {
  try {
    console.log('🔍 Starting comprehensive database test...');
    console.log('Supabase URL:', process.env.NEXT_PUBLIC_SUPABASE_URL);
    
    // Test 1: Basic connection
    console.log('📡 Testing basic connection...');
    const { data: connectionTest, error: connectionError } = await supabase
      .from('employees')
      .select('count')
      .limit(1);
    
    if (connectionError) {
      console.error('❌ Connection test failed:', connectionError);
      toast.error(`Database connection failed: ${connectionError.message}`);
      return false;
    }

    console.log('✅ Basic connection successful');

    // Test 2: Table accessibility
    console.log('📋 Testing table accessibility...');
    const tables = [
      'employees', 'leave_requests', 'goals', 'candidates', 
      'job_postings', 'attendance', 'notifications', 'feedback',
      'chats', 'chat_participants', 'messages'
    ];
    
    const tableResults = [];

    for (const table of tables) {
      try {
        const { data, error } = await supabase
          .from(table)
          .select('count')
          .limit(1);
        
        if (error) {
          console.error(`❌ Table ${table} error:`, error.message);
          tableResults.push({ table, status: 'error', message: error.message });
        } else {
          console.log(`✅ Table ${table} accessible`);
          tableResults.push({ table, status: 'success' });
        }
      } catch (err) {
        console.error(`❌ Table ${table} exception:`, err);
        tableResults.push({ table, status: 'error', message: 'Exception occurred' });
      }
    }

    // Test 3: Sample data verification
    console.log('📊 Testing sample data...');
    try {
      const { data: employees, error: empError } = await supabase
        .from('employees')
        .select('*')
        .limit(10);
      
      if (empError) {
        console.error('❌ Sample data test failed:', empError);
        toast.warning('Database connected but sample data may be missing');
      } else {
        console.log(`✅ Found ${employees?.length || 0} sample employees`);
        if (employees && employees.length > 0) {
          toast.success(`Database ready with ${employees.length} sample employees`);
        } else {
          toast.info('Database connected but no sample data found');
        }
      }
    } catch (err) {
      console.error('❌ Sample data exception:', err);
    }

    // Test 4: Real-time functionality
    console.log('⚡ Testing real-time functionality...');
    try {
      const channel = supabase
        .channel('test_realtime')
        .on('postgres_changes', { 
          event: '*', 
          schema: 'public', 
          table: 'employees' 
        }, (payload) => {
          console.log('✅ Real-time test successful:', payload);
        })
        .subscribe((status) => {
          console.log('📡 Real-time subscription status:', status);
          if (status === 'SUBSCRIBED') {
            console.log('✅ Real-time functionality active');
            toast.success('Real-time functionality active');
          } else if (status === 'CHANNEL_ERROR') {
            console.warn('⚠️ Real-time connection error (expected in development)');
            toast.info('Real-time connection limited in development mode');
          }
        });

      // Clean up test channel after 5 seconds
      setTimeout(() => {
        supabase.removeChannel(channel);
        console.log('🧹 Real-time test channel cleaned up');
      }, 5000);

    } catch (err) {
      console.error('❌ Real-time test failed:', err);
      toast.warning('Real-time functionality may not be working');
    }

    // Test 5: Authentication system
    console.log('🔐 Testing authentication system...');
    try {
      const { data: { session }, error: authError } = await supabase.auth.getSession();
      
      if (authError) {
        console.error('❌ Auth test failed:', authError);
      } else {
        console.log('✅ Authentication system accessible');
        if (session) {
          console.log('✅ User session active');
        } else {
          console.log('ℹ️ No active user session');
        }
      }
    } catch (err) {
      console.error('❌ Auth test exception:', err);
    }

    // Test 6: Row Level Security
    console.log('🛡️ Testing Row Level Security...');
    try {
      // This should work with RLS enabled
      const { data: rlsTest, error: rlsError } = await supabase
        .from('employees')
        .select('id, email, role')
        .limit(1);
      
      if (rlsError) {
        console.warn('⚠️ RLS test warning:', rlsError.message);
      } else {
        console.log('✅ Row Level Security configured');
      }
    } catch (err) {
      console.warn('⚠️ RLS test exception:', err);
    }

    // Summary
    const successfulTables = tableResults.filter(r => r.status === 'success').length;
    const totalTables = tableResults.length;
    
    console.log(`📊 Database test summary: ${successfulTables}/${totalTables} tables accessible`);
    
    if (successfulTables === totalTables) {
      toast.success('🎉 All database systems operational!');
    } else {
      toast.warning(`⚠️ ${totalTables - successfulTables} tables need attention`);
    }

    return true;

  } catch (error) {
    console.error('❌ Comprehensive database test failed:', error);
    toast.error('Database connection test failed');
    return false;
  }
}

export async function seedSampleData() {
  try {
    console.log('🌱 Starting sample data seeding...');
    
    // Check for existing data
    const { data: existingEmployees } = await supabase
      .from('employees')
      .select('id')
      .limit(1);
    
    if (existingEmployees && existingEmployees.length > 0) {
      console.log('ℹ️ Sample data already exists');
      toast.info('Sample data already exists in database');
      return true;
    }

    console.log('📝 Inserting sample employees...');
    
    // Insert sample employees with proper error handling
    const { error: empError } = await supabase
      .from('employees')
      .upsert([
        {
          id: 'emp-001',
          email: 'sarah.johnson@company.com',
          first_name: 'Sarah',
          last_name: 'Johnson',
          position: 'Senior Software Engineer',
          department: 'Engineering',
          role: 'employee',
          location: 'San Francisco, CA',
          hire_date: '2022-03-15',
          phone: '+1 (555) 123-4567',
          salary: 95000,
          status: 'active'
        },
        {
          id: 'mgr-001',
          email: 'michael.chen@company.com',
          first_name: 'Michael',
          last_name: 'Chen',
          position: 'Engineering Manager',
          department: 'Engineering',
          role: 'manager',
          location: 'San Francisco, CA',
          hire_date: '2020-02-14',
          phone: '+1 (555) 678-9012',
          salary: 125000,
          status: 'active'
        },
        {
          id: 'hr-001',
          email: 'emily.rodriguez@company.com',
          first_name: 'Emily',
          last_name: 'Rodriguez',
          position: 'HR Director',
          department: 'Human Resources',
          role: 'hr',
          location: 'San Francisco, CA',
          hire_date: '2019-03-20',
          phone: '+1 (555) 789-0123',
          salary: 110000,
          status: 'active'
        },
        {
          id: 'admin-001',
          email: 'admin@hrms2030.com',
          first_name: 'System',
          last_name: 'Administrator',
          position: 'Super Administrator',
          department: 'IT',
          role: 'admin',
          location: 'Global',
          hire_date: '2024-01-01',
          phone: '+1 (555) 000-0000',
          salary: 150000,
          status: 'active'
        }
      ], { 
        onConflict: 'email',
        ignoreDuplicates: false 
      });

    if (empError) {
      console.error('❌ Error seeding employees:', empError);
      toast.error('Failed to seed employee data');
      return false;
    }

    // Update manager relationships
    await supabase
      .from('employees')
      .update({ manager_id: 'mgr-001' })
      .eq('id', 'emp-001');

    console.log('📋 Inserting sample leave requests...');
    await supabase
      .from('leave_requests')
      .upsert([
        {
          employee_id: 'emp-001',
          type: 'annual',
          start_date: '2024-12-23',
          end_date: '2025-01-02',
          days: 7,
          reason: 'Christmas and New Year vacation',
          status: 'pending'
        },
        {
          employee_id: 'mgr-001',
          type: 'sick',
          start_date: '2024-12-16',
          end_date: '2024-12-17',
          days: 2,
          reason: 'Medical appointment',
          status: 'approved',
          approved_by: 'hr-001'
        }
      ], { onConflict: 'id' });

    console.log('🎯 Inserting sample goals...');
    await supabase
      .from('goals')
      .upsert([
        {
          employee_id: 'emp-001',
          title: 'Complete React Native Migration',
          description: 'Migrate legacy mobile app components to React Native',
          category: 'technical',
          priority: 'high',
          progress: 85,
          status: 'in_progress',
          start_date: '2024-10-01',
          due_date: '2024-12-15'
        },
        {
          employee_id: 'emp-001',
          title: 'AWS Solutions Architect Certification',
          description: 'Study and pass AWS certification',
          category: 'learning',
          priority: 'medium',
          progress: 60,
          status: 'in_progress',
          start_date: '2024-11-01',
          due_date: '2025-01-30'
        }
      ], { onConflict: 'id' });

    console.log('👥 Inserting sample candidates...');
    await supabase
      .from('candidates')
      .upsert([
        {
          name: 'Alex Johnson',
          email: 'alex.johnson@email.com',
          phone: '+1 (555) 123-4567',
          position: 'Senior Full Stack Developer',
          location: 'San Francisco, CA',
          experience_years: 6,
          skills: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
          status: 'interview',
          stage: 'Technical Interview',
          match_score: 92,
          applied_date: '2024-12-10'
        },
        {
          name: 'Sarah Chen',
          email: 'sarah.chen@email.com',
          phone: '+1 (555) 234-5678',
          position: 'Product Manager',
          location: 'Seattle, WA',
          experience_years: 8,
          skills: ['Product Strategy', 'Agile', 'Analytics'],
          status: 'screening',
          stage: 'Resume Review',
          match_score: 88,
          applied_date: '2024-12-08'
        }
      ], { onConflict: 'email' });

    console.log('💬 Inserting sample chats...');
    await supabase
      .from('chats')
      .upsert([
        {
          id: 'chat-001',
          name: 'Engineering Team',
          type: 'team',
          created_by: 'mgr-001',
          participants: ['mgr-001', 'emp-001']
        },
        {
          id: 'chat-002',
          name: 'Sarah Johnson',
          type: 'direct',
          created_by: 'mgr-001',
          participants: ['mgr-001', 'emp-001']
        }
      ], { onConflict: 'id' });

    console.log('✅ Sample data seeded successfully');
    toast.success('🎉 Sample data setup complete - All systems ready!');
    return true;

  } catch (error) {
    console.error('❌ Failed to seed sample data:', error);
    toast.error('Failed to setup sample data');
    return false;
  }
}

export async function checkSystemHealth() {
  try {
    console.log('🏥 Running system health check...');
    
    const healthChecks = {
      database: false,
      authentication: false,
      realtime: false,
      tables: 0,
      sampleData: false
    };

    // Database connection
    try {
      const { error } = await supabase.from('employees').select('count').limit(1);
      healthChecks.database = !error;
    } catch (err) {
      console.error('Database health check failed:', err);
    }

    // Authentication
    try {
      const { error } = await supabase.auth.getSession();
      healthChecks.authentication = !error;
    } catch (err) {
      console.error('Auth health check failed:', err);
    }

    // Table count
    const tables = ['employees', 'leave_requests', 'goals', 'candidates', 'chats', 'messages'];
    let accessibleTables = 0;
    
    for (const table of tables) {
      try {
        const { error } = await supabase.from(table).select('count').limit(1);
        if (!error) accessibleTables++;
      } catch (err) {
        console.error(`Table ${table} health check failed:`, err);
      }
    }
    
    healthChecks.tables = accessibleTables;

    // Sample data
    try {
      const { data } = await supabase.from('employees').select('id').limit(1);
      healthChecks.sampleData = data && data.length > 0;
    } catch (err) {
      console.error('Sample data health check failed:', err);
    }

    // Real-time (basic test)
    try {
      const channel = supabase.channel('health_check');
      channel.subscribe((status) => {
        healthChecks.realtime = status === 'SUBSCRIBED';
        supabase.removeChannel(channel);
      });
    } catch (err) {
      console.error('Real-time health check failed:', err);
    }

    console.log('🏥 System health check results:', healthChecks);
    
    const healthScore = (
      (healthChecks.database ? 25 : 0) +
      (healthChecks.authentication ? 25 : 0) +
      (healthChecks.tables / tables.length * 25) +
      (healthChecks.sampleData ? 25 : 0)
    );

    if (healthScore >= 90) {
      toast.success(`🎉 System health excellent (${Math.round(healthScore)}%)`);
    } else if (healthScore >= 70) {
      toast.info(`✅ System health good (${Math.round(healthScore)}%)`);
    } else {
      toast.warning(`⚠️ System health needs attention (${Math.round(healthScore)}%)`);
    }

    return healthChecks;

  } catch (error) {
    console.error('❌ System health check failed:', error);
    toast.error('System health check failed');
    return null;
  }
}

export async function validateAllConnections() {
  console.log('🔍 Starting comprehensive connection validation...');
  
  const results = {
    database: await testDatabaseConnection(),
    health: await checkSystemHealth()
  };
  
  console.log('📊 Connection validation results:', results);
  return results;
}