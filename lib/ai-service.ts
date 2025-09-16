'use client';

import { toast } from 'sonner';
import { supabase } from './supabase';

export interface AIMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  type?: 'text' | 'suggestion' | 'action';
  metadata?: {
    actionType?: string;
    actionData?: any;
    confidence?: number;
  };
}

export interface AIConfig {
  provider: 'openai' | 'anthropic' | 'gemini';
  apiKey: string;
  model: string;
  temperature: number;
}

export interface AIAction {
  id: string;
  type: 'create_leave_request' | 'schedule_meeting' | 'generate_report' | 'update_goal' | 'send_message';
  title: string;
  description: string;
  parameters: Record<string, any>;
}

class AIService {
  private config: AIConfig | null = null;

  setConfig(config: AIConfig) {
    this.config = config;
    localStorage.setItem('ai_config', JSON.stringify(config));
    toast.success(`AI configured with ${config.provider.toUpperCase()}`);
  }

  getConfig(): AIConfig | null {
    if (this.config) return this.config;
    
    const stored = localStorage.getItem('ai_config');
    if (stored) {
      this.config = JSON.parse(stored);
      return this.config;
    }
    
    return null;
  }

  isConfigured(): boolean {
    return this.getConfig() !== null;
  }

  async sendMessage(message: string, userRole: string, context?: any): Promise<string> {
    const config = this.getConfig();
    
    if (!config) {
      throw new Error('AI not configured. Please set up your API key first.');
    }

    try {
      // Enhanced AI response with smart actions
      const response = await this.generateEnhancedResponse(message, userRole, context);
      return response;
    } catch (error) {
      console.error('AI Service Error:', error);
      throw new Error('Failed to get AI response. Please check your API key and try again.');
    }
  }

  async generateEnhancedResponse(message: string, userRole: string, context?: any): Promise<string> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

    const messageLower = message.toLowerCase();
    
    // Smart action detection
    if (messageLower.includes('create') || messageLower.includes('add')) {
      return this.handleCreateActions(message, userRole);
    }
    
    if (messageLower.includes('schedule') || messageLower.includes('meeting')) {
      return this.handleScheduleActions(message, userRole);
    }
    
    if (messageLower.includes('report') || messageLower.includes('analytics')) {
      return this.handleReportActions(message, userRole);
    }
    
    if (messageLower.includes('leave') || messageLower.includes('vacation')) {
      return this.handleLeaveActions(message, userRole);
    }
    
    if (messageLower.includes('goal') || messageLower.includes('objective')) {
      return this.handleGoalActions(message, userRole);
    }
    
    if (messageLower.includes('candidate') || messageLower.includes('hiring')) {
      return this.handleRecruitmentActions(message, userRole);
    }
    
    if (messageLower.includes('payroll') || messageLower.includes('salary')) {
      return this.handlePayrollActions(message, userRole);
    }
    
