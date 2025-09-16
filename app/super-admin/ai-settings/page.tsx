'use client';

import { useState } from 'react';
import { SuperAdminLayout } from '@/components/layout/super-admin-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Bot, Brain, Zap, Settings, TrendingUp, 
  AlertTriangle, CheckCircle, Eye, Edit,
  Download, Upload, RefreshCw, Star,
  Shield, Globe, Activity, Award
} from 'lucide-react';
import { toast } from 'sonner';

export default function SuperAdminAISettingsPage() {
  const [activeTab, setActiveTab] = useState('models');

  const aiModels = [
    {
      id: 'gpt-4',
      name: 'GPT-4 Turbo',
      provider: 'OpenAI',
      type: 'Language Model',
      status: 'active',
      usage: 89,
      accuracy: 94,
      cost: 2340,
      requests: 45200,
      features: ['Resume Screening', 'Job Descriptions', 'Performance Insights']
    },
    {
      id: 'claude-3',
      name: 'Claude 3 Sonnet',
      provider: 'Anthropic',
      type: 'Language Model',
      status: 'active',
      usage: 67,
      accuracy: 91,
      cost: 1890,
      requests: 28900,
      features: ['Document Analysis', 'Policy Generation']
    },
    {
      id: 'gemini-pro',
      name: 'Gemini Pro',
      provider: 'Google',
      type: 'Multimodal',
      status: 'testing',
      usage: 23,
      accuracy: 87,
      cost: 456,
      requests: 5600,
      features: ['Data Analysis', 'Predictive Analytics']
    }
  ];

  const biasCheckers = [
    {
      id: 'gender-bias',
      name: 'Gender Bias Detection',
      description: 'Detect and prevent gender bias in job descriptions and evaluations',
      enabled: true,
      sensitivity: 85,
      flaggedItems: 23,
      category: 'Fairness'
    },
    {
      id: 'age-bias',
      name: 'Age Discrimination Check',
      description: 'Identify potential age-related bias in hiring and promotion decisions',
      enabled: true,
      sensitivity: 90,
      flaggedItems: 12,
      category: 'Fairness'
    },
    {
      id: 'racial-bias',
      name: 'Racial Bias Prevention',
      description: 'Monitor for racial bias in recruitment and performance assessments',
      enabled: true,
      sensitivity: 95,
      flaggedItems: 8,
      category: 'Fairness'
    },
    {
      id: 'language-bias',
      name: 'Language Bias Detection',
      description: 'Ensure inclusive language in all AI-generated content',
      enabled: true,
      sensitivity: 80,
      flaggedItems: 45,
      category: 'Inclusivity'
    }
  ];

  const documentSettings = [
    {
      type: 'Job Descriptions',
      summarization: 'detailed',
      tone: 'professional',
      length: 'medium',
      biasCheck: true,
      templates: 15
    },
    {
      type: 'Performance Reviews',
      summarization: 'comprehensive',
      tone: 'constructive',
      length: 'long',
      biasCheck: true,
      templates: 8
    },
    {
      type: 'Policy Documents',
      summarization: 'executive',
      tone: 'formal',
      length: 'short',
      biasCheck: true,
      templates: 12
    },
    {
      type: 'Training Materials',
      summarization: 'educational',
      tone: 'engaging',
      length: 'medium',
      biasCheck: false,
      templates: 6
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'testing': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'inactive': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const getProviderColor = (provider: string) => {
    switch (provider) {
      case 'OpenAI': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'Anthropic': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400';
      case 'Google': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const handleModelAction = (action: string, modelName: string) => {
    const actions = {
      'configure': () => toast.info(`Opening configuration for ${modelName}`),
      'test': () => toast.info(`Running performance test for ${modelName}`),
      'fine-tune': () => toast.info(`Starting fine-tuning process for ${modelName}`),
      'disable': () => toast.warning(`${modelName} has been disabled`),
      'view-metrics': () => toast.info(`Opening detailed metrics for ${modelName}`),
      'update-model': () => toast.info(`Updating ${modelName} to latest version`),
      'export-logs': () => toast.success(`${modelName} logs exported successfully`)
    };
    
    const actionFn = actions[action as keyof typeof actions];
    if (actionFn) actionFn();
  };

  const handleBiasAction = (action: string, checkerName: string) => {
    const actions = {
      'configure': () => toast.info(`Configuring bias checker: ${checkerName}`),
      'test': () => toast.info(`Testing bias detection for: ${checkerName}`),
      'view-flagged': () => toast.info(`Viewing flagged items for: ${checkerName}`),
      'export-report': () => toast.success(`Bias analysis report exported for: ${checkerName}`),
      'update-rules': () => toast.info(`Updating bias detection rules for: ${checkerName}`)
    };
    
    const actionFn = actions[action as keyof typeof actions];
    if (actionFn) actionFn();
  };

  return (
    <SuperAdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
              🤖 AI Settings & Configuration
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Model configurations, fine-tuning, bias checker rules, and document preferences
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button className="bg-gradient-to-r from-blue-600 to-teal-600">
              <Brain className="w-4 h-4 mr-2" />
              AI Performance Report
            </Button>
            <Button variant="outline">
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh Models
            </Button>
          </div>
        </div>

        {/* AI Overview Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Active Models</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">
                    {aiModels.filter(m => m.status === 'active').length}
                  </p>
                  <p className="text-sm text-green-600 mt-1">Operational</p>
                </div>
                <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full">
                  <Bot className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Monthly Requests</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">79.7K</p>
                  <p className="text-sm text-purple-600 mt-1">+28% vs last month</p>
                </div>
                <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-full">
                  <TrendingUp className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Avg Accuracy</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">91%</p>
                  <p className="text-sm text-green-600 mt-1">Across all models</p>
                </div>
                <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-full">
                  <Star className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Monthly Cost</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">$4.7K</p>
                  <p className="text-sm text-orange-600 mt-1">API usage</p>
                </div>
                <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-full">
                  <Zap className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="models">AI Models</TabsTrigger>
            <TabsTrigger value="bias-checker">Bias Checker</TabsTrigger>
            <TabsTrigger value="document-settings">Document Settings</TabsTrigger>
            <TabsTrigger value="fine-tuning">Fine-tuning</TabsTrigger>
          </TabsList>

          {/* AI Models Tab */}
          <TabsContent value="models" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">AI Model Configuration</CardTitle>
                <CardDescription>Manage AI models, providers, and performance settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {aiModels.map((model) => (
                  <div key={model.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start space-x-4">
                        <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                          <Brain className="w-6 h-6 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{model.name}</h3>
                            <Badge className={getProviderColor(model.provider)}>{model.provider}</Badge>
                            <Badge className={getStatusColor(model.status)}>
                              {model.status.charAt(0).toUpperCase() + model.status.slice(1)}
                            </Badge>
                          </div>
                          <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">{model.type}</p>
                          <div className="flex flex-wrap gap-2">
                            {model.features.map((feature, idx) => (
                              <Badge key={idx} variant="outline" className="text-xs">
                                {feature}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                      <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Usage</p>
                        <p className="text-lg font-bold text-blue-600">{model.usage}%</p>
                      </div>
                      <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Accuracy</p>
                        <p className="text-lg font-bold text-green-600">{model.accuracy}%</p>
                      </div>
                      <div className="text-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Requests</p>
                        <p className="text-lg font-bold text-purple-600">{model.requests.toLocaleString()}</p>
                      </div>
                      <div className="text-center p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Cost</p>
                        <p className="text-lg font-bold text-orange-600">${model.cost}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-end space-x-2 pt-3 border-t border-slate-200 dark:border-slate-700">
                      <Button variant="outline" size="sm" onClick={() => handleModelAction('view-metrics', model.name)}>
                        <Eye className="w-4 h-4 mr-1" />
                        Metrics
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleModelAction('test', model.name)}>
                        <Activity className="w-4 h-4 mr-1" />
                        Test
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleModelAction('configure', model.name)}>
                        <Settings className="w-4 h-4 mr-1" />
                        Configure
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Bias Checker Tab */}
          <TabsContent value="bias-checker" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">AI Bias Detection & Prevention</CardTitle>
                <CardDescription>Configure bias detection rules and sensitivity settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {biasCheckers.map((checker) => (
                  <div key={checker.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start space-x-4">
                        <div className="p-3 bg-red-100 dark:bg-red-900/20 rounded-lg">
                          <Shield className="w-6 h-6 text-red-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{checker.name}</h3>
                            <Badge variant="outline">{checker.category}</Badge>
                          </div>
                          <p className="text-sm text-slate-600 dark:text-slate-400">{checker.description}</p>
                        </div>
                      </div>
                      <Switch 
                        checked={checker.enabled}
                        onCheckedChange={(checked) => toast.success(`${checked ? 'Enabled' : 'Disabled'} ${checker.name}`)}
                      />
                    </div>

                    {checker.enabled && (
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <Label>Sensitivity Level</Label>
                            <span className="text-sm font-medium text-slate-900 dark:text-white">{checker.sensitivity}%</span>
                          </div>
                          <Slider
                            value={[checker.sensitivity]}
                            max={100}
                            min={0}
                            step={5}
                            className="w-full"
                          />
                          <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400">
                            <span>Low Sensitivity</span>
                            <span>High Sensitivity</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-700">
                          <p className="text-sm text-slate-600 dark:text-slate-400">
                            {checker.flaggedItems} items flagged this month
                          </p>
                          <div className="flex items-center space-x-2">
                            <Button variant="outline" size="sm" onClick={() => handleBiasAction('view-flagged', checker.name)}>
                              <Eye className="w-4 h-4 mr-1" />
                              View Flagged
                            </Button>
                            <Button variant="outline" size="sm" onClick={() => handleBiasAction('configure', checker.name)}>
                              <Settings className="w-4 h-4 mr-1" />
                              Configure
                            </Button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Document Settings Tab */}
          <TabsContent value="document-settings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Document Summarization Preferences</CardTitle>
                <CardDescription>Configure AI document generation and summarization settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {documentSettings.map((setting, index) => (
                  <div key={index} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h4 className="font-semibold text-slate-900 dark:text-white">{setting.type}</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">{setting.templates} templates available</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline">{setting.summarization}</Badge>
                        {setting.biasCheck && (
                          <Badge className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                            Bias Check
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div>
                        <Label className="text-sm">Summarization Style</Label>
                        <Select defaultValue={setting.summarization}>
                          <SelectTrigger className="mt-1">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="detailed">Detailed</SelectItem>
                            <SelectItem value="comprehensive">Comprehensive</SelectItem>
                            <SelectItem value="executive">Executive</SelectItem>
                            <SelectItem value="educational">Educational</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className="text-sm">Tone</Label>
                        <Select defaultValue={setting.tone}>
                          <SelectTrigger className="mt-1">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="professional">Professional</SelectItem>
                            <SelectItem value="constructive">Constructive</SelectItem>
                            <SelectItem value="formal">Formal</SelectItem>
                            <SelectItem value="engaging">Engaging</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className="text-sm">Length</Label>
                        <Select defaultValue={setting.length}>
                          <SelectTrigger className="mt-1">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="short">Short</SelectItem>
                            <SelectItem value="medium">Medium</SelectItem>
                            <SelectItem value="long">Long</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-700">
                      <div className="flex items-center space-x-2">
                        <Switch checked={setting.biasCheck} />
                        <Label className="text-sm">Enable bias checking</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-1" />
                          Preview
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="w-4 h-4 mr-1" />
                          Edit Templates
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Fine-tuning Tab */}
          <TabsContent value="fine-tuning" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Model Fine-tuning</CardTitle>
                <CardDescription>Custom model training and optimization</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Brain className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Advanced AI Fine-tuning</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-4">
                    Custom model training, domain-specific optimization, and performance tuning tools.
                  </p>
                  <Button variant="outline">
                    <Upload className="w-4 h-4 mr-2" />
                    Start Fine-tuning Process
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </SuperAdminLayout>
  );
}