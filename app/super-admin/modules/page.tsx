'use client';

import { useState } from 'react';
import { SuperAdminLayout } from '@/components/layout/super-admin-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Puzzle, Bot, Users, Calendar, DollarSign,
  TrendingUp, BookOpen, MessageSquare, Settings,
  Zap, Eye, Edit, Plus, CheckCircle, Clock,
  Star, Award, Shield, Globe, Building2, FileText, BarChart3
} from 'lucide-react';
import { toast } from 'sonner';

export default function SuperAdminModulesPage() {
  const [activeTab, setActiveTab] = useState('hr-modules');

  const hrModules = [
    {
      id: 'attendance',
      name: 'Attendance Management',
      description: 'Time tracking, check-in/out, and attendance analytics',
      enabled: true,
      usage: 89,
      organizations: 15,
      icon: Clock,
      category: 'Core HR'
    },
    {
      id: 'payroll',
      name: 'Payroll Management',
      description: 'Salary processing, deductions, and payroll analytics',
      enabled: true,
      usage: 76,
      organizations: 12,
      icon: DollarSign,
      category: 'Core HR'
    },
    {
      id: 'recruitment',
      name: 'Recruitment & Hiring',
      description: 'Job postings, candidate management, and interview scheduling',
      enabled: true,
      usage: 94,
      organizations: 15,
      icon: Users,
      category: 'Talent'
    },
    {
      id: 'performance',
      name: 'Performance Management',
      description: 'Goal setting, reviews, and performance analytics',
      enabled: true,
      usage: 82,
      organizations: 13,
      icon: TrendingUp,
      category: 'Performance'
    },
    {
      id: 'learning',
      name: 'Learning & Development',
      description: 'Training programs, certifications, and skill tracking',
      enabled: false,
      usage: 0,
      organizations: 0,
      icon: BookOpen,
      category: 'Development'
    },
    {
      id: 'feedback',
      name: 'Feedback & Recognition',
      description: 'Peer feedback, recognition programs, and 360 reviews',
      enabled: true,
      usage: 67,
      organizations: 11,
      icon: MessageSquare,
      category: 'Culture'
    }
  ];

  const aiFeatures = [
    {
      id: 'resume-screening',
      name: 'AI Resume Screening',
      description: 'Automated resume analysis and candidate ranking',
      enabled: true,
      usage: 94,
      accuracy: 94,
      requests: 12500,
      icon: Bot,
      category: 'Recruitment'
    },
    {
      id: 'job-generator',
      name: 'Job Description Generator',
      description: 'AI-powered job description creation and optimization',
      enabled: true,
      usage: 87,
      accuracy: 91,
      requests: 8900,
      icon: FileText,
      category: 'Recruitment'
    },
    {
      id: 'performance-insights',
      name: 'Performance Insights',
      description: 'AI-driven performance analysis and recommendations',
      enabled: true,
      usage: 73,
      accuracy: 87,
      requests: 6700,
      icon: TrendingUp,
      category: 'Analytics'
    },
    {
      id: 'chatbot',
      name: 'HR Chatbot Assistant',
      description: 'Conversational AI for employee queries and support',
      enabled: true,
      usage: 91,
      accuracy: 89,
      requests: 15600,
      icon: MessageSquare,
      category: 'Support'
    },
    {
      id: 'sentiment-analysis',
      name: 'Sentiment Analysis',
      description: 'Analyze employee feedback and survey responses',
      enabled: false,
      usage: 0,
      accuracy: 0,
      requests: 0,
      icon: Star,
      category: 'Analytics'
    },
    {
      id: 'predictive-analytics',
      name: 'Predictive Analytics',
      description: 'Predict attrition, performance, and hiring needs',
      enabled: false,
      usage: 0,
      accuracy: 0,
      requests: 0,
      icon: Award,
      category: 'Analytics'
    }
  ];

  const customWorkflows = [
    {
      id: 1,
      name: 'Employee Onboarding',
      description: 'Automated new hire onboarding process',
      enabled: true,
      organizations: 15,
      completionRate: 94,
      avgDuration: '3.2 days'
    },
    {
      id: 2,
      name: 'Leave Approval Workflow',
      description: 'Multi-step leave request approval process',
      enabled: true,
      organizations: 15,
      completionRate: 98,
      avgDuration: '1.5 days'
    },
    {
      id: 3,
      name: 'Performance Review Cycle',
      description: 'Quarterly performance review automation',
      enabled: true,
      organizations: 12,
      completionRate: 87,
      avgDuration: '14 days'
    },
    {
      id: 4,
      name: 'Expense Approval',
      description: 'Automated expense report approval workflow',
      enabled: false,
      organizations: 0,
      completionRate: 0,
      avgDuration: 'N/A'
    }
  ];

  const handleToggleModule = (moduleId: string, enabled: boolean) => {
    const moduleName = moduleId.replace(/([A-Z])/g, ' $1').trim();
    toast.success(`${enabled ? 'Enabled' : 'Disabled'} module: ${moduleName}`);
  };

  const handleConfigureModule = (moduleName: string) => {
    toast.info(`Opening configuration for ${moduleName}`);
  };

  const handleViewAnalytics = (moduleName: string) => {
    toast.info(`Opening analytics for ${moduleName}`);
  };

  const handleModuleAction = (action: string, moduleName: string) => {
    const actions = {
      'enable': () => toast.success(`${moduleName} module enabled`),
      'disable': () => toast.warning(`${moduleName} module disabled`),
      'configure': () => toast.info(`Opening ${moduleName} configuration`),
      'analytics': () => toast.info(`Opening ${moduleName} analytics`),
      'export-data': () => toast.success(`${moduleName} data exported`),
      'reset-settings': () => toast.warning(`${moduleName} settings reset to defaults`)
    };
    
    const actionFn = actions[action as keyof typeof actions];
    if (actionFn) actionFn();
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Core HR': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'Talent': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'Performance': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400';
      case 'Development': return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400';
      case 'Culture': return 'bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-400';
      case 'Recruitment': return 'bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-400';
      case 'Analytics': return 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400';
      case 'Support': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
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
              🧩 Module Management
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Enable/disable HR modules, AI features, and custom workflows
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button className="bg-gradient-to-r from-blue-600 to-teal-600">
              <Plus className="w-4 h-4 mr-2" />
              Add Custom Module
            </Button>
            <Button variant="outline">
              <Bot className="w-4 h-4 mr-2" />
              AI Module Optimizer
            </Button>
          </div>
        </div>

        {/* Module Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Active Modules</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">
                    {hrModules.filter(m => m.enabled).length}
                  </p>
                  <p className="text-sm text-green-600 mt-1">
                    of {hrModules.length} total
                  </p>
                </div>
                <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full">
                  <Puzzle className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">AI Features</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">
                    {aiFeatures.filter(f => f.enabled).length}
                  </p>
                  <p className="text-sm text-purple-600 mt-1">
                    of {aiFeatures.length} available
                  </p>
                </div>
                <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-full">
                  <Bot className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Custom Workflows</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">
                    {customWorkflows.filter(w => w.enabled).length}
                  </p>
                  <p className="text-sm text-orange-600 mt-1">Active workflows</p>
                </div>
                <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-full">
                  <Settings className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Avg Usage</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">
                    {Math.round(hrModules.filter(m => m.enabled).reduce((acc, m) => acc + m.usage, 0) / hrModules.filter(m => m.enabled).length)}%
                  </p>
                  <p className="text-sm text-green-600 mt-1">Across all modules</p>
                </div>
                <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-full">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="hr-modules">HR Modules</TabsTrigger>
            <TabsTrigger value="ai-features">AI Features</TabsTrigger>
            <TabsTrigger value="workflows">Custom Workflows</TabsTrigger>
          </TabsList>

          {/* HR Modules Tab */}
          <TabsContent value="hr-modules" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">HR Module Management</CardTitle>
                <CardDescription>Enable/disable core HR functionality across all organizations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {hrModules.map((module) => (
                  <div key={module.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start space-x-4">
                        <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                          <module.icon className="w-6 h-6 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{module.name}</h3>
                            <Badge className={getCategoryColor(module.category)}>{module.category}</Badge>
                          </div>
                          <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">{module.description}</p>
                          <div className="flex items-center space-x-4 text-sm text-slate-500 dark:text-slate-500">
                            <span>{module.organizations} organizations</span>
                            <span>{module.usage}% adoption rate</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <p className="text-sm font-medium text-slate-900 dark:text-white">{module.usage}%</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">Usage</p>
                        </div>
                        <Switch 
                          checked={module.enabled}
                          onCheckedChange={(checked) => handleToggleModule(module.name, checked)}
                        />
                      </div>
                    </div>

                    {module.enabled && (
                      <div className="space-y-3">
                        <div className="space-y-2">
                          <div className="flex justify-between items-center text-sm">
                            <span className="text-slate-600 dark:text-slate-400">Adoption Rate</span>
                            <span className="font-medium text-slate-900 dark:text-white">{module.usage}%</span>
                          </div>
                          <Progress value={module.usage} className="h-2" />
                        </div>

                        <div className="flex items-center justify-end space-x-2 pt-3 border-t border-slate-200 dark:border-slate-700">
                          <Button variant="outline" size="sm" onClick={() => handleViewAnalytics(module.name)}>
                            <Eye className="w-4 h-4 mr-1" />
                            Analytics
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleConfigureModule(module.name)}>
                            <Settings className="w-4 h-4 mr-1" />
                            Configure
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* AI Features Tab */}
          <TabsContent value="ai-features" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">AI Feature Management</CardTitle>
                <CardDescription>Control AI-powered features and their configurations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {aiFeatures.map((feature) => (
                  <div key={feature.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start space-x-4">
                        <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
                          <feature.icon className="w-6 h-6 text-purple-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{feature.name}</h3>
                            <Badge className={getCategoryColor(feature.category)}>{feature.category}</Badge>
                          </div>
                          <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">{feature.description}</p>
                          {feature.enabled && (
                            <div className="flex items-center space-x-4 text-sm text-slate-500 dark:text-slate-500">
                              <span>{feature.requests.toLocaleString()} requests</span>
                              <span>{feature.accuracy}% accuracy</span>
                              <span>{feature.usage}% adoption</span>
                            </div>
                          )}
                        </div>
                      </div>
                      <Switch 
                        checked={feature.enabled}
                        onCheckedChange={(checked) => handleToggleModule(feature.name, checked)}
                      />
                    </div>

                    {feature.enabled && (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                          <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Requests</p>
                          <p className="text-lg font-bold text-blue-600">{feature.requests.toLocaleString()}</p>
                        </div>
                        <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                          <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Accuracy</p>
                          <p className="text-lg font-bold text-green-600">{feature.accuracy}%</p>
                        </div>
                        <div className="text-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                          <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Adoption</p>
                          <p className="text-lg font-bold text-purple-600">{feature.usage}%</p>
                        </div>
                      </div>
                    )}

                    {feature.enabled && (
                      <div className="flex items-center justify-end space-x-2 pt-3 border-t border-slate-200 dark:border-slate-700">
                        <Button variant="outline" size="sm" onClick={() => handleViewAnalytics(feature.name)}>
                          <BarChart3 className="w-4 h-4 mr-1" />
                          Performance
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleConfigureModule(feature.name)}>
                          <Bot className="w-4 h-4 mr-1" />
                          AI Config
                        </Button>
                      </div>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Custom Workflows Tab */}
          <TabsContent value="workflows" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Custom Workflow Management</CardTitle>
                <CardDescription>Manage automated workflows and business processes</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {customWorkflows.map((workflow) => (
                  <div key={workflow.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start space-x-4">
                        <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-lg">
                          <Settings className="w-6 h-6 text-orange-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{workflow.name}</h3>
                          <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">{workflow.description}</p>
                          {workflow.enabled && (
                            <div className="flex items-center space-x-4 text-sm text-slate-500 dark:text-slate-500">
                              <span>{workflow.organizations} organizations</span>
                              <span>{workflow.completionRate}% completion rate</span>
                              <span>Avg: {workflow.avgDuration}</span>
                            </div>
                          )}
                        </div>
                      </div>
                      <Switch 
                        checked={workflow.enabled}
                        onCheckedChange={(checked) => handleToggleModule(workflow.name, checked)}
                      />
                    </div>

                    {workflow.enabled && (
                      <div className="space-y-3">
                        <div className="space-y-2">
                          <div className="flex justify-between items-center text-sm">
                            <span className="text-slate-600 dark:text-slate-400">Completion Rate</span>
                            <span className="font-medium text-slate-900 dark:text-white">{workflow.completionRate}%</span>
                          </div>
                          <Progress value={workflow.completionRate} className="h-2" />
                        </div>

                        <div className="flex items-center justify-end space-x-2 pt-3 border-t border-slate-200 dark:border-slate-700">
                          <Button variant="outline" size="sm" onClick={() => handleViewAnalytics(workflow.name)}>
                            <BarChart3 className="w-4 h-4 mr-1" />
                            Analytics
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleConfigureModule(workflow.name)}>
                            <Edit className="w-4 h-4 mr-1" />
                            Edit Workflow
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </SuperAdminLayout>
  );
}