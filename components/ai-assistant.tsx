'use client';

import { useState, useRef, useEffect } from 'react';
import { aiService, AIMessage } from '@/lib/ai-service';
import { AIConfigDialog } from '@/components/ai-config-dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Bot, Send, Mic, Paperclip, Sparkles, 
  User, MessageSquare, Lightbulb, Zap, Settings,
  FileText, Calendar, Users, TrendingUp, Plus,
  Target, Clock, Mail, Download, CheckCircle,
  Star, Award, Briefcase, BookOpen
} from 'lucide-react';

interface AIAssistantProps {
  userRole: 'employee' | 'manager' | 'hr';
  className?: string;
}

export function AIAssistant({ userRole, className = '' }: AIAssistantProps) {
  const [messages, setMessages] = useState<AIMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: aiService.isConfigured() 
        ? `Hi! I'm your intelligent HR assistant powered by advanced AI. I can help you with:\n\n${userRole === 'employee' ? '• Leave requests and time tracking\n• Goal updates and career planning\n• Performance insights and feedback\n• Learning recommendations\n• Payroll and benefits questions' : userRole === 'manager' ? '• Team performance analytics\n• Leave approvals and coverage planning\n• Meeting scheduling and coordination\n• Goal setting and tracking\n• Report generation and insights' : '• Recruitment and candidate management\n• Workforce analytics and reporting\n• Policy management and compliance\n• Employee lifecycle optimization\n• System administration support'}\n\nWhat can I help you with today?`
        : `Welcome! To unlock the full power of AI assistance, please configure your AI settings by clicking the settings button above.`,
      timestamp: new Date(),
      type: 'text'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showConfig, setShowConfig] = useState(false);
  const [showActionDialog, setShowActionDialog] = useState(false);
  const [selectedAction, setSelectedAction] = useState<any>(null);
  const [actionFormData, setActionFormData] = useState<Record<string, any>>({});
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const [suggestedActions, setSuggestedActions] = useState<any[]>([]);

  useEffect(() => {
    if (aiService.isConfigured()) {
      aiService.getQuickActions(userRole).then(setSuggestedActions);
    }
  }, [userRole]);

  const quickSuggestions = {
    employee: [
      { icon: Calendar, text: 'Request time off', query: 'I want to request time off for next week' },
      { icon: Target, text: 'Update goal progress', query: 'Help me update my goal progress' },
      { icon: FileText, text: 'Generate performance summary', query: 'Generate my performance summary for this quarter' },
      { icon: Users, text: 'Find team schedule', query: 'What does my team schedule look like this week?' },
      { icon: BookOpen, text: 'Learning recommendations', query: 'What courses should I take to advance my career?' },
      { icon: Star, text: 'Check my feedback', query: 'Show me my recent feedback and ratings' }
    ],
    manager: [
      { icon: Users, text: 'Team performance overview', query: 'Give me an overview of my team\'s performance' },
      { icon: Calendar, text: 'Schedule team meeting', query: 'Help me schedule a team meeting for next week' },
      { icon: FileText, text: 'Generate team report', query: 'Generate a comprehensive team performance report' },
      { icon: TrendingUp, text: 'Review pending approvals', query: 'Show me all pending approvals that need my attention' },
      { icon: Target, text: 'Team goal analysis', query: 'Analyze my team\'s goal progress and suggest improvements' },
      { icon: Award, text: 'Recognition suggestions', query: 'Who on my team deserves recognition this week?' }
    ],
    hr: [
      { icon: Users, text: 'Analyze attrition trends', query: 'Analyze current attrition trends and provide insights' },
      { icon: Briefcase, text: 'Generate job description', query: 'Help me create a job description for a new role' },
      { icon: TrendingUp, text: 'Workforce analytics', query: 'Show me key workforce analytics and trends' },
      { icon: Lightbulb, text: 'Policy recommendations', query: 'Suggest policy updates based on current trends' },
      { icon: CheckCircle, text: 'Compliance check', query: 'Run a compliance check and show me any issues' },
      { icon: Bot, text: 'AI recruitment insights', query: 'Give me AI insights on our recruitment performance' }
    ]
  };

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async (content: string) => {
    if (!content.trim() && !content) return;

    if (!aiService.isConfigured()) {
      toast.error('Please configure your AI assistant first to unlock intelligent features');
      setShowConfig(true);
      return;
    }

    const userMessage: AIMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: content,
      timestamp: new Date(),
      type: 'text'
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const aiResponse = await aiService.sendMessage(content, userRole, { messages });
      const assistantMessage: AIMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: aiResponse,
        timestamp: new Date(),
        type: 'text'
      };
      setMessages(prev => [...prev, assistantMessage]);
      
      // Check if response suggests an action
      if (aiResponse.includes('Would you like me to') || aiResponse.includes('Should I') || aiResponse.includes('Shall I')) {
        // Add action buttons to the message
        setTimeout(() => {
          setMessages(prev => prev.map(msg => 
            msg.id === assistantMessage.id 
              ? { ...msg, type: 'suggestion' }
              : msg
          ));
        }, 500);
      }
    } catch (error) {
      const errorMessage: AIMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: `I apologize, but I encountered an error: ${error instanceof Error ? error.message : 'Unknown error'}. Please check your AI configuration or try again.`,
        timestamp: new Date(),
        type: 'text'
      };
      setMessages(prev => [...prev, errorMessage]);
      console.error('AI assistant error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSuggestionClick = (query: string) => {
    handleSendMessage(query);
  };

  const handleQuickAction = async (action: any) => {
    setSelectedAction(action);
    setShowActionDialog(true);
  };

  const handleExecuteAction = async () => {
    if (!selectedAction) return;
    
    setIsLoading(true);
    try {
      const result = await aiService.executeAction(selectedAction, userRole);
      
      const actionMessage: AIMessage = {
        id: Date.now().toString(),
        role: 'assistant',
        content: result.message,
        timestamp: new Date(),
        type: result.success ? 'action' : 'text'
      };
      
      setMessages(prev => [...prev, actionMessage]);
      
      if (result.success) {
        toast.success('Action completed successfully!');
      } else {
        toast.error('Action failed. Please try again.');
      }
    } catch (error) {
      toast.error('Failed to execute action');
    } finally {
      setIsLoading(false);
      setShowActionDialog(false);
      setSelectedAction(null);
      setActionFormData({});
    }
  };

  const handleSmartAction = (actionType: string) => {
    const smartActions = {
      'approve-leave': () => {
        toast.success('Leave request approved automatically');
        handleSendMessage('I approved the leave request for Sarah Johnson');
      },
      'schedule-interview': () => {
        toast.success('Interview scheduled for top candidate');
        handleSendMessage('I scheduled an interview with Alex Johnson for tomorrow at 2 PM');
      },
      'generate-report': () => {
        toast.info('Generating comprehensive report...');
        setTimeout(() => {
          toast.success('Report generated and ready for download');
          handleSendMessage('I\'ve generated your requested report with all key metrics and insights');
        }, 2000);
      },
      'send-reminder': () => {
        toast.success('Reminder sent to team members');
        handleSendMessage('I sent reminders to all team members about the upcoming deadline');
      }
    };
    
    const action = smartActions[actionType as keyof typeof smartActions];
    if (action) action();
  };

  const handleConfigureAI = () => {
    setShowConfig(true);
  };

  const handleVoiceInput = () => {
    toast.info('Voice input feature coming soon!');
  };

  const handleFileAttachment = () => {
    toast.info('File attachment feature coming soon!');
  };

  const renderActionButtons = (message: AIMessage) => {
    if (message.type !== 'suggestion') return null;
    
    const content = message.content.toLowerCase();
    const buttons = [];
    
    if (content.includes('leave request') || content.includes('time off')) {
      buttons.push(
        <Button key="leave" size="sm" variant="outline" onClick={() => handleSmartAction('approve-leave')}>
          <CheckCircle className="w-3 h-3 mr-1" />
          Quick Approve
        </Button>
      );
    }
    
    if (content.includes('interview') || content.includes('schedule')) {
      buttons.push(
        <Button key="interview" size="sm" variant="outline" onClick={() => handleSmartAction('schedule-interview')}>
          <Calendar className="w-3 h-3 mr-1" />
          Schedule Now
        </Button>
      );
    }
    
    if (content.includes('report') || content.includes('generate')) {
      buttons.push(
        <Button key="report" size="sm" variant="outline" onClick={() => handleSmartAction('generate-report')}>
          <FileText className="w-3 h-3 mr-1" />
          Generate Report
        </Button>
      );
    }
    
    if (content.includes('reminder') || content.includes('notify')) {
      buttons.push(
        <Button key="reminder" size="sm" variant="outline" onClick={() => handleSmartAction('send-reminder')}>
          <Mail className="w-3 h-3 mr-1" />
          Send Reminder
        </Button>
      );
    }
    
    return buttons.length > 0 ? (
      <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-slate-200 dark:border-slate-700">
        {buttons}
      </div>
    ) : null;
  };
  return (
    <>
      <Card className={`flex flex-col h-96 ${className}`}>
        <CardHeader className="pb-6">
          <CardTitle className="flex items-center justify-between text-lg">
            <div className="flex items-center">
              <div className="p-2 bg-gradient-to-r from-blue-600 to-teal-600 rounded-full mr-3">
                <Bot className="w-5 h-5 text-white" />
              </div>
              AI HR Assistant
              <Badge variant="secondary" className="ml-2">
                <Sparkles className="w-3 h-3 mr-1" />
                {aiService.isConfigured() ? 'AI-Powered' : 'Not Configured'}
              </Badge>
            </div>
            <Button variant="ghost" size="sm" onClick={handleConfigureAI}>
              <Settings className="w-4 h-4" />
            </Button>
          </CardTitle>
        </CardHeader>
      
        <CardContent className="flex-1 flex flex-col space-y-4 p-4">
          {/* Configuration Alert */}
          {!aiService.isConfigured() && (
            <Alert>
              <Settings className="h-4 w-4" />
              <AlertDescription>
                Configure your AI assistant to start using intelligent HR features.
                <Button variant="link" className="p-0 h-auto ml-1" onClick={handleConfigureAI}>
                  Set up now
                </Button>
              </AlertDescription>
            </Alert>
          )}

          {/* Messages */}
          <ScrollArea ref={scrollAreaRef} className="flex-1 pr-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div key={message.id}>
                  <div
                  key={message.id}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg p-3 ${
                      message.role === 'user'
                        ? 'bg-blue-600 text-white'
                        : message.type === 'action' 
                          ? 'bg-green-100 dark:bg-green-900/30 text-slate-900 dark:text-white border border-green-200 dark:border-green-800'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white'
                    }`}
                  >
                    <div className="flex items-start space-x-2">
                      {message.role === 'assistant' && (
                        <Bot className={`w-4 h-4 mt-0.5 flex-shrink-0 ${message.type === 'action' ? 'text-green-600' : ''}`} />
                      )}
                      {message.role === 'user' && (
                        <User className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      )}
                      <div className="flex-1">
                        <p className="text-sm leading-relaxed whitespace-pre-line">{message.content}</p>
                        {message.type === 'action' && (
                          <div className="mt-2 flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span className="text-xs text-green-700 dark:text-green-400 font-medium">Action Completed</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  </div>
                  {renderActionButtons(message)}
                </div>
              ))}
            
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-slate-100 dark:bg-slate-800 rounded-lg p-3">
                    <div className="flex items-center space-x-2">
                      <Bot className="w-4 h-4" />
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse"></div>
                        <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          {/* Suggested Actions */}
          {messages.length <= 2 && aiService.isConfigured() && (
            <div className="space-y-2">
              <p className="text-sm text-slate-600 dark:text-slate-400">Quick suggestions:</p>
              <div className="grid grid-cols-1 gap-2">
                {quickSuggestions[userRole].slice(0, 4).map((suggestion, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    className="justify-start h-auto p-2 text-xs hover:bg-blue-50 dark:hover:bg-blue-900/20"
                    onClick={() => handleSuggestionClick(suggestion.query)}
                  >
                    <suggestion.icon className="w-3 h-3 mr-1" />
                    {suggestion.text}
                  </Button>
                ))}
              </div>
              
              {/* Quick Actions */}
              {suggestedActions.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-700">
                  <p className="text-sm text-slate-600 dark:text-slate-400">Smart actions:</p>
                  <div className="grid grid-cols-1 gap-2">
                    {suggestedActions.slice(0, 3).map((action, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        size="sm"
                        className="justify-start h-auto p-2 text-xs bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 border-purple-200 dark:border-purple-800"
                        onClick={() => handleQuickAction(action)}
                      >
                        <Zap className="w-3 h-3 mr-1 text-purple-600" />
                        {action.title}
                      </Button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Input */}
          <div className="flex items-center space-x-2">
            <div className="flex-1 relative">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={aiService.isConfigured() ? "Ask me anything about HR, goals, team management..." : "Configure AI to unlock intelligent assistance..."}
                className="pr-20"
                disabled={!aiService.isConfigured()}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage(input);
                  }
                }}
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex space-x-1">
                <Button variant="ghost" size="sm" className="p-1 h-6 w-6" onClick={handleFileAttachment}>
                  <Paperclip className="w-3 h-3" />
                </Button>
                <Button variant="ghost" size="sm" className="p-1 h-6 w-6" onClick={handleVoiceInput}>
                  <Mic className="w-3 h-3" />
                </Button>
              </div>
            </div>
            <Button 
              onClick={() => handleSendMessage(input)}
              disabled={!input.trim() || isLoading || !aiService.isConfigured()}
              size="sm"
              className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      <AIConfigDialog open={showConfig} onOpenChange={setShowConfig} />
      
      {/* Smart Action Dialog */}
      <Dialog open={showActionDialog} onOpenChange={setShowActionDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center">
              <Zap className="w-5 h-5 mr-2 text-purple-600" />
              {selectedAction?.title}
            </DialogTitle>
            <DialogDescription>
              {selectedAction?.description}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            {selectedAction?.type === 'create_leave_request' && (
              <>
                <div className="space-y-2">
                  <Label>Leave Type</Label>
                  <Select onValueChange={(value) => setActionFormData(prev => ({ ...prev, type: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select leave type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="annual">Annual Leave</SelectItem>
                      <SelectItem value="sick">Sick Leave</SelectItem>
                      <SelectItem value="personal">Personal Leave</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label>Start Date</Label>
                    <Input 
                      type="date" 
                      onChange={(e) => setActionFormData(prev => ({ ...prev, startDate: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>End Date</Label>
                    <Input 
                      type="date" 
                      onChange={(e) => setActionFormData(prev => ({ ...prev, endDate: e.target.value }))}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Reason (Optional)</Label>
                  <Textarea 
                    placeholder="Brief reason for leave..."
                    onChange={(e) => setActionFormData(prev => ({ ...prev, reason: e.target.value }))}
                  />
                </div>
              </>
            )}
            
            {selectedAction?.type === 'schedule_meeting' && (
              <>
                <div className="space-y-2">
                  <Label>Meeting Title</Label>
                  <Input 
                    placeholder="e.g., Team Standup"
                    onChange={(e) => setActionFormData(prev => ({ ...prev, title: e.target.value }))}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label>Date</Label>
                    <Input 
                      type="date" 
                      onChange={(e) => setActionFormData(prev => ({ ...prev, date: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Time</Label>
                    <Input 
                      type="time" 
                      onChange={(e) => setActionFormData(prev => ({ ...prev, time: e.target.value }))}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Duration (minutes)</Label>
                  <Select onValueChange={(value) => setActionFormData(prev => ({ ...prev, duration: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select duration" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="30">30 minutes</SelectItem>
                      <SelectItem value="60">1 hour</SelectItem>
                      <SelectItem value="90">1.5 hours</SelectItem>
                      <SelectItem value="120">2 hours</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </>
            )}
            
            <div className="flex justify-end space-x-3">
              <Button variant="outline" onClick={() => setShowActionDialog(false)}>
                Cancel
              </Button>
              <Button 
                onClick={handleExecuteAction}
                disabled={isLoading}
                className="bg-gradient-to-r from-purple-600 to-blue-600"
              >
                {isLoading ? 'Executing...' : 'Execute Action'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}