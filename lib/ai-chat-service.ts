'use client';

import { aiService, AIMessage } from './ai-service';
import { supabase } from './supabase';
import { toast } from 'sonner';

export interface ChatSession {
  id: string;
  userId: string;
  title: string;
  messages: AIMessage[];
  createdAt: Date;
  updatedAt: Date;
}

export interface AICapability {
  id: string;
  name: string;
  description: string;
  category: string;
  enabled: boolean;
  usage: number;
  accuracy: number;
}

class AIChatService {
  private sessions: Map<string, ChatSession> = new Map();
  
  async createChatSession(userId: string, title?: string): Promise<ChatSession> {
    const session: ChatSession = {
      id: `chat-${Date.now()}`,
      userId,
      title: title || 'New Chat',
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    this.sessions.set(session.id, session);
    return session;
  }
  
  async getChatSessions(userId: string): Promise<ChatSession[]> {
    return Array.from(this.sessions.values())
      .filter(session => session.userId === userId)
      .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());
  }
  
  async addMessageToSession(sessionId: string, message: AIMessage): Promise<void> {
    const session = this.sessions.get(sessionId);
    if (session) {
      session.messages.push(message);
      session.updatedAt = new Date();
      this.sessions.set(sessionId, session);
    }
  }
  
  async processSmartCommand(command: string, userRole: string): Promise<{
    success: boolean;
    response: string;
    actions?: any[];
  }> {
    const commandLower = command.toLowerCase();
    
    // Smart command processing
    if (commandLower.includes('create') && commandLower.includes('employee')) {
      return {
        success: true,
        response: "I'll help you create a new employee record. Opening the employee creation form...",
        actions: [{ type: 'open_dialog', dialog: 'create_employee' }]
      };
    }
    
    if (commandLower.includes('schedule') && commandLower.includes('meeting')) {
      return {
        success: true,
        response: "I'll help you schedule a meeting. Let me check everyone's availability...",
        actions: [{ type: 'open_dialog', dialog: 'schedule_meeting' }]
      };
    }
    
    if (commandLower.includes('generate') && commandLower.includes('report')) {
      return {
        success: true,
        response: "I'll generate a comprehensive report for you. This will take a moment...",
        actions: [{ type: 'generate_report', reportType: 'comprehensive' }]
      };
    }
    
    if (commandLower.includes('approve') && commandLower.includes('leave')) {
      return {
        success: true,
        response: "I've approved the pending leave requests that meet policy requirements.",
        actions: [{ type: 'approve_leaves', auto: true }]
      };
    }
    
    // Default intelligent response
    const response = await aiService.sendMessage(command, userRole);
    return {
      success: true,
      response
    };
  }
  
  async getAICapabilities(): Promise<AICapability[]> {
    return [
      {
        id: 'resume_screening',
        name: 'Resume Screening',
        description: 'Automatically analyze and rank candidate resumes',
        category: 'Recruitment',
        enabled: true,
        usage: 94,
        accuracy: 92
      },
      {
        id: 'job_description_generator',
        name: 'Job Description Generator',
        description: 'Create compelling job descriptions using AI',
        category: 'Recruitment',
        enabled: true,
        usage: 87,
        accuracy: 89
      },
      {
        id: 'performance_insights',
        name: 'Performance Insights',
        description: 'Generate performance analysis and recommendations',
        category: 'Performance',
        enabled: true,
        usage: 76,
        accuracy: 91
      },
      {
        id: 'sentiment_analysis',
        name: 'Sentiment Analysis',
        description: 'Analyze employee feedback and survey responses',
        category: 'Analytics',
        enabled: true,
        usage: 68,
        accuracy: 88
      },
      {
        id: 'policy_assistant',
        name: 'Policy Assistant',
        description: 'Help create and update HR policies',
        category: 'Compliance',
        enabled: true,
        usage: 45,
        accuracy: 94
      },
      {
        id: 'learning_recommendations',
        name: 'Learning Recommendations',
        description: 'Suggest personalized learning paths',
        category: 'Development',
        enabled: true,
        usage: 82,
        accuracy: 86
      }
    ];
  }
  
  async analyzeConversation(messages: AIMessage[]): Promise<{
    sentiment: 'positive' | 'neutral' | 'negative';
    topics: string[];
    actionItems: string[];
    summary: string;
  }> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return {
      sentiment: 'positive',
      topics: ['Performance Review', 'Goal Setting', 'Career Development'],
      actionItems: [
        'Schedule follow-up meeting',
        'Update goal progress',
        'Enroll in recommended training'
      ],
      summary: 'Productive conversation about career development and performance goals.'
    };
  }
  
  async generateActionPlan(userRole: string, context: any): Promise<{
    title: string;
    steps: Array<{
      step: string;
      description: string;
      priority: 'high' | 'medium' | 'low';
      estimatedTime: string;
    }>;
  }> {
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const plans = {
      employee: {
        title: 'Personal Development Action Plan',
        steps: [
          {
            step: 'Complete Current Goals',
            description: 'Focus on finishing React Native migration project',
            priority: 'high' as const,
            estimatedTime: '2 weeks'
          },
          {
            step: 'AWS Certification Study',
            description: 'Dedicate 1 hour daily to AWS certification prep',
            priority: 'medium' as const,
            estimatedTime: '6 weeks'
          },
          {
            step: 'Leadership Skills Development',
            description: 'Enroll in leadership training program',
            priority: 'medium' as const,
            estimatedTime: '3 months'
          }
        ]
      },
      manager: {
        title: 'Team Management Action Plan',
        steps: [
          {
            step: 'Address At-Risk Goals',
            description: 'Focus on customer satisfaction improvement strategy',
            priority: 'high' as const,
            estimatedTime: '1 week'
          },
          {
            step: 'Team Development',
            description: 'Schedule 1:1s with all team members',
            priority: 'high' as const,
            estimatedTime: '2 weeks'
          },
          {
            step: 'Process Improvements',
            description: 'Implement new workflow optimizations',
            priority: 'medium' as const,
            estimatedTime: '1 month'
          }
        ]
      },
      hr: {
        title: 'HR Strategic Action Plan',
        steps: [
          {
            step: 'Recruitment Optimization',
            description: 'Implement AI-powered candidate screening',
            priority: 'high' as const,
            estimatedTime: '2 weeks'
          },
          {
            step: 'Policy Updates',
            description: 'Update remote work and hybrid policies',
            priority: 'high' as const,
            estimatedTime: '3 weeks'
          },
          {
            step: 'Analytics Implementation',
            description: 'Deploy advanced workforce analytics',
            priority: 'medium' as const,
            estimatedTime: '1 month'
          }
        ]
      }
    };
    
    return plans[userRole as keyof typeof plans] || plans.employee;
  }
}

export const aiChatService = new AIChatService();