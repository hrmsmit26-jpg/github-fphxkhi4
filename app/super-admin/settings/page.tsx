'use client';

import { useState } from 'react';
import { SuperAdminLayout } from '@/components/layout/super-admin-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Settings, Shield, Bell, Globe, Database, 
  Key, Lock, Mail, MessageSquare, Slack,
  Zap, Bot, Save, RefreshCw, AlertTriangle,
  CheckCircle, Eye, Edit, Plus
} from 'lucide-react';
import { toast } from 'sonner';

export default function SuperAdminSettingsPage() {
  const [settings, setSettings] = useState({
    authentication: {
      ssoEnabled: true,
      mfaRequired: true,
      passwordExpiry: 90,
      sessionTimeout: 30,
      maxLoginAttempts: 5
    },
    notifications: {
      emailEnabled: true,
      smsEnabled: false,
      slackEnabled: true,
      teamsEnabled: false,
      webhooksEnabled: true
    },
    system: {
      maintenanceMode: false,
      debugMode: false,
      apiRateLimit: 1000,
      maxFileSize: 50,
      backupFrequency: 'daily'
    }
  });

  const integrations = [
    {
      name: 'Slack',
      description: 'Team communication and notifications',
      status: 'connected',
      type: 'Communication',
      lastSync: '2024-12-20T10:30:00Z',
      icon: MessageSquare
    },
    {
      name: 'Microsoft Teams',
      description: 'Enterprise communication platform',
      status: 'disconnected',
      type: 'Communication',
      lastSync: null,
      icon: MessageSquare
    },
    {
      name: 'Workday',
      description: 'Payroll and financial management',
      status: 'connected',
      type: 'Payroll',
      lastSync: '2024-12-20T06:00:00Z',
      icon: Database
    },
    {
      name: 'BambooHR',
      description: 'HR information system',
      status: 'connected',
      type: 'HRIS',
      lastSync: '2024-12-20T08:15:00Z',
      icon: Database
    },
    {
      name: 'Greenhouse',
      description: 'Applicant tracking system',
      status: 'connected',
      type: 'ATS',
      lastSync: '2024-12-20T09:45:00Z',
      icon: Database
    },
    {
      name: 'Cornerstone OnDemand',
      description: 'Learning management system',
      status: 'disconnected',
      type: 'LMS',
      lastSync: null,
      icon: Database
    }
  ];

  const ssoProviders = [
    { name: 'Azure AD', status: 'active', users: 856 },
    { name: 'Google Workspace', status: 'active', users: 234 },
    { name: 'Okta', status: 'active', users: 157 },
    { name: 'SAML 2.0', status: 'inactive', users: 0 }
  ];

  const handleSaveSettings = () => {
    toast.success('System settings saved successfully');
  };

  const handleTestIntegration = (integrationName: string) => {
    toast.info(`Testing ${integrationName} connection...`);
    setTimeout(() => {
      toast.success(`${integrationName} connection test successful`);
    }, 2000);
  };

  const handleConfigureIntegration = (integrationName: string) => {
    toast.info(`Opening ${integrationName} configuration panel`);
  };

  const handleSystemAction = (action: string) => {
    const actions = {
      'restart-services': () => toast.warning('Restarting system services...'),
      'database-maintenance': () => toast.info('Database maintenance initiated'),
      'security-scan': () => toast.info('Security scan started'),
      'ai-model-update': () => toast.info('AI model update in progress'),
      'backup-now': () => toast.success('Manual backup initiated'),
      'clear-cache': () => toast.success('System cache cleared')
    };
    
    const actionFn = actions[action as keyof typeof actions];
    if (actionFn) actionFn();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'connected':
      case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'disconnected':
      case 'inactive': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      case 'warning': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Communication': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'Payroll': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'HRIS': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400';
      case 'ATS': return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400';
      case 'LMS': return 'bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-400';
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
              ⚙️ System Settings
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Configure authentication, notifications, integrations, and system-wide settings
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button 
              className="bg-gradient-to-r from-blue-600 to-teal-600"
              onClick={handleSaveSettings}
            >
              <Save className="w-4 h-4 mr-2" />
              Save All Settings
            </Button>
            <Button variant="outline">
              <Bot className="w-4 h-4 mr-2" />
              AI Config Assistant
            </Button>
          </div>
        </div>

        {/* Settings Tabs */}
        <Tabs defaultValue="authentication" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="authentication">Authentication</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="integrations">Integrations</TabsTrigger>
            <TabsTrigger value="system">System</TabsTrigger>
          </TabsList>

          {/* Authentication Tab */}
          <TabsContent value="authentication" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Shield className="w-5 h-5 mr-2" />
                    Authentication Settings
                  </CardTitle>
                  <CardDescription>Configure SSO, MFA, and security policies</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="sso-enabled">Single Sign-On (SSO)</Label>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Enable SSO for all organizations</p>
                    </div>
                    <Switch 
                      id="sso-enabled" 
                      checked={settings.authentication.ssoEnabled}
                      onCheckedChange={(checked) => 
                        setSettings(prev => ({
                          ...prev,
                          authentication: { ...prev.authentication, ssoEnabled: checked }
                        }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="mfa-required">Multi-Factor Authentication</Label>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Require MFA for all admin users</p>
                    </div>
                    <Switch 
                      id="mfa-required" 
                      checked={settings.authentication.mfaRequired}
                      onCheckedChange={(checked) => 
                        setSettings(prev => ({
                          ...prev,
                          authentication: { ...prev.authentication, mfaRequired: checked }
                        }))
                      }
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="password-expiry">Password Expiry (days)</Label>
                      <Input 
                        id="password-expiry" 
                        type="number" 
                        value={settings.authentication.passwordExpiry}
                        onChange={(e) => 
                          setSettings(prev => ({
                            ...prev,
                            authentication: { ...prev.authentication, passwordExpiry: parseInt(e.target.value) }
                          }))
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="session-timeout">Session Timeout (minutes)</Label>
                      <Input 
                        id="session-timeout" 
                        type="number" 
                        value={settings.authentication.sessionTimeout}
                        onChange={(e) => 
                          setSettings(prev => ({
                            ...prev,
                            authentication: { ...prev.authentication, sessionTimeout: parseInt(e.target.value) }
                          }))
                        }
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Key className="w-5 h-5 mr-2" />
                    SSO Providers
                  </CardTitle>
                  <CardDescription>Manage single sign-on integrations</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {ssoProviders.map((provider, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border border-slate-200 dark:border-slate-700 rounded-lg">
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white">{provider.name}</p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">{provider.users} users</p>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Badge className={getStatusColor(provider.status)}>
                          {provider.status}
                        </Badge>
                        <Button variant="outline" size="sm">
                          <Settings className="w-4 h-4 mr-1" />
                          Configure
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Bell className="w-5 h-5 mr-2" />
                  Notification Channels
                </CardTitle>
                <CardDescription>Configure system-wide notification preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-slate-900 dark:text-white">Communication Channels</h4>
                    {[
                      { key: 'emailEnabled', label: 'Email Notifications', description: 'Send notifications via email' },
                      { key: 'smsEnabled', label: 'SMS Notifications', description: 'Send critical alerts via SMS' },
                      { key: 'slackEnabled', label: 'Slack Integration', description: 'Send notifications to Slack channels' },
                      { key: 'teamsEnabled', label: 'Microsoft Teams', description: 'Send notifications to Teams channels' }
                    ].map((notification) => (
                      <div key={notification.key} className="flex items-center justify-between p-4 border border-slate-200 dark:border-slate-700 rounded-lg">
                        <div>
                          <Label htmlFor={notification.key}>{notification.label}</Label>
                          <p className="text-sm text-slate-600 dark:text-slate-400">{notification.description}</p>
                        </div>
                        <Switch 
                          id={notification.key}
                          checked={settings.notifications[notification.key as keyof typeof settings.notifications]}
                          onCheckedChange={(checked) => 
                            setSettings(prev => ({
                              ...prev,
                              notifications: { 
                                ...prev.notifications, 
                                [notification.key]: checked 
                              }
                            }))
                          }
                        />
                      </div>
                    ))}
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold text-slate-900 dark:text-white">Notification Rules</h4>
                    <div className="space-y-3">
                      {[
                        { rule: 'Critical System Alerts', channels: ['Email', 'SMS', 'Slack'], enabled: true },
                        { rule: 'User Registration', channels: ['Email'], enabled: true },
                        { rule: 'License Expiry', channels: ['Email', 'Slack'], enabled: true },
                        { rule: 'Security Events', channels: ['Email', 'SMS'], enabled: true },
                        { rule: 'System Maintenance', channels: ['Email', 'Slack', 'Teams'], enabled: false }
                      ].map((rule, index) => (
                        <div key={index} className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <p className="font-medium text-slate-900 dark:text-white">{rule.rule}</p>
                            <Switch checked={rule.enabled} />
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {rule.channels.map((channel, idx) => (
                              <Badge key={idx} variant="outline" className="text-xs">
                                {channel}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Integrations Tab */}
          <TabsContent value="integrations" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Zap className="w-5 h-5 mr-2" />
                  System Integrations
                </CardTitle>
                <CardDescription>Manage third-party integrations and API connections</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {integrations.map((integration, index) => (
                  <div key={index} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-4">
                        <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                          <integration.icon className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-slate-900 dark:text-white">{integration.name}</h4>
                          <p className="text-sm text-slate-600 dark:text-slate-400">{integration.description}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Badge className={getTypeColor(integration.type)}>{integration.type}</Badge>
                        <Badge className={getStatusColor(integration.status)}>
                          {integration.status}
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-700">
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        {integration.lastSync 
                          ? `Last sync: ${new Date(integration.lastSync).toLocaleString()}`
                          : 'Never synced'
                        }
                      </p>
                      <div className="flex items-center space-x-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleTestIntegration(integration.name)}
                        >
                          <RefreshCw className="w-4 h-4 mr-1" />
                          Test
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleConfigureIntegration(integration.name)}
                        >
                          <Settings className="w-4 h-4 mr-1" />
                          Configure
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* System Tab */}
          <TabsContent value="system" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Database className="w-5 h-5 mr-2" />
                    System Configuration
                  </CardTitle>
                  <CardDescription>Core system settings and performance tuning</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="maintenance-mode">Maintenance Mode</Label>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Enable system-wide maintenance mode</p>
                    </div>
                    <Switch 
                      id="maintenance-mode" 
                      checked={settings.system.maintenanceMode}
                      onCheckedChange={(checked) => 
                        setSettings(prev => ({
                          ...prev,
                          system: { ...prev.system, maintenanceMode: checked }
                        }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="debug-mode">Debug Mode</Label>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Enable detailed system logging</p>
                    </div>
                    <Switch 
                      id="debug-mode" 
                      checked={settings.system.debugMode}
                      onCheckedChange={(checked) => 
                        setSettings(prev => ({
                          ...prev,
                          system: { ...prev.system, debugMode: checked }
                        }))
                      }
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="api-rate-limit">API Rate Limit (req/min)</Label>
                      <Input 
                        id="api-rate-limit" 
                        type="number" 
                        value={settings.system.apiRateLimit}
                        onChange={(e) => 
                          setSettings(prev => ({
                            ...prev,
                            system: { ...prev.system, apiRateLimit: parseInt(e.target.value) }
                          }))
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="max-file-size">Max File Size (MB)</Label>
                      <Input 
                        id="max-file-size" 
                        type="number" 
                        value={settings.system.maxFileSize}
                        onChange={(e) => 
                          setSettings(prev => ({
                            ...prev,
                            system: { ...prev.system, maxFileSize: parseInt(e.target.value) }
                          }))
                        }
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="backup-frequency">Backup Frequency</Label>
                    <Select 
                      value={settings.system.backupFrequency}
                      onValueChange={(value) => 
                        setSettings(prev => ({
                          ...prev,
                          system: { ...prev.system, backupFrequency: value }
                        }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hourly">Hourly</SelectItem>
                        <SelectItem value="daily">Daily</SelectItem>
                        <SelectItem value="weekly">Weekly</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Globe className="w-5 h-5 mr-2" />
                    Global Settings
                  </CardTitle>
                  <CardDescription>System-wide defaults and configurations</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                      <div className="flex items-center space-x-2 mb-2">
                        <CheckCircle className="w-4 h-4 text-blue-600" />
                        <p className="font-medium text-slate-900 dark:text-white">System Status</p>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        All systems operational • 99.9% uptime • 120ms avg response time
                      </p>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-semibold text-slate-900 dark:text-white">Quick Actions</h4>
                      <div className="grid grid-cols-1 gap-2">
                        <Button variant="outline" className="justify-start">
                          <RefreshCw className="w-4 h-4 mr-2" />
                          Restart Services
                        </Button>
                        <Button variant="outline" className="justify-start">
                          <Database className="w-4 h-4 mr-2" />
                          Database Maintenance
                        </Button>
                        <Button variant="outline" className="justify-start">
                          <Shield className="w-4 h-4 mr-2" />
                          Security Scan
                        </Button>
                        <Button variant="outline" className="justify-start">
                          <Bot className="w-4 h-4 mr-2" />
                          AI Model Update
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </SuperAdminLayout>
  );
}