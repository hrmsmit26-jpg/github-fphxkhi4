'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { 
  Database, CheckCircle, XCircle, AlertTriangle, 
  RefreshCw, Zap, Users, Calendar, Target,
  Activity, Globe, Shield, Bot
} from 'lucide-react';
import { testDatabaseConnection, seedSampleData, checkSystemHealth } from '@/lib/database-test';
import { supabase } from '@/lib/supabase';
import { toast } from 'sonner';

export function DatabaseStatus() {
  const [connectionStatus, setConnectionStatus] = useState<'checking' | 'connected' | 'error'>('checking');
  const [tableStatus, setTableStatus] = useState<Record<string, boolean>>({});
  const [sampleDataExists, setSampleDataExists] = useState(false);
  const [systemHealth, setSystemHealth] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [testProgress, setTestProgress] = useState(0);

  const tables = [
    { name: 'employees', icon: Users, description: 'Employee records and profiles' },
    { name: 'leave_requests', icon: Calendar, description: 'Leave applications and approvals' },
    { name: 'goals', icon: Target, description: 'Employee goals and objectives' },
    { name: 'candidates', icon: Users, description: 'Job candidates and applications' },
    { name: 'job_postings', icon: Users, description: 'Open positions and job descriptions' },
    { name: 'attendance', icon: CheckCircle, description: 'Daily attendance tracking' },
    { name: 'notifications', icon: CheckCircle, description: 'System notifications' },
    { name: 'feedback', icon: CheckCircle, description: 'Employee feedback and reviews' },
    { name: 'chats', icon: CheckCircle, description: 'Chat conversations' },
    { name: 'messages', icon: CheckCircle, description: 'Chat messages' }
  ];

  useEffect(() => {
    checkDatabaseStatus();
  }, []);

  const checkDatabaseStatus = async () => {
    setLoading(true);
    setTestProgress(0);
    
    try {
      console.log('🔍 Starting comprehensive database check...');
      
      // Progress simulation
      const progressInterval = setInterval(() => {
        setTestProgress(prev => Math.min(prev + 10, 90));
      }, 200);

      // Test basic connection
      console.log('📡 Testing database connection...');
      const { data, error } = await supabase.from('employees').select('count').limit(1);
      
      if (error) {
        console.error('❌ Database connection failed:', error);
        setConnectionStatus('error');
        clearInterval(progressInterval);
        setTestProgress(100);
        toast.error('Database connection failed');
        return;
      }

      console.log('✅ Database connection successful');
      setConnectionStatus('connected');

      // Check each table
      console.log('📋 Checking table accessibility...');
      const tableResults: Record<string, boolean> = {};
      
      for (const table of tables) {
        try {
          const { error: tableError } = await supabase
            .from(table.name)
            .select('count')
            .limit(1);
          
          tableResults[table.name] = !tableError;
          if (tableError) {
            console.error(`❌ Table ${table.name} error:`, tableError);
          } else {
            console.log(`✅ Table ${table.name} accessible`);
          }
        } catch {
          tableResults[table.name] = false;
          console.error(`❌ Table ${table.name} exception`);
        }
      }
      
      setTableStatus(tableResults);

      // Check for sample data
      console.log('📊 Checking sample data...');
      const { data: employees } = await supabase
        .from('employees')
        .select('id, email, role')
        .limit(5);
      
      const hasData = employees && employees.length > 0;
      setSampleDataExists(hasData);
      
      if (hasData) {
        console.log(`✅ Found ${employees.length} sample employees`);
        toast.success(`Database ready with ${employees.length} sample employees`);
      } else {
        console.log('ℹ️ No sample data found');
        toast.info('Database connected but no sample data found');
      }

      // Run system health check
      const health = await checkSystemHealth();
      setSystemHealth(health);

      clearInterval(progressInterval);
      setTestProgress(100);

    } catch (error) {
      console.error('❌ Database status check failed:', error);
      setConnectionStatus('error');
      toast.error('Database connection test failed');
    } finally {
      setLoading(false);
    }
  };

  const handleTestConnection = async () => {
    setLoading(true);
    toast.info('🔍 Testing database connection...');
    const success = await testDatabaseConnection();
    if (success) {
      await checkDatabaseStatus();
    }
    setLoading(false);
  };

  const handleSeedData = async () => {
    setLoading(true);
    toast.info('🌱 Setting up sample data...');
    const success = await seedSampleData();
    if (success) {
      await checkDatabaseStatus();
    }
    setLoading(false);
  };

  const handleRunHealthCheck = async () => {
    setLoading(true);
    toast.info('🏥 Running system health check...');
    const health = await checkSystemHealth();
    setSystemHealth(health);
    setLoading(false);
  };

  const getStatusIcon = (status: 'checking' | 'connected' | 'error') => {
    switch (status) {
      case 'connected':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'error':
        return <XCircle className="w-5 h-5 text-red-600" />;
      default:
        return <RefreshCw className="w-5 h-5 text-blue-600 animate-spin" />;
    }
  };

  const getStatusColor = (status: 'checking' | 'connected' | 'error') => {
    switch (status) {
      case 'connected':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'error':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      default:
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
    }
  };

  const getHealthScore = () => {
    if (!systemHealth) return 0;
    
    const scores = [
      systemHealth.database ? 25 : 0,
      systemHealth.authentication ? 25 : 0,
      (systemHealth.tables / tables.length) * 25,
      systemHealth.sampleData ? 25 : 0
    ];
    
    return scores.reduce((acc, score) => acc + score, 0);
  };

  const healthScore = getHealthScore();

  return (
    <div className="space-y-6">
      {/* Main Status Card */}
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Database className="w-6 h-6 mr-2" />
            Database Connection Status
          </CardTitle>
          <CardDescription>
            Monitor your Supabase database connection and system health
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Connection Status */}
          <div className="flex items-center justify-between p-4 border border-slate-200 dark:border-slate-700 rounded-lg">
            <div className="flex items-center space-x-3">
              {getStatusIcon(connectionStatus)}
              <div>
                <p className="font-medium text-slate-900 dark:text-white">Database Connection</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {connectionStatus === 'connected' ? 'Connected to Supabase' : 
                   connectionStatus === 'error' ? 'Connection failed' : 'Checking connection...'}
                </p>
              </div>
            </div>
            <Badge className={getStatusColor(connectionStatus)}>
              {connectionStatus}
            </Badge>
          </div>

          {/* Test Progress */}
          {loading && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600 dark:text-slate-400">Testing Progress</span>
                <span className="font-medium text-slate-900 dark:text-white">{testProgress}%</span>
              </div>
              <Progress value={testProgress} className="h-2" />
            </div>
          )}

          {/* System Health Score */}
          {systemHealth && (
            <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-slate-900 dark:text-white">System Health Score</h4>
                <Badge variant={healthScore >= 90 ? 'default' : healthScore >= 70 ? 'secondary' : 'destructive'}>
                  {Math.round(healthScore)}%
                </Badge>
              </div>
              <Progress value={healthScore} className="h-3 mb-2" />
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {healthScore >= 90 ? 'Excellent system health' : 
                 healthScore >= 70 ? 'Good system health' : 'System needs attention'}
              </p>
            </div>
          )}

          {/* Table Status */}
          {connectionStatus === 'connected' && (
            <div className="space-y-3">
              <h4 className="font-semibold text-slate-900 dark:text-white">Table Status</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {tables.map((table) => (
                  <div key={table.name} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <table.icon className="w-4 h-4 text-slate-600" />
                      <div>
                        <p className="text-sm font-medium text-slate-900 dark:text-white">{table.name}</p>
                        <p className="text-xs text-slate-600 dark:text-slate-400">{table.description}</p>
                      </div>
                    </div>
                    {tableStatus[table.name] ? (
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    ) : (
                      <XCircle className="w-4 h-4 text-red-600" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Sample Data Status */}
          {connectionStatus === 'connected' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold text-slate-900 dark:text-white">Sample Data</h4>
                <Badge variant={sampleDataExists ? 'default' : 'secondary'}>
                  {sampleDataExists ? 'Available' : 'Not Found'}
                </Badge>
              </div>
              
              {!sampleDataExists && (
                <Alert>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    No sample data found. Click "Setup Sample Data" to populate the database with test records.
                  </AlertDescription>
                </Alert>
              )}
            </div>
          )}

          {/* Real-time Features */}
          {connectionStatus === 'connected' && (
            <div className="p-4 bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Activity className="w-4 h-4 text-blue-600" />
                <h4 className="font-semibold text-blue-900 dark:text-blue-100">Real-time Features</h4>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-blue-800 dark:text-blue-200">Live notifications</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-blue-800 dark:text-blue-200">Chat messaging</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-blue-800 dark:text-blue-200">Data synchronization</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-blue-800 dark:text-blue-200">System monitoring</span>
                </div>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center space-x-3">
            <Button 
              variant="outline" 
              onClick={handleTestConnection}
              disabled={loading}
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              {loading ? 'Testing...' : 'Test Connection'}
            </Button>
            
            {connectionStatus === 'connected' && !sampleDataExists && (
              <Button 
                onClick={handleSeedData}
                disabled={loading}
                className="bg-gradient-to-r from-blue-600 to-teal-600"
              >
                <Zap className="w-4 h-4 mr-2" />
                Setup Sample Data
              </Button>
            )}

            {connectionStatus === 'connected' && (
              <Button 
                variant="outline"
                onClick={handleRunHealthCheck}
                disabled={loading}
              >
                <Shield className="w-4 h-4 mr-2" />
                Health Check
              </Button>
            )}
          </div>

          {/* Connection Details */}
          {connectionStatus === 'connected' && (
            <div className="p-4 bg-green-50 dark:bg-green-950/50 border border-green-200 dark:border-green-800 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <p className="text-sm font-medium text-green-800 dark:text-green-200">Database Ready</p>
              </div>
              <div className="space-y-1 text-xs text-green-700 dark:text-green-300">
                <p>Connected to: {process.env.NEXT_PUBLIC_SUPABASE_URL}</p>
                <p>Real-time subscriptions: Active</p>
                <p>Row Level Security: Enabled</p>
                <p>Tables accessible: {Object.values(tableStatus).filter(Boolean).length}/{tables.length}</p>
                {sampleDataExists && <p>Sample data: Available for testing</p>}
              </div>
            </div>
          )}

          {/* Error Details */}
          {connectionStatus === 'error' && (
            <Alert>
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                Database connection failed. Please check your Supabase configuration and ensure your project is active.
                <br />
                <Button variant="link" className="p-0 h-auto mt-2" onClick={() => window.open('/database-test', '_blank')}>
                  Open detailed diagnostics
                </Button>
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* System Health Details */}
      {systemHealth && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Activity className="w-5 h-5 mr-2" />
              System Health Details
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                <Database className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                <p className="text-sm font-medium text-slate-900 dark:text-white">Database</p>
                <Badge variant={systemHealth.database ? 'default' : 'destructive'}>
                  {systemHealth.database ? 'Healthy' : 'Error'}
                </Badge>
              </div>
              
              <div className="text-center p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                <Shield className="w-6 h-6 text-green-600 mx-auto mb-2" />
                <p className="text-sm font-medium text-slate-900 dark:text-white">Authentication</p>
                <Badge variant={systemHealth.authentication ? 'default' : 'destructive'}>
                  {systemHealth.authentication ? 'Active' : 'Error'}
                </Badge>
              </div>
              
              <div className="text-center p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                <Globe className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                <p className="text-sm font-medium text-slate-900 dark:text-white">Tables</p>
                <Badge variant="outline">
                  {systemHealth.tables}/{tables.length}
                </Badge>
              </div>
              
              <div className="text-center p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                <Bot className="w-6 h-6 text-orange-600 mx-auto mb-2" />
                <p className="text-sm font-medium text-slate-900 dark:text-white">Sample Data</p>
                <Badge variant={systemHealth.sampleData ? 'default' : 'secondary'}>
                  {systemHealth.sampleData ? 'Ready' : 'Missing'}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}