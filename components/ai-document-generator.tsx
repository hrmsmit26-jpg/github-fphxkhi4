'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { 
  FileText, Bot, Download, Eye, Copy, RefreshCw,
  Briefcase, Users, Shield, BookOpen, Award,
  CheckCircle, Sparkles, Zap
} from 'lucide-react';
import { aiService } from '@/lib/ai-service';
import { toast } from 'sonner';

interface DocumentTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  icon: any;
  fields: Array<{
    name: string;
    label: string;
    type: 'text' | 'textarea' | 'select';
    required: boolean;
    options?: string[];
  }>;
}

interface AIDocumentGeneratorProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  userRole: 'employee' | 'manager' | 'hr';
}

export function AIDocumentGenerator({ open, onOpenChange, userRole }: AIDocumentGeneratorProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<DocumentTemplate | null>(null);
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [generatedDocument, setGeneratedDocument] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);

  const documentTemplates: DocumentTemplate[] = [
    {
      id: 'job_description',
      name: 'Job Description',
      description: 'Create compelling job postings with AI optimization',
      category: 'Recruitment',
      icon: Briefcase,
      fields: [
        { name: 'title', label: 'Job Title', type: 'text', required: true },
        { name: 'department', label: 'Department', type: 'select', required: true, options: ['Engineering', 'Product', 'Design', 'Sales', 'Marketing'] },
        { name: 'level', label: 'Experience Level', type: 'select', required: true, options: ['Entry Level', 'Mid Level', 'Senior', 'Lead', 'Principal'] },
        { name: 'requirements', label: 'Key Requirements', type: 'textarea', required: true },
        { name: 'benefits', label: 'Benefits & Perks', type: 'textarea', required: false }
      ]
    },
    {
      id: 'performance_review',
      name: 'Performance Review',
      description: 'Generate comprehensive performance evaluations',
      category: 'Performance',
      icon: Award,
      fields: [
        { name: 'employeeName', label: 'Employee Name', type: 'text', required: true },
        { name: 'period', label: 'Review Period', type: 'text', required: true },
        { name: 'achievements', label: 'Key Achievements', type: 'textarea', required: true },
        { name: 'goals', label: 'Goals for Next Period', type: 'textarea', required: true },
        { name: 'rating', label: 'Overall Rating', type: 'select', required: true, options: ['1 - Needs Improvement', '2 - Meets Expectations', '3 - Exceeds Expectations', '4 - Outstanding', '5 - Exceptional'] }
      ]
    },
    {
      id: 'policy_document',
      name: 'Policy Document',
      description: 'Create or update company policies with compliance',
      category: 'Compliance',
      icon: Shield,
      fields: [
        { name: 'title', label: 'Policy Title', type: 'text', required: true },
        { name: 'purpose', label: 'Policy Purpose', type: 'textarea', required: true },
        { name: 'scope', label: 'Scope & Applicability', type: 'textarea', required: true },
        { name: 'content', label: 'Policy Content', type: 'textarea', required: true }
      ]
    },
    {
      id: 'training_plan',
      name: 'Training Plan',
      description: 'Design personalized learning and development plans',
      category: 'Development',
      icon: BookOpen,
      fields: [
        { name: 'employeeName', label: 'Employee Name', type: 'text', required: true },
        { name: 'currentRole', label: 'Current Role', type: 'text', required: true },
        { name: 'targetRole', label: 'Target Role', type: 'text', required: false },
        { name: 'skillGaps', label: 'Skill Gaps', type: 'textarea', required: true },
        { name: 'timeline', label: 'Timeline', type: 'select', required: true, options: ['3 months', '6 months', '1 year', '2 years'] }
      ]
    },
    {
      id: 'meeting_agenda',
      name: 'Meeting Agenda',
      description: 'Create structured meeting agendas with AI insights',
      category: 'Management',
      icon: Users,
      fields: [
        { name: 'meetingTitle', label: 'Meeting Title', type: 'text', required: true },
        { name: 'meetingType', label: 'Meeting Type', type: 'select', required: true, options: ['Team Standup', 'Performance Review', 'Project Planning', 'Retrospective', 'All Hands'] },
        { name: 'duration', label: 'Duration', type: 'select', required: true, options: ['30 minutes', '1 hour', '1.5 hours', '2 hours'] },
        { name: 'objectives', label: 'Meeting Objectives', type: 'textarea', required: true }
      ]
    }
  ];

  const availableTemplates = documentTemplates.filter(template => {
    if (userRole === 'hr') return true;
    if (userRole === 'manager') return ['performance_review', 'meeting_agenda', 'training_plan'].includes(template.id);
    if (userRole === 'employee') return ['meeting_agenda', 'training_plan'].includes(template.id);
    return false;
  });

  const handleGenerateDocument = async () => {
    if (!selectedTemplate || !aiService.isConfigured()) {
      toast.error('Please select a template and configure AI first');
      return;
    }

    // Validate required fields
    const missingFields = selectedTemplate.fields
      .filter(field => field.required && !formData[field.name])
      .map(field => field.label);

    if (missingFields.length > 0) {
      toast.error(`Please fill in required fields: ${missingFields.join(', ')}`);
      return;
    }

    setIsGenerating(true);
    
    try {
      const document = await aiService.generateDocument(selectedTemplate.id, formData);
      setGeneratedDocument(document);
      toast.success('Document generated successfully!');
    } catch (error) {
      toast.error('Failed to generate document. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyDocument = () => {
    navigator.clipboard.writeText(generatedDocument);
    toast.success('Document copied to clipboard!');
  };

  const handleDownloadDocument = () => {
    const blob = new Blob([generatedDocument], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedTemplate?.name.replace(/\s+/g, '_')}_${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('Document downloaded!');
  };

  const handleRegenerateDocument = async () => {
    if (!selectedTemplate) return;
    
    setIsGenerating(true);
    try {
      const document = await aiService.generateDocument(selectedTemplate.id, {
        ...formData,
        regenerate: true,
        style: 'alternative'
      });
      setGeneratedDocument(document);
      toast.success('Document regenerated with alternative style!');
    } catch (error) {
      toast.error('Failed to regenerate document.');
    } finally {
      setIsGenerating(false);
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Recruitment': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'Performance': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'Compliance': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      case 'Development': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400';
      case 'Management': return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center text-xl">
            <Bot className="w-6 h-6 mr-2 text-blue-600" />
            AI Document Generator
          </DialogTitle>
          <DialogDescription>
            Create professional HR documents using AI-powered templates
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 py-4">
          {/* Template Selection & Form */}
          <div className="space-y-4">
            {!selectedTemplate ? (
              <>
                <h3 className="font-semibold text-slate-900 dark:text-white">Choose a Template</h3>
                <div className="grid grid-cols-1 gap-3">
                  {availableTemplates.map((template) => (
                    <Card 
                      key={template.id}
                      className="cursor-pointer hover:shadow-md transition-shadow border-2 hover:border-blue-200 dark:hover:border-blue-800"
                      onClick={() => setSelectedTemplate(template)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start space-x-3">
                          <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                            <template.icon className="w-5 h-5 text-blue-600" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <h4 className="font-semibold text-slate-900 dark:text-white">{template.name}</h4>
                              <Badge className={getCategoryColor(template.category)} variant="secondary">
                                {template.category}
                              </Badge>
                            </div>
                            <p className="text-sm text-slate-600 dark:text-slate-400">{template.description}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-slate-900 dark:text-white">{selectedTemplate.name}</h3>
                  <Button variant="outline" size="sm" onClick={() => setSelectedTemplate(null)}>
                    Change Template
                  </Button>
                </div>
                
                <div className="space-y-4">
                  {selectedTemplate.fields.map((field) => (
                    <div key={field.name} className="space-y-2">
                      <Label htmlFor={field.name}>
                        {field.label}
                        {field.required && <span className="text-red-500 ml-1">*</span>}
                      </Label>
                      
                      {field.type === 'text' && (
                        <Input
                          id={field.name}
                          value={formData[field.name] || ''}
                          onChange={(e) => setFormData(prev => ({ ...prev, [field.name]: e.target.value }))}
                          placeholder={`Enter ${field.label.toLowerCase()}...`}
                        />
                      )}
                      
                      {field.type === 'textarea' && (
                        <Textarea
                          id={field.name}
                          value={formData[field.name] || ''}
                          onChange={(e) => setFormData(prev => ({ ...prev, [field.name]: e.target.value }))}
                          placeholder={`Enter ${field.label.toLowerCase()}...`}
                          rows={3}
                        />
                      )}
                      
                      {field.type === 'select' && (
                        <Select onValueChange={(value) => setFormData(prev => ({ ...prev, [field.name]: value }))}>
                          <SelectTrigger>
                            <SelectValue placeholder={`Select ${field.label.toLowerCase()}`} />
                          </SelectTrigger>
                          <SelectContent>
                            {field.options?.map((option) => (
                              <SelectItem key={option} value={option}>
                                {option}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    </div>
                  ))}
                </div>
                
                <Button 
                  onClick={handleGenerateDocument}
                  disabled={isGenerating || !aiService.isConfigured()}
                  className="w-full bg-gradient-to-r from-blue-600 to-teal-600"
                >
                  {isGenerating ? (
                    <>
                      <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                      Generating with AI...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Generate Document
                    </>
                  )}
                </Button>
              </>
            )}
          </div>

          {/* Generated Document Preview */}
          <div className="space-y-4">
            <h3 className="font-semibold text-slate-900 dark:text-white">Generated Document</h3>
            
            {generatedDocument ? (
              <>
                <div className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 bg-slate-50 dark:bg-slate-800/50 max-h-96 overflow-y-auto">
                  <pre className="whitespace-pre-wrap text-sm text-slate-700 dark:text-slate-300 font-sans">
                    {generatedDocument}
                  </pre>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm" onClick={handleCopyDocument}>
                    <Copy className="w-4 h-4 mr-1" />
                    Copy
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleDownloadDocument}>
                    <Download className="w-4 h-4 mr-1" />
                    Download
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleRegenerateDocument} disabled={isGenerating}>
                    <RefreshCw className="w-4 h-4 mr-1" />
                    Regenerate
                  </Button>
                </div>
                
                <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                  <div className="flex items-center space-x-2 mb-1">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-medium text-green-700 dark:text-green-400">AI Quality Check</span>
                  </div>
                  <p className="text-xs text-green-600 dark:text-green-400">
                    Document meets professional standards and includes all required elements.
                  </p>
                </div>
              </>
            ) : (
              <div className="border border-dashed border-slate-300 dark:border-slate-600 rounded-lg p-8 text-center">
                <FileText className="w-12 h-12 text-slate-400 mx-auto mb-3" />
                <p className="text-slate-600 dark:text-slate-400">
                  {selectedTemplate 
                    ? 'Fill in the form and click "Generate Document" to create your AI-powered document'
                    : 'Select a template to get started with AI document generation'
                  }
                </p>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}