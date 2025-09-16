'use client';

import { useState } from 'react';
import { SuperAdminLayout } from '@/components/layout/super-admin-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  BarChart3, Activity, Users, Bot, Database,
  TrendingUp, TrendingDown, Clock, Globe,
  Server, Zap, Eye, Download, RefreshCw,
  AlertTriangle, CheckCircle, Star, Award
} from 'lucide-react';
import { toast } from 'sonner';

export default function SuperAdminAnalyticsPage() {
  const [activeTab, setActiveTab] = useState('overview');
  const [timeRange, setTimeRange] = useState('7d');

  const systemMetrics = {
    totalRequests: 2456789,
    activeUsers: 1247,
    aiRequests: 45200,
    uptime: 99.9,
    avgResponseTime: 120,
    errorRate: 0.02
  };

  const usageStats = [
    {
      metric: 'API Requests',
      current: '2.4M',
      change: '+15%',
      trend: 'up',
      color: 'text-blue-600'
    },
    {
      metric: 'AI Interactions',
      current: '45.2K',
      change: '+28%',
      trend: 'up',
      color: 'text-purple-600'
    },
    {
      metric: 'Storage Usage',
      current: '1.2TB',
      change: '+8%',
      trend: 'up',
      color: 'text-green-600'
    },
    {
      metric: 'Error Rate',
      current: '0.02%',
      change: '-12%',
      trend: 'down',
      color: 'text-orange-600'
    }
  ];

  const topOrganizations = [
    { name: 'MegaCorp Ltd.', users: 1200, requests: 28900, aiUsage: 89 },
    { name: 'TechCorp Inc.', users: 450, requests: 12500, aiUsage: 76 },
    { name: 'StartupXYZ', users: 89, requests: 2800, aiUsage: 45 },
    { name: 'InnovateCo', users: 156, requests: 890, aiUsage: 23 }
  ];

  const aiMetrics = [
    {
      feature: 'Resume Screening',
      usage: 12500,
      accuracy: 94,
      satisfaction: 4.6,
      trend: 'up'
    },
    {
      feature: 'Job Description Generator',
      usage: 8900,
      accuracy: 91,
      satisfaction: 4.4,
      trend: 'up'
    },
    {
      feature: 'Performance Insights',
      usage: 6700,
      accuracy: 87,
      satisfaction: 4.2,
      trend: 'stable'
    },
    {
      feature: 'Candidate Matching',
      usage: 5400,
      accuracy: 89,
      satisfaction: 4.5,
      trend: 'up'
    }
  ];

  const systemHealth = [
    { component: 'API Gateway', status: 'healthy', uptime: 99.9, responseTime: 45 },
    { component: 'Database', status: 'healthy', uptime: 99.8, responseTime: 12 },
    { component: 'AI Services', status: 'healthy', uptime: 99.7, responseTime: 180 },
    { component: 'File Storage', status: 'warning', uptime: 98.5, responseTime: 89 },
    { component: 'Real-time', status: 'healthy', uptime: 99.6, responseTime: 25 }
  ];

  const handleExportReport = (reportType: string) => {
    toast.success(`${reportType} report exported successfully`);
  };

  const handleRefreshData = () => {
    toast.info('Refreshing analytics data...');
    setTimeout(() => {
      toast.success('Analytics data updated');
    }, 2000);
  };

  const handleAnalyticsAction = (action: string) => {
    const actions = {
      'export-system-report': () => toast.success('System analytics report exported'),
      'export-user-report': () => toast.success('User analytics report exported'),
      'export-ai-report': () => toast.success('AI usage report exported'),
      'export-security-report': () => toast.success('Security audit report exported'),
      'schedule-report': () => toast.info('Report scheduling panel opened'),
      'configure-alerts': () => toast.info('Analytics alerts configuration opened')
    };
    
    const actionFn = actions[action as keyof typeof actions];
    if (actionFn) actionFn();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'warning': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'critical': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-4 h-4 text-green-500" />;
      case 'down': return <TrendingDown className="w-4 h-4 text-red-500" />;
      default: return <Activity className="w-4 h-4 text-blue-500" />;
    }
  };

  return (
    <SuperAdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
              📊 Analytics & Monitoring
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              System performance, usage logs, AI reports, and activity dashboards
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1d">Last 24h</SelectItem>
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
                <SelectItem value="90d">Last 90 days</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" onClick={handleRefreshData}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
            <Button className="bg-gradient-to-r from-blue-600 to-teal-600">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {usageStats.map((stat, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-600 dark:text-slate-400">{stat.metric}</p>
                    <p className={`text-2xl font-bold ${stat.color}`}>{stat.current}</p>
                    <div className="flex items-center mt-2">
                      {getTrendIcon(stat.trend)}
                      <span className={`text-sm ml-1 ${stat.trend === 'up' ? 'text-green-600' : stat.trend === 'down' ? 'text-red-600' : 'text-blue-600'}`}>
                        {stat.change}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Analytics */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">System Overview</TabsTrigger>
            <TabsTrigger value="usage">Usage Analytics</TabsTrigger>
            <TabsTrigger value="ai-reports">AI Reports</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
          </TabsList>

          {/* System Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Activity className="w-5 h-5 mr-2" />
                    System Health
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {systemHealth.map((component, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className={`w-3 h-3 rounded-full ${
                          component.status === 'healthy' ? 'bg-green-500' : 
                          component.status === 'warning' ? 'bg-yellow-500' : 'bg-red-500'
                        }`}></div>
                        <div>
                          <p className="font-medium text-slate-900 dark:text-white">{component.component}</p>
                          <p className="text-sm text-slate-600 dark:text-slate-400">
                            {component.uptime}% uptime • {component.responseTime}ms avg
                          </p>
                        </div>
                      </div>
                      <Badge className={getStatusColor(component.status)}>
                        {component.status}
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Building2 className="w-5 h-5 mr-2" />
                    Top Organizations
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {topOrganizations.map((org, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white">{org.name}</p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                          {org.users} users • {org.requests.toLocaleString()} requests
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-slate-900 dark:text-white">{org.aiUsage}%</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">AI usage</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Usage Analytics Tab */}
          <TabsContent value="usage" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Usage Analytics Dashboard</CardTitle>
                <CardDescription>Detailed usage patterns and trends across all organizations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <BarChart3 className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Advanced Usage Analytics</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-4">
                    Comprehensive usage analytics dashboard with interactive charts and detailed breakdowns.
                  </p>
                  <Button variant="outline">
                    <Eye className="w-4 h-4 mr-2" />
                    View Detailed Analytics
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* AI Reports Tab */}
          <TabsContent value="ai-reports" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Bot className="w-5 h-5 mr-2" />
                  AI Usage & Performance Reports
                </CardTitle>
                <CardDescription>Comprehensive AI feature usage and performance metrics</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {aiMetrics.map((metric, index) => (
                  <div key={index} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
                          <Bot className="w-5 h-5 text-purple-600" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-slate-900 dark:text-white">{metric.feature}</h4>
                          <p className="text-sm text-slate-600 dark:text-slate-400">
                            {metric.usage.toLocaleString()} requests this month
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {getTrendIcon(metric.trend)}
                        <Badge variant="outline">{metric.accuracy}% accuracy</Badge>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Usage</p>
                        <p className="text-lg font-bold text-blue-600">{metric.usage.toLocaleString()}</p>
                      </div>
                      <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Accuracy</p>
                        <p className="text-lg font-bold text-green-600">{metric.accuracy}%</p>
                      </div>
                      <div className="text-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Satisfaction</p>
                        <p className="text-lg font-bold text-purple-600">{metric.satisfaction}/5</p>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Performance Tab */}
          <TabsContent value="performance" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Server className="w-5 h-5 mr-2" />
                    System Performance
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600 dark:text-slate-400">CPU Usage</span>
                      <span className="font-medium text-slate-900 dark:text-white">23%</span>
                    </div>
                    <Progress value={23} className="h-2" />
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600 dark:text-slate-400">Memory Usage</span>
                      <span className="font-medium text-slate-900 dark:text-white">67%</span>
                    </div>
                    <Progress value={67} className="h-2" />
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600 dark:text-slate-400">Storage Usage</span>
                      <span className="font-medium text-slate-900 dark:text-white">45%</span>
                    </div>
                    <Progress value={45} className="h-2" />
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600 dark:text-slate-400">Network I/O</span>
                      <span className="font-medium text-slate-900 dark:text-white">34%</span>
                    </div>
                    <Progress value={34} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Zap className="w-5 h-5 mr-2" />
                    Performance Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Avg Response</p>
                      <p className="text-xl font-bold text-blue-600">{systemMetrics.avgResponseTime}ms</p>
                    </div>
                    <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Uptime</p>
                      <p className="text-xl font-bold text-green-600">{systemMetrics.uptime}%</p>
                    </div>
                    <div className="text-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Requests/min</p>
                      <p className="text-xl font-bold text-purple-600">1,247</p>
                    </div>
                    <div className="text-center p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Error Rate</p>
                      <p className="text-xl font-bold text-orange-600">{systemMetrics.errorRate}%</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Quick Analytics Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Button 
                variant="outline" 
                className="h-20 flex flex-col items-center justify-center space-y-2"
                onClick={() => handleExportReport('System Performance')}
              >
                <Server className="w-6 h-6 text-blue-600" />
                <span className="text-sm">System Report</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-20 flex flex-col items-center justify-center space-y-2"
                onClick={() => handleExportReport('User Analytics')}
              >
                <Users className="w-6 h-6 text-green-600" />
                <span className="text-sm">User Analytics</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-20 flex flex-col items-center justify-center space-y-2"
                onClick={() => handleExportReport('AI Usage')}
              >
                <Bot className="w-6 h-6 text-purple-600" />
                <span className="text-sm">AI Usage Report</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-20 flex flex-col items-center justify-center space-y-2"
                onClick={() => handleExportReport('Security Audit')}
              >
                <Shield className="w-6 h-6 text-orange-600" />
                <span className="text-sm">Security Audit</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </SuperAdminLayout>
  );
}