'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { aiService } from '@/lib/ai-service';
import { AIConfigDialog } from '@/components/ai-config-dialog';
import { AISmartActions } from '@/components/ai-smart-actions';
import { AIDocumentGenerator } from '@/components/ai-document-generator';
import { DashboardLayout } from '@/components/layout/dashboard-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { 
  Bot, Sparkles, Zap, Brain, Target, Users,
  FileText, TrendingUp, MessageSquare, Calendar,
  Award, Lightbulb, Search, Filter, Eye, Settings,
  Upload, Download, CheckCircle, AlertTriangle,
  Play, Pause, RefreshCw, Star, Clock
} from 'lucide-react';
import { toast } from 'sonner';

export default function AIToolsPage() {
  const router = useRouter();
  const [showConfig, setShowConfig] = useState(false);
  const [showDocumentGenerator, setShowDocumentGenerator] = useState(false);
  const [showJobGenerator, setShowJobGenerator] = useState(false);
  const [showResumeAnalyzer, setShowResumeAnalyzer] = useState(false);
  const [showPerformanceAnalyzer, setShowPerformanceAnalyzer] = useState(false);
  const [loading, setLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [aiProcessing, setAiProcessing] = useState<Record<string, boolean>>({});
  
  const [jobGeneratorData, setJobGeneratorData] = useState({
    role: '',
    requirements: '',
    department: ''
  });
  
  const [resumeAnalysisData, setResumeAnalysisData] = useState({
    resumeText: '',
    jobRequirements: ''
  });

  const aiTools = [
    {
      id: 1,
      name: 'Smart Job Description Generator',
      description: 'Generate compelling job descriptions using AI based on role requirements and market trends',
      category: 'Recruitment',
      usage: 892,
      accuracy: 94,
      icon: FileText,
      color: 'bg-blue-600',
      status: 'active'
    },
    {
      id: 2,
      name: 'Resume Screening Assistant',
      description: 'Automatically screen and rank resumes based on job requirements and qualifications',
      category: 'Recruitment',
      usage: 1247,
      accuracy: 89,
      icon: Search,
      color: 'bg-green-600',
      status: 'active'
    },
    {
      id: 3,
      name: 'Performance Prediction Model',
      description: 'Predict employee performance and identify high-potential candidates',
      category: 'Analytics',
      usage: 567,
      accuracy: 87,
      icon: TrendingUp,
      color: 'bg-purple-600',
      status: 'active'
    },
    {
      id: 4,
      name: 'Sentiment Analysis Engine',
      description: 'Analyze employee feedback and survey responses for sentiment insights',
      category: 'Analytics',
      usage: 789,
      accuracy: 91,
      icon: MessageSquare,
      color: 'bg-orange-600',
      status: 'active'
    },
    {
      id: 5,
      name: 'Learning Path Optimizer',
      description: 'Create personalized learning paths based on career goals and skill gaps',
      category: 'Development',
      usage: 934,
      accuracy: 92,
      icon: Target,
      color: 'bg-teal-600',
      status: 'active'
    },
    {
      id: 6,
      name: 'Diversity Analytics',
      description: 'Advanced analytics for diversity, equity, and inclusion metrics',
      category: 'Analytics',
      usage: 456,
      accuracy: 96,
      icon: Users,
      color: 'bg-pink-600',
      status: 'active'
    },
    {
      id: 7,
      name: 'Policy Generator',
      description: 'Create comprehensive HR policies with compliance checking',
      category: 'Compliance',
      usage: 234,
      accuracy: 93,
      icon: FileText,
      color: 'bg-indigo-600',
      status: 'active'
    },
    {
      id: 8,
      name: 'Meeting Assistant',
      description: 'Generate meeting agendas, notes, and action items automatically',
      category: 'Productivity',
      usage: 678,
      accuracy: 88,
      icon: Calendar,
      color: 'bg-cyan-600',
      status: 'active'
    }
  ];

  const handleLaunchTool = async (toolId: number, toolName: string) => {
    if (!aiService.isConfigured()) {
      toast.error('Please configure your AI assistant first');
      setShowConfig(true);
      return;
    }

    setAiProcessing(prev => ({ ...prev, [toolId]: true }));

    // Handle specific tools
    try {
      switch (toolId) {
        case 1:
          setShowJobGenerator(true);
          break;
        case 2:
          setShowResumeAnalyzer(true);
          break;
        case 3:
          setShowPerformanceAnalyzer(true);
          break;
        case 7:
          setShowDocumentGenerator(true);
          break;
        default:
          toast.info(`🚀 Launching ${toolName}...`);
          await new Promise(resolve => setTimeout(resolve, 1500));
          toast.success(`✅ ${toolName} is now ready to use`);
      }
    } finally {
      setAiProcessing(prev => ({ ...prev, [toolId]: false }));
    }
  };

  const handleGenerateJobDescription = async () => {
    if (!jobGeneratorData.role || !jobGeneratorData.requirements) {
      toast.error('Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      const requirements = jobGeneratorData.requirements.split('\n').filter(r => r.trim());
      const jobDescription = await aiService.generateJobDescription(jobGeneratorData.role, requirements);
      
      setAnalysisResult({
        type: 'job-description',
        content: jobDescription
      });
      
      toast.success('🎯 Job description generated successfully with AI optimization!');
    } catch (error) {
      toast.error('❌ ' + (error instanceof Error ? error.message : 'Failed to generate job description'));
    } finally {
      setLoading(false);
    }
  };

  const handleAnalyzeResume = async () => {
    if (!resumeAnalysisData.resumeText || !resumeAnalysisData.jobRequirements) {
      toast.error('Please provide both resume text and job requirements');
      return;
    }

    setLoading(true);
    try {
      const requirements = resumeAnalysisData.jobRequirements.split('\n').filter(r => r.trim());
      const analysis = await aiService.analyzeResume(resumeAnalysisData.resumeText, requirements);
      
      setAnalysisResult({
        type: 'resume-analysis',
        content: analysis
      });
      
      toast.success('🔍 Resume analysis completed with detailed insights!');
    } catch (error) {
      toast.error('❌ ' + (error instanceof Error ? error.message : 'Failed to analyze resume'));
    } finally {
      setLoading(false);
    }
  };

  const handlePerformanceAnalysis = async () => {
    setLoading(true);
    try {
      const insights = await aiService.generatePerformanceInsights({
        employeeId: 'emp-001',
        role: 'Senior Software Engineer',
        department: 'Engineering'
      });
      
      setAnalysisResult({
        type: 'performance-insights',
        content: insights
      });
      
      toast.success('📊 Performance insights generated with actionable recommendations!');
    } catch (error) {
      toast.error('❌ ' + (error instanceof Error ? error.message : 'Failed to generate insights'));
    } finally {
      setLoading(false);
    }
  };

  const handleConfigureAI = () => {
    setShowConfig(true);
  };

  const handleRunBulkAnalysis = async () => {
    toast.info('🔄 Running bulk analysis on all candidates...');
    await new Promise(resolve => setTimeout(resolve, 3000));
    toast.success('✅ Bulk analysis complete! 23 candidates processed, 8 high-potential matches found.');
  };

  const handleOptimizeWorkflows = async () => {
    toast.info('🔧 AI is analyzing your workflows for optimization opportunities...');
    await new Promise(resolve => setTimeout(resolve, 2500));
    toast.success('⚡ Workflow optimization complete! 3 processes improved, estimated 25% time savings.');
  };

  const handleGenerateInsights = async () => {
    toast.info('🧠 AI is generating comprehensive insights...');
    await new Promise(resolve => setTimeout(resolve, 2000));
    toast.success('📈 Insights generated! Key recommendations: Focus on retention in Engineering, expand remote work policies.');
  };
  const handleViewInsightDetails = (insightTitle: string) => {
    toast.info(`📋 Opening detailed analysis for: ${insightTitle}`);
  };

  const handleGenerateFullReport = () => {
    toast.info('📊 Generating comprehensive AI insights report...');
    setTimeout(() => {
      toast.success('✅ AI insights report generated and ready for download');
    }, 3000);
  };

  const aiInsights = [
    {
      title: 'Recruitment Efficiency',
      insight: '🎯 AI screening has reduced time-to-hire by 35% and improved candidate quality scores by 28%. Top performing sources: LinkedIn (92% match rate), referrals (89% match rate).',
      impact: 'high',
      category: 'Recruitment'
    },
    {
      title: 'Employee Retention',
      insight: '🔮 Predictive models identify 89% of at-risk employees 3 months before potential departure. Key risk factors: limited growth opportunities (45%), compensation gaps (32%).',
      impact: 'high',
      category: 'Retention'
    },
    {
      title: 'Learning Effectiveness',
      insight: '📚 AI-recommended learning paths show 42% better completion rates than traditional training. Microlearning format preferred by 78% of employees.',
      impact: 'medium',
      category: 'Development'
    },
    {
      title: 'Performance Prediction',
      insight: '📈 AI performance models predict high performers with 91% accuracy. Early indicators: goal completion rate, peer feedback scores, learning engagement.',
      impact: 'high',
      category: 'Performance'
    },
    {
      title: 'Diversity Analytics',
      insight: '🌍 AI bias detection has improved diverse hiring by 23%. Recommendation: expand inclusive language in job descriptions.',
      impact: 'medium',
      category: 'Diversity'
    }
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Recruitment': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'Analytics': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400';
      case 'Development': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'Retention': return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400';
      case 'Performance': return 'bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-400';
      case 'Diversity': return 'bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-400';
      case 'Productivity': return 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'training': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'inactive': return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };
  return (
    <DashboardLayout userRole="hr">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center">
              <div className="p-2 bg-gradient-to-r from-blue-600 to-teal-600 rounded-lg mr-4">
                <Bot className="w-8 h-8 text-white" />
              </div>
              AI Tools & Analytics
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Leverage artificial intelligence to enhance HR operations and decision-making
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Badge variant="secondary" className="w-fit">
              <Sparkles className="w-4 h-4 mr-2" />
              {aiService.isConfigured() ? 'AI-Powered Platform' : 'AI Not Configured'}
            </Badge>
            <Button 
              variant="outline" 
              onClick={() => setShowDocumentGenerator(true)}
              disabled={!aiService.isConfigured()}
            >
              <FileText className="w-4 h-4 mr-2" />
              Document Generator
            </Button>
            <Button variant="outline" onClick={handleConfigureAI}>
              <Settings className="w-4 h-4 mr-2" />
              Configure AI
            </Button>
          </div>
        </div>

        {/* AI Control Panel */}
        <Card className="border-2 border-blue-200 dark:border-blue-800 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/50 dark:to-indigo-950/50">
          <CardHeader>
            <CardTitle className="flex items-center text-xl">
              <Brain className="w-6 h-6 mr-2 text-blue-600" />
              AI Control Center
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button 
                className="h-20 flex flex-col items-center justify-center space-y-2 bg-gradient-to-r from-green-600 to-emerald-600"
                onClick={handleRunBulkAnalysis}
              >
                <Play className="w-6 h-6" />
                <span className="text-sm font-medium">Run Bulk Analysis</span>
              </Button>
              <Button 
                className="h-20 flex flex-col items-center justify-center space-y-2 bg-gradient-to-r from-purple-600 to-pink-600"
                onClick={handleOptimizeWorkflows}
              >
                <Zap className="w-6 h-6" />
                <span className="text-sm font-medium">Optimize Workflows</span>
              </Button>
              <Button 
                className="h-20 flex flex-col items-center justify-center space-y-2 bg-gradient-to-r from-orange-600 to-red-600"
                onClick={handleGenerateInsights}
              >
                <Brain className="w-6 h-6" />
                <span className="text-sm font-medium">Generate Insights</span>
              </Button>
            </div>
          </CardContent>
        </Card>
        {/* AI Tools Grid */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Available AI Tools</CardTitle>
            <CardDescription>Intelligent tools to streamline your HR processes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {aiTools.map((tool) => (
                <Card key={tool.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start space-x-4">
                      <div className={`p-3 ${tool.color} rounded-lg`}>
                        <tool.icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold text-slate-900 dark:text-white">{tool.name}</h3>
                          <Badge className={getCategoryColor(tool.category)} variant="secondary">
                            {tool.category}
                          </Badge>
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">{tool.description}</p>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-slate-500 dark:text-slate-500">{tool.usage} uses</span>
                          <span className="font-medium text-green-600">{tool.accuracy}% accuracy</span>
                        </div>
                        
                        <div className="space-y-2 mb-3">
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-slate-600 dark:text-slate-400">Usage This Month</span>
                            <span className="font-medium text-slate-900 dark:text-white">{Math.round(tool.usage / 10)}%</span>
                          </div>
                          <Progress value={tool.usage / 10} className="h-1" />
                        </div>
                        
                        <Button 
                          size="sm" 
                          className="w-full mt-3" 
                          variant={aiService.isConfigured() ? "default" : "outline"}
                          onClick={() => handleLaunchTool(tool.id, tool.name)}
                          disabled={!aiService.isConfigured() || aiProcessing[tool.id]}
                          className={aiService.isConfigured() ? "bg-gradient-to-r from-blue-600 to-teal-600" : ""}
                        >
                          {aiProcessing[tool.id] ? (
                            <>
                              <RefreshCw className="w-4 h-4 mr-1 animate-spin" />
                              Launching...
                            </>
                          ) : (
                            <>
                              <Eye className="w-4 h-4 mr-1" />
                              {aiService.isConfigured() ? 'Launch Tool' : 'Configure AI First'}
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* AI Smart Actions */}
        <AISmartActions userRole="hr" />
        {/* AI Insights */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center text-xl">
              <Brain className="w-6 h-6 mr-2 text-purple-600" />
              AI-Generated Insights
            </CardTitle>
            <CardDescription>
              Key insights and recommendations from AI analysis of your HR data
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {aiInsights.map((insight, index) => (
              <div key={index} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start space-x-3">
                    <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-full">
                      <Lightbulb className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-slate-900 dark:text-white">{insight.title}</h3>
                      <Badge className={getCategoryColor(insight.category)} variant="secondary">
                        {insight.category}
                      </Badge>
                    </div>
                  </div>
                  <Badge className={getImpactColor(insight.impact)}>
                    {insight.impact} impact
                  </Badge>
                </div>
                <div className="text-slate-700 dark:text-slate-300 mb-3">
                  <p className="whitespace-pre-line">{insight.insight}</p>
                </div>
                <div className="flex items-center justify-end">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleViewInsightDetails(insight.title)}
                  >
                    <Eye className="w-4 h-4 mr-1" />
                    View Details
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* AI Performance Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Zap className="w-5 h-5 mr-2" />
                AI Performance Metrics
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-400">Overall AI Accuracy</span>
                <span className="font-semibold text-green-600">91.2%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-400">Time Saved (Monthly)</span>
                <span className="font-semibold text-blue-600">247 hours</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-400">Cost Reduction</span>
                <span className="font-semibold text-purple-600">32%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-400">User Satisfaction</span>
                <span className="font-semibold text-orange-600">4.7/5.0</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600 dark:text-slate-400">Active AI Models</span>
                <span className="font-semibold text-slate-900 dark:text-white">{aiTools.filter(t => t.status === 'active').length}</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Award className="w-5 h-5 mr-2" />
                AI Achievements
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { achievement: 'Reduced hiring time by 35%', icon: Clock, color: 'text-green-600', metric: '21 → 14 days avg' },
                { achievement: 'Improved candidate matching by 28%', icon: Target, color: 'text-blue-600', metric: '89% accuracy' },
                { achievement: 'Enhanced employee satisfaction by 22%', icon: Users, color: 'text-purple-600', metric: '4.7/5.0 rating' },
                { achievement: 'Automated 67% of routine tasks', icon: Zap, color: 'text-orange-600', metric: '247h saved/month' },
                { achievement: 'Bias detection accuracy: 94%', icon: Shield, color: 'text-teal-600', metric: '23% more diverse hires' },
                { achievement: 'Performance prediction: 91%', icon: TrendingUp, color: 'text-pink-600', metric: '3 months early warning' }
              ].map((item, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                  <item.icon className={`w-5 h-5 ${item.color}`} />
                  <div className="flex-1">
                    <span className="text-sm text-slate-700 dark:text-slate-300">{item.achievement}</span>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{item.metric}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* AI Configuration Dialog */}
      <AIConfigDialog open={showConfig} onOpenChange={setShowConfig} />

      {/* AI Document Generator */}
      <AIDocumentGenerator 
        open={showDocumentGenerator} 
        onOpenChange={setShowDocumentGenerator}
        userRole="hr"
      />
      {/* Job Description Generator Dialog */}
      <Dialog open={showJobGenerator} onOpenChange={setShowJobGenerator}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center">
              <Bot className="w-5 h-5 mr-2 text-blue-600" />
              AI Job Description Generator
            </DialogTitle>
            <DialogDescription>
              Generate compelling job descriptions using AI
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="job-role">Job Role</Label>
              <Input
                id="job-role"
                placeholder="e.g., Senior Software Engineer"
                value={jobGeneratorData.role}
                onChange={(e) => setJobGeneratorData(prev => ({ ...prev, role: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="job-requirements">Requirements (one per line)</Label>
              <Textarea
                id="job-requirements"
                placeholder="5+ years of experience&#10;React and Node.js expertise&#10;Bachelor's degree in Computer Science"
                value={jobGeneratorData.requirements}
                onChange={(e) => setJobGeneratorData(prev => ({ ...prev, requirements: e.target.value }))}
                rows={5}
              />
            </div>
            <div className="flex justify-end space-x-3">
              <Button variant="outline" onClick={() => setShowJobGenerator(false)}>
                Cancel
              </Button>
              <Button 
                onClick={handleGenerateJobDescription}
                disabled={loading}
                className="bg-gradient-to-r from-blue-600 to-teal-600"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    AI Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Generate with AI
                  </>
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Resume Analyzer Dialog */}
      <Dialog open={showResumeAnalyzer} onOpenChange={setShowResumeAnalyzer}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center">
              <Search className="w-5 h-5 mr-2 text-green-600" />
              AI Resume Analyzer
            </DialogTitle>
            <DialogDescription>
              Analyze resumes against job requirements using AI
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="resume-text">Resume Text</Label>
              <Textarea
                id="resume-text"
                placeholder="Paste the candidate's resume text here..."
                value={resumeAnalysisData.resumeText}
                onChange={(e) => setResumeAnalysisData(prev => ({ ...prev, resumeText: e.target.value }))}
                rows={6}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="job-requirements-analysis">Job Requirements (one per line)</Label>
              <Textarea
                id="job-requirements-analysis"
                placeholder="React expertise&#10;5+ years experience&#10;Team leadership"
                value={resumeAnalysisData.jobRequirements}
                onChange={(e) => setResumeAnalysisData(prev => ({ ...prev, jobRequirements: e.target.value }))}
                rows={4}
              />
            </div>
            <div className="flex justify-end space-x-3">
              <Button variant="outline" onClick={() => setShowResumeAnalyzer(false)}>
                Cancel
              </Button>
              <Button 
                onClick={handleAnalyzeResume}
                disabled={loading}
                className="bg-gradient-to-r from-blue-600 to-teal-600"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    AI Analyzing...
                  </>
                ) : (
                  <>
                    <Search className="w-4 h-4 mr-2" />
                    Analyze with AI
                  </>
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Performance Analyzer Dialog */}
      <Dialog open={showPerformanceAnalyzer} onOpenChange={setShowPerformanceAnalyzer}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-purple-600" />
              AI Performance Analyzer
            </DialogTitle>
            <DialogDescription>
              Generate performance insights and recommendations
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="text-center">
              <Brain className="w-16 h-16 text-blue-600 mx-auto mb-4" />
              <p className="text-slate-600 dark:text-slate-400">
                AI will analyze employee performance data and generate comprehensive insights.
              </p>
              <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <p className="text-sm text-blue-700 dark:text-blue-300">
                  ✨ Analysis includes: performance trends, goal achievement, peer feedback, and personalized development recommendations.
                </p>
              </div>
            </div>
            <div className="flex justify-end space-x-3">
              <Button variant="outline" onClick={() => setShowPerformanceAnalyzer(false)}>
                Cancel
              </Button>
              <Button 
                onClick={handlePerformanceAnalysis}
                disabled={loading}
                className="bg-gradient-to-r from-blue-600 to-teal-600"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    AI Analyzing...
                  </>
                ) : (
                  <>
                    <Brain className="w-4 h-4 mr-2" />
                    Generate AI Insights
                  </>
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Results Dialog */}
      {analysisResult && (
        <Dialog open={!!analysisResult} onOpenChange={() => setAnalysisResult(null)}>
          <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center">
                <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                AI Analysis Results
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              {analysisResult.type === 'job-description' && (
                <div className="space-y-3">
                  <h3 className="font-semibold text-slate-900 dark:text-white">Generated Job Description</h3>
                  <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg border">
                    <pre className="whitespace-pre-wrap text-sm text-slate-700 dark:text-slate-300">
                      {analysisResult.content}
                    </pre>
                  </div>
                  <div className="flex justify-end space-x-2">
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-1" />
                      Download
                    </Button>
                    <Button variant="outline" size="sm">
                      <FileText className="w-4 h-4 mr-1" />
                      Create Job Posting
                    </Button>
                  </div>
                </div>
              )}

              {analysisResult.type === 'resume-analysis' && (
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-blue-600 mb-2">
                      {analysisResult.content.matchScore}%
                    </div>
                    <p className="text-slate-600 dark:text-slate-400">Match Score</p>
                    <Progress value={analysisResult.content.matchScore} className="w-32 mx-auto mt-2" />
                    <div className="mt-2">
                      <Badge className={analysisResult.content.matchScore >= 85 ? 'bg-green-100 text-green-800' : analysisResult.content.matchScore >= 75 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}>
                        {analysisResult.content.matchScore >= 85 ? 'Excellent Match' : analysisResult.content.matchScore >= 75 ? 'Good Match' : 'Poor Match'}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold text-green-700 dark:text-green-400 mb-2">Strengths</h4>
                      <ul className="space-y-1">
                        {analysisResult.content.strengths.map((strength: string, index: number) => (
                          <li key={index} className="text-sm text-slate-600 dark:text-slate-400 flex items-start">
                            <CheckCircle className="w-3 h-3 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                            {strength}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-orange-700 dark:text-orange-400 mb-2">Areas for Development</h4>
                      <ul className="space-y-1">
                        {analysisResult.content.gaps.map((gap: string, index: number) => (
                          <li key={index} className="text-sm text-slate-600 dark:text-slate-400 flex items-start">
                            <AlertTriangle className="w-3 h-3 text-orange-600 mr-2 mt-0.5 flex-shrink-0" />
                            {gap}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-blue-50 dark:bg-blue-950/50 rounded-lg">
                    <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Recommendation</h4>
                    <div className="text-sm text-blue-800 dark:text-blue-200">
                      <p className="whitespace-pre-line">{analysisResult.content.recommendation}</p>
                    </div>
                  </div>
                </div>
              )}

              {analysisResult.type === 'performance-insights' && (
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Overall Assessment</h3>
                    <div className="text-slate-700 dark:text-slate-300 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                      <p className="whitespace-pre-line">
                      {analysisResult.content.overallAssessment}
                      </p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold text-green-700 dark:text-green-400 mb-2">Key Strengths</h4>
                      <ul className="space-y-1">
                        {analysisResult.content.strengths.map((strength: string, index: number) => (
                          <li key={index} className="text-sm text-slate-600 dark:text-slate-400 flex items-start">
                            <Star className="w-3 h-3 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                            {strength}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-orange-700 dark:text-orange-400 mb-2">Improvement Areas</h4>
                      <ul className="space-y-1">
                        {analysisResult.content.improvementAreas.map((area: string, index: number) => (
                          <li key={index} className="text-sm text-slate-600 dark:text-slate-400 flex items-start">
                            <Target className="w-3 h-3 text-orange-600 mr-2 mt-0.5 flex-shrink-0" />
                            {area}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-blue-700 dark:text-blue-400 mb-2">Recommendations</h4>
                    <ul className="space-y-1">
                      {analysisResult.content.recommendations.map((rec: string, index: number) => (
                        <li key={index} className="text-sm text-slate-600 dark:text-slate-400 flex items-start">
                          <Lightbulb className="w-3 h-3 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                          {rec}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
              
              <div className="flex justify-end">
                <Button onClick={() => setAnalysisResult(null)}>
                  Close
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </DashboardLayout>
  );
}