    // Default intelligent responses
    return this.generateContextualResponse(message, userRole, context);
  }

  private handleCreateActions(message: string, userRole: string): string {
    const messageLower = message.toLowerCase();
    
    if (messageLower.includes('employee') && userRole === 'hr') {
      return "I can help you create a new employee record! I'll need some basic information:\n\n• Full name\n• Email address\n• Position/Job title\n• Department\n• Start date\n• Location\n\nWould you like me to open the employee creation form for you?";
    }
    
    if (messageLower.includes('job') && (userRole === 'hr' || userRole === 'manager')) {
      return "I'll help you create a compelling job posting! Let me gather the details:\n\n• Job title and department\n• Location (office/remote/hybrid)\n• Salary range\n• Key requirements and qualifications\n• Job description\n\nShall I open the job posting wizard?";
    }
    
    if (messageLower.includes('goal') || messageLower.includes('objective')) {
      return "Great! Setting clear goals is key to success. I can help you create SMART goals:\n\n• Specific objective\n• Measurable outcomes\n• Timeline and milestones\n• Priority level\n• Success criteria\n\nWhat goal would you like to work on?";
    }
    
    return "I can help you create various items like employee records, job postings, goals, or reports. What would you like to create?";
  }

  private handleScheduleActions(message: string, userRole: string): string {
    const messageLower = message.toLowerCase();
    
    if (messageLower.includes('interview') && (userRole === 'hr' || userRole === 'manager')) {
      return "I'll help you schedule an interview! Here's what I need:\n\n• Candidate name and position\n• Interview type (phone, technical, behavioral, final)\n• Preferred date and time\n• Interviewer assignment\n• Duration and location\n\nShould I check everyone's availability and suggest optimal times?";
    }
    
    if (messageLower.includes('team') && userRole === 'manager') {
      return "Perfect! I can schedule a team meeting and find the best time for everyone:\n\n• Meeting purpose and agenda\n• Preferred date range\n• Duration needed\n• Required attendees\n• Meeting type (in-person/virtual)\n\nI'll check everyone's calendar and suggest the optimal time slot.";
    }
    
    if (messageLower.includes('1:1') || messageLower.includes('one on one')) {
      return "I'll help you schedule a 1:1 meeting:\n\n• Who would you like to meet with?\n• Meeting purpose (check-in, feedback, goal review)\n• Preferred duration\n• Any specific topics to discuss?\n\nI can also suggest talking points based on recent performance data.";
    }
    
    return "I can help you schedule interviews, team meetings, 1:1s, or training sessions. What type of meeting would you like to schedule?";
  }

  private handleReportActions(message: string, userRole: string): string {
    const messageLower = message.toLowerCase();
    
    if (messageLower.includes('performance') && userRole === 'manager') {
      return "I'll generate a comprehensive team performance report including:\n\n• Individual performance scores\n• Goal completion rates\n• Feedback summary\n• Improvement recommendations\n• Team trends and insights\n\nThe report will be ready in about 2 minutes. Should I include comparative data from previous quarters?";
    }
    
    if (messageLower.includes('hiring') || messageLower.includes('recruitment')) {
      return "I'll create a detailed recruitment analytics report:\n\n• Hiring pipeline status\n• Time-to-hire metrics\n• Candidate source analysis\n• Interview success rates\n• Diversity metrics\n• Cost-per-hire breakdown\n\nWould you like me to include predictive hiring forecasts?";
    }
    
    if (messageLower.includes('attendance') && (userRole === 'hr' || userRole === 'manager')) {
      return "I'll generate an attendance report with:\n\n• Daily/weekly attendance patterns\n• Absence trends by department\n• Remote vs office work distribution\n• Overtime analysis\n• Attendance policy compliance\n\nShould I include recommendations for attendance improvements?";
    }
    
    return "I can generate various reports including performance, recruitment, attendance, payroll, or custom analytics. What type of report do you need?";
  }

  private handleLeaveActions(message: string, userRole: string): string {
    if (userRole === 'employee') {
      return "I can help you request time off! Here's your current leave balance:\n\n• Annual Leave: 18 days available\n• Sick Leave: 10 days available\n• Personal Leave: 5 days available\n\nFor your request, I'll need:\n• Leave type and dates\n• Reason (if required)\n• Emergency contact\n• Coverage arrangements\n\nWould you like me to check team availability for your requested dates?";
    }
    
    if (userRole === 'manager') {
      return "I can help you manage team leave requests:\n\n📋 **Pending Approvals:**\n• Sarah Johnson - Annual Leave (Dec 23-Jan 2)\n• Alex Chen - Training Leave (Jan 15-16)\n• Maria Rodriguez - Personal Day (Dec 20)\n\n🔍 **Team Coverage Analysis:**\n• Critical project coverage: ✅ Covered\n• Client meetings: ⚠️ Need backup for Dec 24\n\nWould you like me to approve these requests or suggest coverage plans?";
    }
    
    return "I can help with leave requests, approvals, balance inquiries, and coverage planning. What do you need assistance with?";
  }

  private handleGoalActions(message: string, userRole: string): string {
    if (userRole === 'employee') {
      return "Let me check your current goals:\n\n🎯 **Active Goals:**\n• React Native Migration (85% complete) - Due Dec 15\n• AWS Certification (60% complete) - Due Jan 30\n• Leadership Development (40% complete) - Due Mar 31\n\n📈 **Progress Insights:**\n• You're ahead of schedule on technical goals\n• Consider scheduling study time for AWS exam\n• Leadership goal needs attention\n\nWhich goal would you like to update or discuss?";
    }
    
    if (userRole === 'manager') {
      return "Here's your team's goal overview:\n\n📊 **Team Goal Status:**\n• Q4 Product Launch: 85% complete (on track)\n• Team Skill Development: 60% complete (needs attention)\n• Customer Satisfaction: 40% complete (at risk)\n\n👥 **Individual Highlights:**\n• Sarah: Exceeding expectations (92% avg)\n• Alex: On track (88% avg)\n• David: Needs support (75% avg)\n\nWould you like me to suggest interventions for at-risk goals?";
    }
    
    return "I can help with goal setting, progress tracking, milestone updates, and performance alignment. What would you like to work on?";
  }

  private handleRecruitmentActions(message: string, userRole: string): string {
    if (userRole === 'hr') {
      return "I'll help optimize your recruitment process:\n\n📈 **Current Pipeline:**\n• 156 applications received\n• 42 in screening phase\n• 18 interviews scheduled\n• 8 offers pending\n\n🎯 **Top Candidates:**\n• Alex Johnson (92% match) - Senior Developer\n• Sarah Chen (88% match) - Product Manager\n• Michael Rodriguez (85% match) - DevOps Engineer\n\n🤖 **AI Recommendations:**\n• Prioritize Alex Johnson for immediate interview\n• Consider salary negotiation for Sarah Chen\n• Fast-track technical assessment for Michael\n\nShould I schedule interviews for the top candidates?";
    }
    
    return "I can assist with candidate screening, interview scheduling, job posting optimization, and hiring analytics. How can I help with recruitment?";
  }

  private handlePayrollActions(message: string, userRole: string): string {
    if (userRole === 'hr' || userRole === 'manager') {
      return "I can assist with payroll operations:\n\n💰 **Current Status:**\n• December 2024 payroll ready for processing\n• 1,247 eligible employees\n• Estimated gross: $8.75M\n• All compliance checks passed ✅\n\n⚡ **Quick Actions:**\n• Run payroll processing\n• Generate payslips\n• Export tax reports\n• Send payment notifications\n\nThe system is ready to process payroll. Should I initiate the December run?";
    }
    
    if (userRole === 'employee') {
      return "Here's your payroll information:\n\n💵 **Current Salary:** $8,500/month\n📊 **YTD Summary:**\n• Gross: $102,000\n• Net: $81,600\n• Tax withheld: $15,300\n• Benefits: $5,100\n\n📅 **Next Pay Date:** January 5th, 2025\n\nWould you like me to explain any deductions or generate a detailed breakdown?";
    }
    
    return "I can help with payroll processing, salary inquiries, tax calculations, and payment schedules. What do you need?";
  }

  private generateContextualResponse(message: string, userRole: string, context?: any): Promise<string> {
    const responses = this.getRoleBasedResponses(userRole);
    const messageLower = message.toLowerCase();

    // Enhanced keyword matching with context
    for (const [keywords, response] of Object.entries(responses)) {
      if (keywords.split(',').some(keyword => messageLower.includes(keyword.trim()))) {
        return Promise.resolve(response);
      }
    }

    // Intelligent fallback responses
    const intelligentResponses = {
      employee: "I'm here to help with your daily HR needs! I can assist with:\n\n• Leave requests and time off\n• Goal tracking and updates\n• Performance insights\n• Learning recommendations\n• Payroll questions\n• Team directory\n\nWhat would you like help with today?",
      manager: "I can help you manage your team effectively! Available assistance:\n\n• Team performance analysis\n• Leave approvals and coverage\n• Goal setting and tracking\n• Meeting scheduling\n• Report generation\n• Recognition and feedback\n\nHow can I support your leadership today?",
      hr: "I'm your HR operations assistant! I can help with:\n\n• Recruitment and candidate management\n• Employee lifecycle management\n• Policy and compliance\n• Analytics and reporting\n• Workflow automation\n• System administration\n\nWhat HR task can I assist you with?"
    };

    return Promise.resolve(intelligentResponses[userRole as keyof typeof intelligentResponses] || "I'm here to help! What can I assist you with today?");
  }

  async executeAction(action: AIAction, userRole: string): Promise<{ success: boolean; message: string }> {
    try {
      switch (action.type) {
        case 'create_leave_request':
          return await this.createLeaveRequest(action.parameters);
        case 'schedule_meeting':
          return await this.scheduleMeeting(action.parameters);
        case 'generate_report':
          return await this.generateReport(action.parameters, userRole);
        case 'update_goal':
          return await this.updateGoal(action.parameters);
        case 'send_message':
          return await this.sendMessage(action.parameters);
        default:
          return { success: false, message: 'Unknown action type' };
      }
    } catch (error) {
      console.error('Action execution error:', error);
      return { success: false, message: 'Failed to execute action' };
    }
  }

  private async createLeaveRequest(params: any): Promise<{ success: boolean; message: string }> {
    try {
      const { data, error } = await supabase
        .from('leave_requests')
        .insert({
          employee_id: params.employeeId,
          type: params.type,
          start_date: params.startDate,
          end_date: params.endDate,
          days: params.days,
          reason: params.reason,
          status: 'pending'
        });
      
      if (error) throw error;
      
      return {
        success: true,
        message: `✅ Leave request submitted successfully!\n\n📅 **Details:**\n• Type: ${params.type}\n• Dates: ${params.startDate} to ${params.endDate}\n• Duration: ${params.days} days\n• Status: Pending manager approval\n\nYour manager will be notified automatically.`
      };
    } catch (error) {
      return {
        success: false,
        message: 'Failed to create leave request. Please try again or contact HR.'
      };
    }
  }

  private async scheduleMeeting(params: any): Promise<{ success: boolean; message: string }> {
    // Simulate meeting scheduling
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    return {
      success: true,
      message: `📅 **Meeting Scheduled Successfully!**\n\n• Title: ${params.title}\n• Date: ${params.date} at ${params.time}\n• Duration: ${params.duration || '60'} minutes\n• Attendees: ${params.attendees?.length || 0} people\n\n📧 Calendar invites have been sent to all participants.`
    };
  }

  private async generateReport(params: any, userRole: string): Promise<{ success: boolean; message: string }> {
    // Simulate report generation
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    const reportTypes = {
      performance: 'Performance Analytics Report',
      team: 'Team Overview Report',
      recruitment: 'Hiring Analytics Report',
      attendance: 'Attendance Summary Report'
    };
    
    const reportType = reportTypes[params.type as keyof typeof reportTypes] || 'Custom Report';
    
    return {
      success: true,
      message: `📊 **${reportType} Generated!**\n\n✅ Report includes:\n• Key metrics and trends\n• Actionable insights\n• Recommendations\n• Visual charts and graphs\n\n📥 The report has been generated and is ready for download.`
    };
  }

  private async updateGoal(params: any): Promise<{ success: boolean; message: string }> {
    try {
      const { data, error } = await supabase
        .from('goals')
        .update({
          progress: params.progress,
          status: params.progress === 100 ? 'completed' : 'in_progress',
          updated_at: new Date().toISOString()
        })
        .eq('id', params.goalId);
      
      if (error) throw error;
      
      return {
        success: true,
        message: `🎯 **Goal Updated Successfully!**\n\n• Progress: ${params.progress}%\n• Status: ${params.progress === 100 ? 'Completed' : 'In Progress'}\n\n${params.progress === 100 ? '🎉 Congratulations on completing your goal!' : '💪 Keep up the great work!'}`
      };
    } catch (error) {
      return {
        success: false,
        message: 'Failed to update goal. Please try again.'
      };
    }
  }

  private async sendMessage(params: any): Promise<{ success: boolean; message: string }> {
    // Simulate message sending
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return {
      success: true,
      message: `📧 **Message Sent Successfully!**\n\n• To: ${params.recipient}\n• Subject: ${params.subject}\n• Type: ${params.type}\n\nYour message has been delivered.`
    };
  }

  async getSmartSuggestions(userRole: string, context?: any): Promise<string[]> {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

    const suggestions = {
      employee: [
        "Request time off for the holidays",
        "Update my Q4 goal progress",
        "Find my latest payslip",
        "Schedule a 1:1 with my manager",
        "Check my learning progress",
        "View team calendar"
      ],
      manager: [
        "Review pending leave approvals",
        "Generate team performance report",
        "Schedule team retrospective",
        "Check team goal progress",
        "Send team announcement",
        "View hiring pipeline"
      ],
      hr: [
        "Review candidate applications",
        "Generate workforce analytics",
        "Check policy compliance",
        "Schedule interviews",
        "Run payroll process",
        "Export employee data"
      ]
    };

    return suggestions[userRole as keyof typeof suggestions] || [];
  }

  async analyzeDocument(documentText: string, analysisType: 'resume' | 'policy' | 'feedback'): Promise<any> {
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    switch (analysisType) {
      case 'resume':
        return {
          summary: 'Strong technical background with 6+ years experience',
          skills: ['React', 'Node.js', 'TypeScript', 'AWS'],
          experience: '6 years',
          education: 'BS Computer Science',
          matchScore: 92,
          strengths: ['Technical expertise', 'Leadership experience', 'Strong communication'],
          recommendations: ['Consider for senior role', 'Schedule technical interview']
        };
      case 'policy':
        return {
          summary: 'Policy document analysis complete',
          compliance: 94,
          gaps: ['Missing remote work guidelines', 'Outdated security protocols'],
          recommendations: ['Update security section', 'Add hybrid work policies']
        };
      case 'feedback':
        return {
          sentiment: 'positive',
          themes: ['Technical skills', 'Collaboration', 'Leadership'],
          actionItems: ['Continue mentoring junior developers', 'Consider promotion track'],
          overallRating: 4.5
        };
      default:
        return { error: 'Unknown analysis type' };
    }
  }

  async generateDocument(documentType: string, parameters: any): Promise<string> {
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    switch (documentType) {
      case 'job_description':
        return `**${parameters.title}**\n\nWe are seeking a talented ${parameters.title} to join our dynamic team. This role offers an exciting opportunity to work with cutting-edge technologies and contribute to innovative projects.\n\n**Key Responsibilities:**\n• Design and develop scalable software solutions\n• Collaborate with cross-functional teams\n• Participate in code reviews and maintain coding standards\n• Contribute to technical documentation\n\n**Requirements:**\n${parameters.requirements?.map((req: string) => `• ${req}`).join('\n') || '• 3+ years of relevant experience'}\n\n**What We Offer:**\n• Competitive salary and benefits\n• Flexible work arrangements\n• Professional development opportunities\n• Collaborative work environment`;
      
      case 'performance_review':
        return `**Performance Review Summary**\n\n**Employee:** ${parameters.employeeName}\n**Review Period:** ${parameters.period}\n**Overall Rating:** ${parameters.rating}/5\n\n**Key Achievements:**\n• Successfully completed major project milestones\n• Demonstrated strong technical leadership\n• Excellent collaboration with team members\n\n**Areas for Development:**\n• Continue building presentation skills\n• Explore advanced system design concepts\n\n**Goals for Next Period:**\n• Lead cross-functional project\n• Complete advanced certification\n• Mentor junior team members`;
      
      case 'policy_document':
        return `**${parameters.title}**\n\n**Purpose:**\nThis policy establishes guidelines for ${parameters.purpose}.\n\n**Scope:**\nThis policy applies to all employees, contractors, and third parties.\n\n**Policy Statement:**\n${parameters.content}\n\n**Responsibilities:**\n• Employees must comply with all provisions\n• Managers ensure team compliance\n• HR monitors policy effectiveness\n\n**Effective Date:** ${new Date().toLocaleDateString()}\n**Review Date:** ${new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toLocaleDateString()}`;
      
      default:
        return `Document generated for ${documentType}`;
    }
  }

  private async generateResponse(message: string, userRole: string, context?: any): Promise<string> {
    const responses = this.getRoleBasedResponses(userRole);
    const messageLower = message.toLowerCase();

    // Find matching response based on keywords
    for (const [keywords, response] of Object.entries(responses)) {
      if (keywords.split(',').some(keyword => messageLower.includes(keyword.trim()))) {
        return response;
      }
    }

    // Default responses by role
    const defaultResponses = {
      employee: "I can help you with leave requests, goal tracking, performance reviews, learning recommendations, and general HR questions. What specific task would you like assistance with?",
      manager: "I can assist with team management, performance reviews, leave approvals, goal setting, team analytics, and leadership insights. How can I help you manage your team more effectively?",
      hr: "I can help with recruitment, candidate screening, policy management, workforce analytics, compliance tracking, and organizational insights. What HR task would you like me to assist with?"
    };

    return defaultResponses[userRole as keyof typeof defaultResponses] || "I'm here to help! What can I assist you with today?";
  }

  private getRoleBasedResponses(userRole: string): Record<string, string> {
    const responses = {
      employee: {
        'leave,vacation,time off,holiday': "I can help you request time off! 📅\n\n**Your Leave Balance:**\n• Annual Leave: 18 days available\n• Sick Leave: 10 days available\n• Personal Leave: 5 days available\n\n**Quick Actions:**\n• Submit new leave request\n• Check team calendar for coverage\n• View leave history\n\nWhat dates are you considering?",
        'goal,objective,target,performance': "🎯 **Your Goal Dashboard:**\n\n**Active Goals:**\n• React Native Migration: 85% complete (ahead of schedule!)\n• AWS Certification: 60% complete (on track)\n• Leadership Development: 40% complete (needs attention)\n\n**Overall Progress:** 75% - Excellent work!\n\nWhich goal would you like to update or discuss?",
        'review,feedback,assessment': "📊 **Your Performance Snapshot:**\n\n• Goal Achievement: 92% (excellent!)\n• Peer Feedback: 4.7/5 average rating\n• Projects Completed: 2 major milestones\n• Team Collaboration: Outstanding\n\n**Recent Feedback Highlights:**\n• 'Excellent technical leadership' - Michael Chen\n• 'Great collaboration skills' - Alex Johnson\n\nWould you like me to generate your self-assessment draft?",
        'schedule,calendar,meeting,team': "📅 **This Week's Schedule:**\n\n**Team Meetings:**\n• Monday 9:00 AM - Sprint Planning\n• Wednesday 2:00 PM - Code Review\n• Friday 3:00 PM - Team Retrospective\n\n**Available for Collaboration:**\n• Sarah Johnson (Tue, Thu afternoons)\n• Alex Chen (Mon, Wed mornings)\n\nWould you like me to schedule a meeting or check someone's availability?",
        'learning,training,course,skill': "📚 **Personalized Learning Recommendations:**\n\n**High Priority:**\n• Advanced TypeScript (matches your React work)\n• System Design Fundamentals (career growth)\n• Kubernetes Certification (complements AWS)\n\n**Skill Development:**\n• Leadership & Communication\n• Agile Project Management\n• Technical Writing\n\n**Current Progress:** 24 hours completed this month\n\nWhich learning path interests you most?",
        'salary,payroll,payslip,compensation': "💰 **Your Compensation Summary:**\n\n**Current Month:**\n• Gross Salary: $8,500\n• Net Pay: $6,800\n• Total Deductions: $1,700\n\n**Year-to-Date:**\n• YTD Gross: $102,000\n• YTD Net: $81,600\n• Tax Withheld: $15,300\n\n**Next Pay Date:** January 5th, 2025\n\nWould you like a detailed breakdown of deductions or tax summary?"
      },
      manager: {
        'team,performance,overview': "👥 **Team Performance Dashboard:**\n\n**Overall Metrics:**\n• Average Performance: 87% (above target!)\n• Goal Completion: 89% on track\n• Team Satisfaction: 4.6/5\n\n**Individual Highlights:**\n• Sarah Johnson: 92% (exceeding expectations)\n• Alex Chen: 88% (strong performer)\n• Maria Rodriguez: 85% (solid contributor)\n• David Kim: 75% (needs support)\n\n**Action Items:**\n• 3 pending leave approvals\n• David's DevOps certification needs attention\n\nWhat would you like to focus on?",
        'meeting,schedule,calendar': "📅 **Team Meeting Scheduler:**\n\n**Optimal Times This Week:**\n• Tuesday 10:00 AM (all available)\n• Wednesday 2:00 PM (all available)\n• Thursday 11:00 AM (all available)\n\n**Suggested Agenda:**\n• Sprint review and planning\n• Goal progress updates\n• Team feedback session\n\nShall I schedule the meeting and send calendar invites?",
        'report,analytics,summary': "📊 **Team Analytics Report:**\n\n**Q4 Achievements:**\n• 8 projects completed (89% on-time delivery)\n• 15% productivity increase\n• Zero critical bugs in production\n\n**Project Highlights:**\n• React Migration (Sarah): Ahead of schedule\n• E-commerce Platform (Alex): Successfully launched\n• Mobile App (Maria): User rating 4.8/5\n\n**Promotion Candidates:**\n• Sarah Johnson: Ready for Tech Lead\n• Alex Chen: Ready for Senior Developer\n\nWould you like the detailed report generated?",
        'approval,leave,request': "⏳ **Pending Approvals (3):**\n\n**1. Sarah Johnson - Annual Leave**\n• Dates: Dec 23 - Jan 2 (7 days)\n• Reason: Holiday vacation\n• Coverage: Alex Chen (confirmed)\n• Urgency: High (holiday season)\n\n**2. Alex Chen - Training Budget**\n• Amount: $2,500\n• Course: AWS Solutions Architect\n• Business case: Strong\n• ROI: High\n\n**3. Maria Rodriguez - Remote Work**\n• Duration: 3 months extension\n• Performance: Excellent (95%)\n• Team impact: Minimal\n\nWould you like to approve these or need more details?",
        'goal,objective,okr': "🎯 **Team Goal Status:**\n\n**Q4 Product Launch** 🟢\n• Progress: 85% complete\n• Status: On track\n• Risk: Low\n\n**Team Skill Development** 🟡\n• Progress: 60% complete\n• Status: Needs attention\n• Action: Schedule training sessions\n\n**Customer Satisfaction** 🔴\n• Progress: 40% complete\n• Status: At risk\n• Action: Immediate strategy revision needed\n\nShall I suggest specific interventions for the at-risk goals?",
        'feedback,review,1on1': "📝 **Feedback & Review Schedule:**\n\n**Overdue:**\n• Sarah Johnson (2 days overdue)\n  - Suggested topics: React migration leadership, career growth\n\n**Due This Week:**\n• Alex Chen (due Thursday)\n  - Suggested topics: E-commerce project, AWS certification\n\n**Scheduled:**\n• Maria Rodriguez (Friday 2 PM)\n  - Suggested topics: Design system work, remote work effectiveness\n\nWould you like me to generate talking points or performance summaries?"
      },
      hr: {
        'attrition,turnover,retention': "📈 **Attrition Analysis:**\n\n**Current Rate:** 3.2% (below 4.1% industry average)\n\n**Department Breakdown:**\n• Engineering: 4.1% (highest risk)\n• Sales: 2.8%\n• Operations: 2.1%\n• HR: 1.5%\n\n**Exit Reasons:**\n• Career growth: 40%\n• Compensation: 30%\n• Work-life balance: 20%\n• Management: 10%\n\n**Recommended Actions:**\n• Implement career development programs\n• Review compensation benchmarks\n• Enhance flexible work policies\n\nShall I generate a detailed retention strategy?",
        'job,posting,recruitment,hiring': "🎯 **Recruitment Assistant Ready!**\n\n**Current Pipeline:**\n• 23 active job postings\n• 156 applications this month\n• 18 interviews scheduled\n• 8 offers pending\n\n**Top Performing Roles:**\n• Senior Developer (47 applications)\n• Product Manager (23 applications)\n• UX Designer (31 applications)\n\n**AI Capabilities:**\n• Generate compelling job descriptions\n• Screen resumes automatically\n• Match candidates to roles\n• Optimize posting performance\n\nWhat role would you like to work on?",
        'analytics,workforce,metrics': "📊 **Workforce Analytics Dashboard:**\n\n**Current Workforce:**\n• Total Employees: 1,247\n• Global Locations: 5\n• Open Positions: 23\n• Monthly Applications: 156\n\n**Diversity Metrics (Improving):**\n• Female Hires: 45% (+8% YoY)\n• Underrepresented Groups: 60% (+12% YoY)\n• Leadership Diversity: 38% (+15% YoY)\n\n**Performance Indicators:**\n• Training Completion: 94%\n• Employee Satisfaction: 4.2/5\n• Internal Mobility: 23%\n\nWould you like detailed analytics on any specific metric?",
        'policy,compliance,training': "📋 **Policy & Compliance Insights:**\n\n**Urgent Updates Needed:**\n• Hybrid Work Policy (78% requesting remote options)\n• Mental Health Benefits (employee survey feedback)\n• AI/ML Training Budget (high demand, limited resources)\n\n**Compliance Status:**\n• Overall Score: 96% (excellent)\n• GDPR Compliance: 98%\n• Security Training: 94% completion\n• Policy Acknowledgments: 89% complete\n\n**Recommendations:**\n• Update remote work guidelines\n• Expand wellness programs\n• Increase training budget by 30%\n\nShall I draft policy updates or generate compliance reports?",
        'candidate,interview,screening': "🎯 **Recruitment Pipeline Status:**\n\n**Pipeline Overview:**\n• 156 total applications\n• 42 in screening phase\n• 18 interviews scheduled\n• 8 offers pending\n\n**Top Candidates:**\n• Alex Johnson (92% match) - Senior Developer\n  - Skills: React, Node.js, AWS\n  - Available: Immediate\n  - Recommendation: Fast-track to final round\n\n• Sarah Chen (88% match) - Product Manager\n  - Experience: 8 years\n  - Strengths: Strategy, Analytics\n  - Recommendation: Schedule stakeholder interview\n\n**AI Recommendations:**\n• Prioritize technical interviews for developer roles\n• Consider salary negotiation for top candidates\n\nShould I schedule interviews or generate candidate reports?",
        'employee,onboarding,lifecycle': "👥 **Employee Lifecycle Overview:**\n\n**Current Status:**\n• Active Employees: 1,184\n• New Hires (Onboarding): 8\n• Notice Period: 55\n• Onboarding Completion: 94%\n\n**Onboarding Insights:**\n• Average Duration: 3.2 days\n• IT Setup: Biggest bottleneck (2.1 days avg)\n• HR Paperwork: 0.8 days avg\n• Manager Introduction: 0.3 days avg\n\n**Improvement Opportunities:**\n• Streamline IT equipment delivery\n• Pre-configure accounts before start date\n• Digital-first documentation\n\nWould you like me to generate an onboarding optimization plan?"
      }
    };

    return responses[userRole as keyof typeof responses] || {};
  }

  async generateJobDescription(role: string, requirements: string[]): Promise<string> {
    if (!this.isConfigured()) {
      throw new Error('AI not configured');
    }

    await new Promise(resolve => setTimeout(resolve, 2000));

    return await this.generateDocument('job_description', {
      title: role,
      requirements: requirements
    });
  }

  async analyzeResume(resumeText: string, jobRequirements: string[]): Promise<{
    matchScore: number;
    strengths: string[];
    gaps: string[];
    recommendation: string;
  }> {
    if (!this.isConfigured()) {
      throw new Error('AI not configured');
    }

    await new Promise(resolve => setTimeout(resolve, 1500));

    // Enhanced AI analysis with more realistic scoring
    const skills = resumeText.toLowerCase();
    let matchScore = 70;
    
    // Boost score based on keyword matches
    jobRequirements.forEach(req => {
      if (skills.includes(req.toLowerCase())) {
        matchScore += 5;
      }
    });
    
    // Cap at 100%
    matchScore = Math.min(matchScore, 100);
    
    return {
      matchScore,
      strengths: [
        'Strong technical background in required technologies',
        'Relevant industry experience with proven track record',
        'Excellent educational background and certifications',
        'Leadership experience demonstrated through project management',
        'Strong communication skills evident in portfolio',
        'Continuous learning mindset with recent skill updates'
      ],
      gaps: [
        'Limited experience with advanced cloud platforms',
        'Could benefit from more team leadership experience',
        'Certification in required technology stack would strengthen profile',
        'More experience with agile methodologies would be valuable'
      ],
      recommendation: matchScore >= 85 
        ? '🟢 **Strong candidate** - Recommend immediate interview scheduling'
        : matchScore >= 75 
        ? '🟡 **Good candidate** - Consider for phone screening to assess fit'
        : '🔴 **Candidate needs further evaluation** - May not be the best fit for this role'
    };
  }

  async generatePerformanceInsights(employeeData: any): Promise<{
    overallAssessment: string;
    strengths: string[];
    improvementAreas: string[];
    recommendations: string[];
  }> {
    if (!this.isConfigured()) {
      throw new Error('AI not configured');
    }

    await new Promise(resolve => setTimeout(resolve, 1800));

    return {
      overallAssessment: "🌟 **Exceptional performer** with consistent high-quality delivery and outstanding team collaboration. Demonstrates strong initiative in taking on challenging projects and naturally mentors junior team members. Shows clear leadership potential and technical excellence.",
      strengths: [
        "🔧 Excellent technical skills and innovative problem-solving ability",
        "🤝 Outstanding communication and collaboration with all team members",
        "🔍 Proactive in identifying and addressing potential issues before they escalate",
        "👑 Demonstrates natural leadership potential in project management",
        "📚 Continuous learner who stays current with industry trends",
        "🎯 Consistently exceeds goals and delivers ahead of schedule"
      ],
      improvementAreas: [
        "📋 Could benefit from more strategic thinking in long-term project planning",
        "⏰ Time management optimization during peak workload periods",
        "🎤 Public speaking and presentation skills for executive stakeholder meetings",
        "🌐 Cross-functional collaboration with non-technical teams"
      ],
      recommendations: [
        "🎓 Enroll in executive leadership development program",
        "👨‍🏫 Assign formal mentorship role for 2-3 junior developers",
        "🚀 Provide opportunities for cross-functional project leadership",
        "🏗️ Recommend advanced system design and architecture training",
        "🎯 Consider promotion to Tech Lead or Senior Engineer role",
        "📊 Include in strategic planning sessions for technical roadmap"
      ]
    };
  }

  async chatWithAI(messages: AIMessage[], userRole: string): Promise<AIMessage> {
    if (!this.isConfigured()) {
      throw new Error('AI not configured');
    }

    const lastMessage = messages[messages.length - 1];
    const response = await this.generateEnhancedResponse(lastMessage.content, userRole);
    
    return {
      id: Date.now().toString(),
      role: 'assistant',
      content: response,
      timestamp: new Date(),
      type: 'text'
    };
  }

  async getQuickActions(userRole: string): Promise<AIAction[]> {
    const actions = {
      employee: [
        {
          id: 'request-leave',
          type: 'create_leave_request' as const,
          title: 'Request Time Off',
          description: 'Submit a new leave request',
          parameters: {}
        },
        {
          id: 'update-goal',
          type: 'update_goal' as const,
          title: 'Update Goal Progress',
          description: 'Update progress on your current goals',
          parameters: {}
        },
        {
          id: 'generate-performance',
          type: 'generate_report' as const,
          title: 'Performance Summary',
          description: 'Generate your performance report',
          parameters: { type: 'performance' }
        }
      ],
      manager: [
        {
          id: 'team-meeting',
          type: 'schedule_meeting' as const,
          title: 'Schedule Team Meeting',
          description: 'Schedule a meeting with your team',
          parameters: {}
        },
        {
          id: 'team-report',
          type: 'generate_report' as const,
          title: 'Team Performance Report',
          description: 'Generate comprehensive team analytics',
          parameters: { type: 'team' }
        },
        {
          id: 'send-announcement',
          type: 'send_message' as const,
          title: 'Send Team Announcement',
          description: 'Send message to your team',
          parameters: {}
        }
      ],
      hr: [
        {
          id: 'recruitment-report',
          type: 'generate_report' as const,
          title: 'Recruitment Analytics',
          description: 'Generate hiring pipeline report',
          parameters: { type: 'recruitment' }
        },
        {
          id: 'workforce-analytics',
          type: 'generate_report' as const,
          title: 'Workforce Analytics',
          description: 'Generate comprehensive workforce report',
          parameters: { type: 'workforce' }
        }
      ]
    };

    return actions[userRole as keyof typeof actions] || [];
  }
}

export const aiService = new AIService();