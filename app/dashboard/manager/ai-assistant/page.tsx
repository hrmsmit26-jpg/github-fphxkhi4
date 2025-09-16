'use client';

import { useState } from 'react';
import { aiService } from '@/lib/ai-service';
import { AIConfigDialog } from '@/components/ai-config-dialog';
import { AISmartActions } from '@/components/ai-smart-actions';
import { AIDocumentGenerator } from '@/components/ai-document-generator';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { AIAssistant } from '@/components/ai-assistant';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Bot, Sparkles, Zap, MessageSquare, FileText, 
  Calendar, TrendingUp, Users, Lightbulb, Clock,
  Star, Award, Target, BookOpen, Settings,
  Brain, Activity, CheckCircle, AlertTriangle
} from 'lucide-react';

export default function ManagerAIAssistantPage() {
  const [showConfig, setShowConfig] = useState(false);
  const [showDocumentGenerator, setShowDocumentGenerator] = useState(false);

  const aiFeatures = [
    {
      icon: Users,
      title: 'Team Performance Analysis',
      description: 'Get insights on team productivity, performance trends, and improvement recommendations',
      category: 'Documents',
      usage: 89,
      enabled: true
    },
    {
      icon: Calendar,
      title: 'Meeting Optimization',
      description: 'Schedule team meetings, 1:1s, and find optimal times for team collaboration',
      category: 'Scheduling',
      usage: 76,
      enabled: true
    },
    {
      icon: TrendingUp,
      title: 'Performance Insights',
      description: 'Analyze team metrics, identify top performers, and spot areas needing attention',
      category: 'Analytics',
      usage: 82,
      category: 'Learning',
      usage: 67,
      enabled: true
    },
    {
      icon: Target,
      title: 'Goal Setting & Tracking',
      description: 'Set team objectives, track progress, and align individual goals with team targets',
      category: 'Goals',
      usage: 94,
      enabled: true
    },
    {
      icon: FileText,
      title: 'Report Generation',
      description: 'Generate team performance reports, status updates, and management summaries',
      category: 'Reports'
    },
    {
      icon: Award,
      title: 'Recognition & Feedback',
      description: 'Identify recognition opportunities and generate meaningful feedback for team members',
      category: 'Collaboration',
      usage: 71,
      enabled: true
    }
  ];

  const recentInteractions = [
    {
      time: '1 hour ago',
      query: 'Generate team performance summary for Q4',
      result: 'Created comprehensive team report with individual performance metrics',
      type: 'success'
    },
    {
      time: '3 hours ago',
      query: 'Generate team performance summary for Q4',
      result: 'Created comprehensive team report with individual performance metrics and improvement recommendations',
      type: 'success'
    },
    {
      time: '1 day ago',
      query: 'Schedule team retrospective meeting',
      result: 'Found optimal time slot: Friday 3 PM, sent calendar invites to all 12 team members with agenda',
      type: 'success'
    },
    {
      time: '1 week ago',
      query: 'Analyze team goal progress and suggest improvements',
      result: 'Generated detailed analysis with 5 actionable recommendations to improve goal completion rates',
      type: 'success'
    }
  ];

  const quickActions = [
    { icon: Users, label: 'Analyze Team Performance', color: 'bg-blue-100 text-blue-700', query: 'Give me a comprehensive analysis of my team\'s performance this quarter' },
    { icon: Calendar, label: 'Schedule Team Meeting', color: 'bg-green-100 text-green-700', query: 'Help me schedule a team meeting for next week with optimal timing' },
    { icon: Target, label: 'Review Team Goals', color: 'bg-purple-100 text-purple-700', query: 'Review my team\'s goal progress and suggest improvements' },
    { icon: FileText, label: 'Generate Team Report', color: 'bg-orange-100 text-orange-700', query: 'Generate a comprehensive team performance report' },
    { icon: Award, label: 'Recognition Suggestions', color: 'bg-teal-100 text-teal-700', query: 'Who on my team deserves recognition this week and why?' },
    { icon: TrendingUp, label: 'Performance Insights', color: 'bg-pink-100 text-pink-700', query: 'Give me insights on team performance trends and predictions' }
  ];

  const handleConfigureAI = () => {
    setShowConfig(true);
  };

  const handleQuickAction = (query: string) => {
    // This would trigger the AI assistant with the predefined query
    toast.success(`🤖 AI Assistant activated: "${query}"`);
  };

  const handleOpenDocumentGenerator = () => {
    setShowDocumentGenerator(true);
  };
  return (
    <DashboardLayout userRole="manager">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center">
              <div className="p-2 bg-gradient-to-r from-blue-600 to-teal-600 rounded-lg mr-4">
                <Bot className="w-8 h-8 text-white" />
              </div>
              AI Management Assistant
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Your intelligent management companion for team leadership and performance optimization
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Badge variant="secondary" className="w-fit">
              <Sparkles className="w-4 h-4 mr-2" />
              {aiService.isConfigured() ? 'AI-Powered' : 'AI Not Configured'}
            </Badge>
            <Button variant="outline" onClick={handleOpenDocumentGenerator}>
              <FileText className="w-4 h-4 mr-2" />
              Document Generator
            </Button>
            <Button variant="outline" onClick={handleConfigureAI}>
              <Settings className="w-4 h-4 mr-2" />
              Configure AI
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* AI Chat Interface */}
          <div className="lg:col-span-2">
            <AIAssistant userRole="manager" className="h-[600px]" />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <Zap className="w-5 h-5 mr-2" />
                  Quick Actions
                </CardTitle>
                <CardDescription>Common management tasks you can ask me to help with</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-3">
                {quickActions.map((action, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className="h-auto p-3 flex flex-col items-center text-center space-y-2"
                    onClick={() => handleQuickAction(action.query)}
                  >
                    <div className={`p-2 ${action.color} rounded-full`}>
                      <action.icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs leading-tight">{action.label}</span>
                  </Button>
                ))}
              </CardContent>
            </Card>

            {/* Recent Interactions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <Clock className="w-5 h-5 mr-2" />
                  Recent Interactions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentInteractions.map((interaction, index) => (
                  <div key={index} className="space-y-2 pb-3 border-b border-slate-200 dark:border-slate-700 last:border-b-0">
                    <div className="flex items-start justify-between">
                      <p className="text-sm font-medium text-slate-900 dark:text-white">
                        {interaction.query}
                      </p>
                      <span className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap ml-2">
                        {interaction.time}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {interaction.result}
                    </p>
                    <div className="flex items-center space-x-1">
                      <CheckCircle className="w-3 h-3 text-green-600" />
                      <span className="text-xs text-green-600">Completed successfully</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* AI Capabilities */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <Lightbulb className="w-5 h-5 mr-2" />
                  Management AI Capabilities
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-slate-700 dark:text-slate-300">Team performance analysis & insights</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-slate-700 dark:text-slate-300">Intelligent meeting scheduling & coordination</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-slate-700 dark:text-slate-300">Goal setting & progress optimization</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-slate-700 dark:text-slate-300">Recognition & feedback recommendations</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-slate-700 dark:text-slate-300">Automated report generation & analytics</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-slate-700 dark:text-slate-300">24/7 intelligent assistance</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* AI Smart Actions */}
        <AISmartActions userRole="manager" />
        {/* AI Features Grid */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center text-xl">
              <Star className="w-6 h-6 mr-2" />
              AI-Powered Management Features
            </CardTitle>
            <CardDescription>
              Explore intelligent capabilities designed to enhance your team management effectiveness
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {aiFeatures.map((feature, index) => (
                <div key={index} className="p-4 border border-slate-200 dark:border-slate-700 rounded-lg hover:shadow-md transition-shadow cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50">
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-gradient-to-r from-blue-100 to-teal-100 dark:from-blue-900/30 dark:to-teal-900/30 rounded-lg">
                      <feature.icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-slate-900 dark:text-white">{feature.title}</h3>
                        <Badge variant="outline" className="text-xs">{feature.category}</Badge>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-400">{feature.description}</p>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div className={`w-2 h-2 rounded-full ${feature.enabled ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                          <span className="text-xs text-slate-500 dark:text-slate-400">
                            {feature.enabled ? 'Active' : 'Inactive'}
                          </span>
                        </div>
                        <span className="text-xs font-medium text-slate-900 dark:text-white">
                          {feature.usage}% usage
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <AIConfigDialog open={showConfig} onOpenChange={setShowConfig} />
      <AIDocumentGenerator 
        open={showDocumentGenerator} 
        onOpenChange={setShowDocumentGenerator}
        userRole="manager"
      />
    </DashboardLayout>
  );
}
              AI-Powered Management Features