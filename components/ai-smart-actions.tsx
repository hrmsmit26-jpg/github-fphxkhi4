'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Zap, Calendar, Users, FileText, Target, 
  MessageSquare, TrendingUp, CheckCircle,
  Clock, Award, Briefcase, BookOpen, Star
} from 'lucide-react';
import { toast } from 'sonner';

interface SmartAction {
  id: string;
  title: string;
  description: string;
  icon: any;
  category: string;
  confidence: number;
  estimatedTime: string;
  impact: 'high' | 'medium' | 'low';
}

interface AISmartActionsProps {
  userRole: 'employee' | 'manager' | 'hr';
  onActionExecute?: (actionId: string) => void;
}

export function AISmartActions({ userRole, onActionExecute }: AISmartActionsProps) {
  const [executingActions, setExecutingActions] = useState<Set<string>>(new Set());

  const smartActions: Record<string, SmartAction[]> = {
    employee: [
      {
        id: 'update-goals',
        title: 'Update Goal Progress',
        description: 'Your React Native migration is 85% complete. Update progress?',
        icon: Target,
        category: 'Goals',
        confidence: 95,
        estimatedTime: '2 minutes',
        impact: 'high'
      },
      {
        id: 'request-feedback',
        title: 'Request Feedback',
        description: 'Good time to request feedback from your recent project stakeholders',
        icon: MessageSquare,
        category: 'Development',
        confidence: 88,
        estimatedTime: '5 minutes',
        impact: 'medium'
      },
      {
        id: 'book-training',
        title: 'Book AWS Training',
        description: 'AWS certification course has availability next week',
        icon: BookOpen,
        category: 'Learning',
        confidence: 92,
        estimatedTime: '3 minutes',
        impact: 'high'
      }
    ],
    manager: [
      {
        id: 'approve-leaves',
        title: 'Approve Pending Leaves',
        description: '3 leave requests ready for approval with coverage confirmed',
        icon: CheckCircle,
        category: 'Approvals',
        confidence: 98,
        estimatedTime: '5 minutes',
        impact: 'high'
      },
      {
        id: 'schedule-1on1s',
        title: 'Schedule 1:1 Meetings',
        description: 'Optimal times found for all team members this week',
        icon: Calendar,
        category: 'Management',
        confidence: 89,
        estimatedTime: '10 minutes',
        impact: 'high'
      },
      {
        id: 'team-recognition',
        title: 'Send Team Recognition',
        description: 'Sarah and Alex have achievements worth recognizing',
        icon: Award,
        category: 'Recognition',
        confidence: 94,
        estimatedTime: '3 minutes',
        impact: 'medium'
      }
    ],
    hr: [
      {
        id: 'screen-candidates',
        title: 'Screen New Candidates',
        description: '12 new applications ready for AI screening',
        icon: Users,
        category: 'Recruitment',
        confidence: 96,
        estimatedTime: '15 minutes',
        impact: 'high'
      },
      {
        id: 'generate-insights',
        title: 'Generate Workforce Insights',
        description: 'Monthly analytics ready with actionable recommendations',
        icon: TrendingUp,
        category: 'Analytics',
        confidence: 91,
        estimatedTime: '8 minutes',
        impact: 'high'
      },
      {
        id: 'policy-review',
        title: 'Review Policy Updates',
        description: 'Remote work policy needs updates based on recent feedback',
        icon: FileText,
        category: 'Compliance',
        confidence: 87,
        estimatedTime: '20 minutes',
        impact: 'medium'
      }
    ]
  };

  const handleExecuteAction = async (action: SmartAction) => {
    setExecutingActions(prev => new Set([...prev, action.id]));
    
    try {
      // Simulate action execution
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const successMessages = {
        'update-goals': '🎯 Goal progress updated to 85%. Great work on the React Native migration!',
        'request-feedback': '📧 Feedback requests sent to 3 project stakeholders.',
        'book-training': '📚 AWS certification course booked for next Tuesday.',
        'approve-leaves': '✅ 3 leave requests approved. Team coverage confirmed.',
        'schedule-1on1s': '📅 1:1 meetings scheduled with all 5 team members.',
        'team-recognition': '🏆 Recognition sent to Sarah and Alex for outstanding work.',
        'screen-candidates': '🔍 12 candidates screened. 4 high-potential matches identified.',
        'generate-insights': '📊 Workforce insights generated with 8 actionable recommendations.',
        'policy-review': '📋 Policy review completed. 3 updates recommended.'
      };
      
      toast.success(successMessages[action.id as keyof typeof successMessages] || 'Action completed successfully!');
      
      if (onActionExecute) {
        onActionExecute(action.id);
      }
    } catch (error) {
      toast.error('Failed to execute action. Please try again.');
    } finally {
      setExecutingActions(prev => {
        const newSet = new Set(prev);
        newSet.delete(action.id);
        return newSet;
      });
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'low': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Goals': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'Development': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400';
      case 'Learning': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'Approvals': return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400';
      case 'Management': return 'bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-400';
      case 'Recognition': return 'bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-400';
      case 'Recruitment': return 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400';
      case 'Analytics': return 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-400';
      case 'Compliance': return 'bg-violet-100 text-violet-800 dark:bg-violet-900/30 dark:text-violet-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const actions = smartActions[userRole] || [];

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center text-lg">
          <Zap className="w-5 h-5 mr-2 text-purple-600" />
          AI Smart Actions
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {actions.map((action) => (
          <div key={action.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-start space-x-3">
                <div className="p-2 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
                  <action.icon className="w-5 h-5 text-purple-600" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-slate-900 dark:text-white">{action.title}</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{action.description}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Badge className={getCategoryColor(action.category)} variant="secondary">
                  {action.category}
                </Badge>
                <Badge className={getImpactColor(action.impact)}>
                  {action.impact}
                </Badge>
              </div>
            </div>
            
            <div className="space-y-2 mb-3">
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-600 dark:text-slate-400">AI Confidence</span>
                <span className="font-medium text-slate-900 dark:text-white">{action.confidence}%</span>
              </div>
              <Progress value={action.confidence} className="h-2" />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 text-sm text-slate-500 dark:text-slate-500">
                <span className="flex items-center space-x-1">
                  <Clock className="w-3 h-3" />
                  <span>{action.estimatedTime}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Star className="w-3 h-3" />
                  <span>{action.confidence}% confidence</span>
                </span>
              </div>
              <Button 
                size="sm" 
                className="bg-gradient-to-r from-purple-600 to-blue-600"
                onClick={() => handleExecuteAction(action)}
                disabled={executingActions.has(action.id)}
              >
                {executingActions.has(action.id) ? (
                  <>
                    <Clock className="w-3 h-3 mr-1 animate-spin" />
                    Executing...
                  </>
                ) : (
                  <>
                    <Zap className="w-3 h-3 mr-1" />
                    Execute
                  </>
                )}
              </Button>
            </div>
          </div>
        ))}
        
        {actions.length === 0 && (
          <div className="text-center py-8">
            <Zap className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <p className="text-slate-600 dark:text-slate-400">No smart actions available right now.</p>
            <p className="text-sm text-slate-500 dark:text-slate-500">Check back later for AI-powered suggestions!</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}