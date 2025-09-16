'use client';

import { useState, useCallback } from 'react';
import { SuperAdminLayout } from '@/components/layout/super-admin-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Users, Building2, Shield, Bot, TrendingUp, 
  AlertTriangle, CheckCircle, Zap, Globe,
  Server, Database, Activity, DollarSign,
  Clock, Star, Award, Settings
} from 'lucide-react';
import { toast } from 'sonner';
import { useFunctionalButtons } from '@/hooks/use-functional-buttons';

export default function SuperAdminDashboard() {
  const [systemHealth, setSystemHealth] = useState({
    status: 'healthy',
    uptime: '99.9%',
    responseTime: '120ms',
    activeUsers: 1247,
    totalOrganizations: 15,
    aiUsage: 89
  });
  const { 
    handleGenerateReport, 
    handleRunSystemMaintenance,
    handleBackupDatabase,
    handleRunSecurityScan,
    loading 
  } = useFunctionalButtons();

  const handleSystemAction = useCallback(async (action: string) => {
    const actions = {
      'system-health': async () => {
        await handleRunSystemMaintenance('System Health Check');
      },
      'ai-insights': async () => {
        await handleGenerateReport('AI Usage Insights', {
          includePerformance: true,
          includeUsage: true,
          period: 'monthly'
        });
      },
      'user-analytics': () => toast.info('Opening detailed user analytics dashboard'),
      'security-scan': async () => {
        await handleRunSecurityScan();
      },
      'backup-status': async () => {
        await handleBackupDatabase();
      },
      'performance-optimization': async () => {
        await handleRunSystemMaintenance('Performance Optimization');
      }
    };
    
    const actionFn = actions[action as keyof typeof actions];
    if (actionFn) await actionFn();
  }, [handleGenerateReport, handleRunSystemMaintenance, handleBackupDatabase, handleRunSecurityScan]);

  const handleQuickAction = useCallback((action: string) => {
    const actions = {
      'view-users': () => toast.info('Opening user management dashboard'),
      'view-organizations': () => toast.info('Opening organization management'),
      'view-billing': () => toast.info('Opening billing and subscription management'),
      'view-analytics': () => toast.info('Opening advanced analytics dashboard'),
      'system-maintenance': () => toast.info('System maintenance panel opened'),
      'ai-configuration': () => toast.info('AI configuration panel opened')
    };
    
    const actionFn = actions[action as keyof typeof actions];
    if (actionFn) actionFn();
  }, []);

  const systemMetrics = [
    {
      title: 'Total Users',
      value: '1,247',
      change: '+12%',
      trend: 'up',
      icon: Users,
      color: 'bg-blue-600'
    },
    {
      title: 'Organizations',
      value: '15',
      change: '+2',
      trend: 'up',
      icon: Building2,
      color: 'bg-green-600'
    },
    {
      title: 'AI Requests',
      value: '45.2K',
      change: '+28%',
      trend: 'up',
      icon: Bot,
      color: 'bg-purple-600'
    },
    {
      title: 'System Uptime',
      value: '99.9%',
      change: 'Stable',
      trend: 'stable',
      icon: Server,
      color: 'bg-teal-600'
    }
  ];

  const recentActivity = [
    {
      action: 'New organization onboarded',
      details: 'TechCorp Inc. - 150 employees',
      time: '2 hours ago',
      type: 'success',
      icon: Building2
    },
    {
      action: 'AI model updated',
      details: 'Resume screening accuracy improved to 94%',
      time: '4 hours ago',
      type: 'info',
      icon: Bot
    },
    {
      action: 'Security alert resolved',
      details: 'Suspicious login attempt blocked',
      time: '6 hours ago',
      type: 'warning',
      icon: Shield
    },
    {
      action: 'System maintenance completed',
      details: 'Database optimization and backup',
      time: '1 day ago',
      type: 'success',
      icon: Database
    }
  ];

  const criticalAlerts = [
    {
      title: 'License Renewal Due',
      message: 'Enterprise license for TechCorp expires in 7 days',
      severity: 'high',
      action: 'Renew License'
    },
    {
      title: 'Storage Usage High',
      message: 'Database storage at 85% capacity',
      severity: 'medium',
      action: 'Optimize Storage'
    },
    {
      title: 'AI Usage Spike',
      message: '300% increase in AI requests this week',
      severity: 'low',
      action: 'Monitor Usage'
    }
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'success': return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'warning': return <AlertTriangle className="w-4 h-4 text-orange-600" />;
      case 'info': return <Activity className="w-4 h-4 text-blue-600" />;
      default: return <Activity className="w-4 h-4 text-slate-600" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'low': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  return (
    <SuperAdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
              🧭 Super Admin Portal
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Complete system overview and administrative controls
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button 
              className="bg-gradient-to-r from-blue-600 to-teal-600"
              onClick={() => handleSystemAction('ai-insights')}
            >
              <Bot className="w-4 h-4 mr-2" />
              AI Insights
            </Button>
            <Button variant="outline" onClick={() => handleSystemAction('system-health')}>
              <Activity className="w-4 h-4 mr-2" />
              System Health
            </Button>
          </div>
        </div>

        {/* System Status Banner */}
        <Card className="border-2 border-green-200 dark:border-green-800 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/50 dark:to-emerald-950/50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-full">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">All Systems Operational</h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    Uptime: {systemHealth.uptime} • Response Time: {systemHealth.responseTime} • {systemHealth.activeUsers} Active Users
                  </p>
                </div>
              </div>
              <Button variant="outline" onClick={() => handleSystemAction('performance-optimization')}>
                <Settings className="w-4 h-4 mr-2" />
                Optimize Performance
              </Button>
              <Button 
                variant="outline" 
                onClick={() => handleSystemAction('backup-status')}
                disabled={loading['backup-database']}
              >
                <Database className="w-4 h-4 mr-2" />
                {loading['backup-database'] ? 'Backing up...' : 'Backup Database'}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {systemMetrics.map((metric, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-600 dark:text-slate-400">{metric.title}</p>
                    <p className="text-2xl font-bold text-slate-900 dark:text-white">{metric.value}</p>
                    <div className="flex items-center mt-2">
                      {metric.trend === 'up' ? (
                        <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                      ) : (
                        <Activity className="w-4 h-4 text-blue-500 mr-1" />
                      )}
                      <span className={`text-sm ${metric.trend === 'up' ? 'text-green-600' : 'text-blue-600'}`}>
                        {metric.change}
                      </span>
                    </div>
                  </div>
                  <div className={`p-3 ${metric.color.replace('600', '100')} dark:${metric.color.replace('600', '900/20')} rounded-full`}>
                    <metric.icon className={`w-6 h-6 ${metric.color.replace('bg-', 'text-')}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Critical Alerts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-xl">
                  <AlertTriangle className="w-6 h-6 mr-2 text-orange-600" />
                  Critical Alerts
                </CardTitle>
                <CardDescription>Issues requiring immediate attention</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {criticalAlerts.map((alert, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-slate-200 dark:border-slate-700 rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h4 className="font-semibold text-slate-900 dark:text-white">{alert.title}</h4>
                        <Badge className={getSeverityColor(alert.severity)}>
                          {alert.severity} priority
                        </Badge>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-400">{alert.message}</p>
                    </div>
                    <Button size="sm" variant="outline">
                      {alert.action}
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* System Performance */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-xl">
                  <Activity className="w-6 h-6 mr-2 text-blue-600" />
                  System Performance
                </CardTitle>
                <CardDescription>Real-time system metrics and performance indicators</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600 dark:text-slate-400">CPU Usage</span>
                      <span className="font-medium text-slate-900 dark:text-white">23%</span>
                    </div>
                    <Progress value={23} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600 dark:text-slate-400">Memory Usage</span>
                      <span className="font-medium text-slate-900 dark:text-white">67%</span>
                    </div>
                    <Progress value={67} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600 dark:text-slate-400">Storage Usage</span>
                      <span className="font-medium text-slate-900 dark:text-white">45%</span>
                    </div>
                    <Progress value={45} className="h-2" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <Globe className="w-5 h-5 text-blue-600" />
                      <h4 className="font-semibold text-slate-900 dark:text-white">Global Reach</h4>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Active in 12 countries with 99.9% uptime across all regions
                    </p>
                  </div>
                  <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <Zap className="w-5 h-5 text-purple-600" />
                      <h4 className="font-semibold text-slate-900 dark:text-white">AI Performance</h4>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Processing 45K+ AI requests daily with 94% accuracy rate
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-xl">
                  <Clock className="w-6 h-6 mr-2 text-slate-600" />
                  Recent System Activity
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start space-x-4 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                    <div className="p-2 bg-white dark:bg-slate-700 rounded-full">
                      <activity.icon className="w-4 h-4 text-slate-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <p className="font-medium text-slate-900 dark:text-white">{activity.action}</p>
                        <span className="text-xs text-slate-500 dark:text-slate-400">{activity.time}</span>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-400">{activity.details}</p>
                    </div>
                    {getActivityIcon(activity.type)}
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  variant="outline" 
                  className="w-full justify-start" 
                  size="sm"
                  onClick={() => handleSystemAction('user-analytics')}
                >
                  <Users className="w-4 h-4 mr-2" />
                  User Analytics
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start" 
                  size="sm"
                  onClick={() => handleSystemAction('security-scan')}
                  disabled={loading['security-scan']}
                >
                  <Shield className="w-4 h-4 mr-2" />
                  {loading['security-scan'] ? 'Scanning...' : 'Security Scan'}
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start" 
                  size="sm"
                  onClick={() => handleSystemAction('backup-status')}
                  disabled={loading['backup-database']}
                >
                  <Database className="w-4 h-4 mr-2" />
                  {loading['backup-database'] ? 'Backing up...' : 'Backup Status'}
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start" 
                  size="sm"
                  onClick={() => handleSystemAction('ai-insights')}
                  disabled={loading['generate-report']}
                >
                  <Bot className="w-4 h-4 mr-2" />
                  {loading['generate-report'] ? 'Generating...' : 'AI Usage Report'}
                </Button>
              </CardContent>
            </Card>

            {/* System Health */}
            <Card className="border-2 border-green-200 dark:border-green-800">
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <CheckCircle className="w-5 h-5 mr-2 text-green-600" />
                  System Health
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-slate-600 dark:text-slate-400">API Response</span>
                    <span className="font-semibold text-green-600">Excellent</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-slate-600 dark:text-slate-400">Database</span>
                    <span className="font-semibold text-green-600">Healthy</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-slate-600 dark:text-slate-400">AI Services</span>
                    <span className="font-semibold text-green-600">Operational</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-slate-600 dark:text-slate-400">Real-time</span>
                    <span className="font-semibold text-green-600">Connected</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Top Organizations */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Top Organizations</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { name: 'TechCorp Inc.', users: 450, plan: 'Enterprise' },
                  { name: 'StartupXYZ', users: 89, plan: 'Professional' },
                  { name: 'MegaCorp Ltd.', users: 1200, plan: 'Enterprise+' },
                  { name: 'InnovateCo', users: 156, plan: 'Professional' }
                ].map((org, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">{org.name}</p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">{org.users} users</p>
                    </div>
                    <Badge variant="outline">{org.plan}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </SuperAdminLayout>
  );
}