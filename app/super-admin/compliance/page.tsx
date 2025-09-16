'use client';

import { useState } from 'react';
import { SuperAdminLayout } from '@/components/layout/super-admin-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Shield, FileText, AlertTriangle, CheckCircle,
  Lock, Globe, Eye, Download, Settings,
  Database, Key, Gavel, Award, Bot,
  Clock, Users, TrendingUp, Activity
} from 'lucide-react';
import { toast } from 'sonner';

export default function SuperAdminCompliancePage() {
  const [activeTab, setActiveTab] = useState('policies');

  const complianceMetrics = {
    overallScore: 96,
    policiesActive: 25,
    auditsPassed: 12,
    riskAlerts: 3
  };

  const policies = [
    {
      id: 1,
      name: 'Data Protection Policy (GDPR)',
      category: 'Data Privacy',
      status: 'active',
      compliance: 98,
      organizations: 15,
      lastUpdated: '2024-11-15',
      nextReview: '2025-11-15',
      mandatory: true
    },
    {
      id: 2,
      name: 'HIPAA Compliance Framework',
      category: 'Healthcare',
      status: 'active',
      compliance: 94,
      organizations: 3,
      lastUpdated: '2024-10-20',
      nextReview: '2025-04-20',
      mandatory: true
    },
    {
      id: 3,
      name: 'SOC 2 Type II Controls',
      category: 'Security',
      status: 'active',
      compliance: 97,
      organizations: 15,
      lastUpdated: '2024-09-30',
      nextReview: '2025-03-30',
      mandatory: true
    },
    {
      id: 4,
      name: 'ISO 27001 Information Security',
      category: 'Security',
      status: 'under-review',
      compliance: 89,
      organizations: 8,
      lastUpdated: '2024-08-15',
      nextReview: '2025-02-15',
      mandatory: false
    }
  ];

  const auditLogs = [
    {
      id: 1,
      action: 'User Role Modified',
      user: 'Super Admin',
      target: 'emily.rodriguez@techcorp.com',
      timestamp: '2024-12-20T10:30:00Z',
      severity: 'medium',
      details: 'Role changed from HR Manager to HR Director'
    },
    {
      id: 2,
      action: 'Data Export',
      user: 'HR Admin',
      target: 'Employee Database',
      timestamp: '2024-12-20T09:15:00Z',
      severity: 'high',
      details: 'Exported 1,247 employee records for compliance audit'
    },
    {
      id: 3,
      action: 'System Configuration Change',
      user: 'Super Admin',
      target: 'Authentication Settings',
      timestamp: '2024-12-19T16:45:00Z',
      severity: 'high',
      details: 'Enabled MFA requirement for all admin users'
    },
    {
      id: 4,
      action: 'Policy Acknowledgment',
      user: 'System',
      target: 'Data Protection Policy',
      timestamp: '2024-12-19T14:20:00Z',
      severity: 'low',
      details: '156 employees acknowledged updated policy'
    }
  ];

  const riskAlerts = [
    {
      id: 1,
      title: 'Expired SSL Certificate',
      description: 'SSL certificate for api.hrms.com expires in 7 days',
      severity: 'high',
      category: 'Security',
      dueDate: '2024-12-27',
      assignedTo: 'DevOps Team'
    },
    {
      id: 2,
      title: 'GDPR Data Retention Review',
      description: 'Annual review of data retention policies required',
      severity: 'medium',
      category: 'Data Privacy',
      dueDate: '2024-12-31',
      assignedTo: 'Legal Team'
    },
    {
      id: 3,
      title: 'Access Review Overdue',
      description: 'Quarterly access review for privileged accounts',
      severity: 'medium',
      category: 'Access Control',
      dueDate: '2024-12-25',
      assignedTo: 'Security Team'
    }
  ];

  const dataProtection = [
    {
      framework: 'GDPR',
      regions: ['EU', 'UK'],
      status: 'compliant',
      score: 98,
      lastAudit: '2024-11-15'
    },
    {
      framework: 'CCPA',
      regions: ['California, US'],
      status: 'compliant',
      score: 96,
      lastAudit: '2024-10-20'
    },
    {
      framework: 'PIPEDA',
      regions: ['Canada'],
      status: 'compliant',
      score: 94,
      lastAudit: '2024-09-30'
    },
    {
      framework: 'LGPD',
      regions: ['Brazil'],
      status: 'in-progress',
      score: 87,
      lastAudit: '2024-08-15'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
      case 'compliant': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'under-review':
      case 'in-progress': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'non-compliant': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'low': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const handleComplianceAction = (action: string, target?: string) => {
    const actions = {
      'run-audit': () => toast.info('Compliance audit initiated - This may take several minutes'),
      'generate-report': () => toast.success('Compliance report generated and downloaded'),
      'update-policy': () => toast.info(`Opening policy editor for ${target}`),
      'resolve-alert': () => toast.success(`Risk alert resolved: ${target}`),
      'export-logs': () => toast.success('Audit logs exported successfully'),
      'schedule-review': () => toast.info('Compliance review scheduled'),
      'view-policy': () => toast.info(`Opening policy details for ${target}`),
      'configure-compliance': () => toast.info('Compliance configuration panel opened'),
      'security-assessment': () => toast.info('Security assessment initiated')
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
              📜 Compliance & Security
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Policies, audit logs, data protection (GDPR, HIPAA, SOC2), and risk management
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button 
              className="bg-gradient-to-r from-blue-600 to-teal-600"
              onClick={() => handleComplianceAction('run-audit')}
            >
              <Shield className="w-4 h-4 mr-2" />
              Run Compliance Audit
            </Button>
            <Button variant="outline" onClick={() => handleComplianceAction('generate-report')}>
              <Download className="w-4 h-4 mr-2" />
              Generate Report
            </Button>
          </div>
        </div>

        {/* Compliance Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Compliance Score</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{complianceMetrics.overallScore}%</p>
                  <p className="text-sm text-green-600 mt-1">Excellent</p>
                </div>
                <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-full">
                  <Shield className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Active Policies</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{complianceMetrics.policiesActive}</p>
                  <p className="text-sm text-blue-600 mt-1">All current</p>
                </div>
                <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full">
                  <FileText className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Audits Passed</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{complianceMetrics.auditsPassed}</p>
                  <p className="text-sm text-purple-600 mt-1">This year</p>
                </div>
                <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-full">
                  <Award className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Risk Alerts</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{complianceMetrics.riskAlerts}</p>
                  <p className="text-sm text-orange-600 mt-1">Need attention</p>
                </div>
                <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-full">
                  <AlertTriangle className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="policies">Policies</TabsTrigger>
            <TabsTrigger value="audit-logs">Audit Logs</TabsTrigger>
            <TabsTrigger value="data-protection">Data Protection</TabsTrigger>
            <TabsTrigger value="risk-alerts">Risk Alerts</TabsTrigger>
          </TabsList>

          {/* Policies Tab */}
          <TabsContent value="policies" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Compliance Policies</CardTitle>
                <CardDescription>Manage system-wide compliance policies and frameworks</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {policies.map((policy) => (
                  <div key={policy.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{policy.name}</h3>
                          <Badge className={getStatusColor(policy.status)}>
                            {policy.status.replace('-', ' ')}
                          </Badge>
                          {policy.mandatory && (
                            <Badge variant="destructive" className="text-xs">Mandatory</Badge>
                          )}
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">{policy.category}</p>
                        <div className="flex items-center space-x-4 text-sm text-slate-500 dark:text-slate-500">
                          <span>{policy.organizations} organizations</span>
                          <span>Updated: {new Date(policy.lastUpdated).toLocaleDateString()}</span>
                          <span>Review: {new Date(policy.nextReview).toLocaleDateString()}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-green-600">{policy.compliance}%</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Compliance</p>
                      </div>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-600 dark:text-slate-400">Organization Compliance</span>
                        <span className="font-medium text-slate-900 dark:text-white">{policy.compliance}%</span>
                      </div>
                      <Progress value={policy.compliance} className="h-2" />
                    </div>

                    <div className="flex items-center justify-end space-x-2 pt-3 border-t border-slate-200 dark:border-slate-700">
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4 mr-1" />
                        View Policy
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleComplianceAction('update-policy', policy.name)}>
                        <FileText className="w-4 h-4 mr-1" />
                        Edit
                      </Button>
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4 mr-1" />
                        Export
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Audit Logs Tab */}
          <TabsContent value="audit-logs" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                  <CardTitle className="text-xl">System Audit Logs</CardTitle>
                  <div className="flex items-center space-x-3">
                    <Button variant="outline" size="sm" onClick={() => handleComplianceAction('export-logs')}>
                      <Download className="w-4 h-4 mr-2" />
                      Export Logs
                    </Button>
                    <Button variant="outline" size="sm">
                      <Settings className="w-4 h-4 mr-2" />
                      Configure Logging
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {auditLogs.map((log) => (
                  <div key={log.id} className="flex items-start justify-between p-4 border border-slate-200 dark:border-slate-700 rounded-lg">
                    <div className="flex items-start space-x-4">
                      <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                        <Activity className="w-4 h-4 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h4 className="font-semibold text-slate-900 dark:text-white">{log.action}</h4>
                          <Badge className={getSeverityColor(log.severity)}>
                            {log.severity}
                          </Badge>
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">{log.details}</p>
                        <div className="flex items-center space-x-4 text-sm text-slate-500 dark:text-slate-500">
                          <span>User: {log.user}</span>
                          <span>Target: {log.target}</span>
                          <span>{new Date(log.timestamp).toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      <Eye className="w-4 h-4 mr-1" />
                      Details
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Data Protection Tab */}
          <TabsContent value="data-protection" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Data Protection Compliance</CardTitle>
                <CardDescription>Global data protection framework compliance status</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {dataProtection.map((framework, index) => (
                  <div key={index} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-4">
                        <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-lg">
                          <Globe className="w-6 h-6 text-green-600" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-slate-900 dark:text-white">{framework.framework}</h4>
                          <p className="text-sm text-slate-600 dark:text-slate-400">
                            {framework.regions.join(', ')}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className={getStatusColor(framework.status)}>
                          {framework.status.replace('-', ' ')}
                        </Badge>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                          Score: {framework.score}%
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-600 dark:text-slate-400">Compliance Score</span>
                        <span className="font-medium text-slate-900 dark:text-white">{framework.score}%</span>
                      </div>
                      <Progress value={framework.score} className="h-2" />
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-700">
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        Last audit: {new Date(framework.lastAudit).toLocaleDateString()}
                      </p>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-1" />
                          View Report
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleComplianceAction('schedule-review')}>
                          <Calendar className="w-4 h-4 mr-1" />
                          Schedule Review
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Risk Alerts Tab */}
          <TabsContent value="risk-alerts" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Risk Alerts & Remediation</CardTitle>
                <CardDescription>Active security and compliance risks requiring attention</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {riskAlerts.map((alert) => (
                  <div key={alert.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-start space-x-4">
                        <div className="p-2 bg-red-100 dark:bg-red-900/20 rounded-lg">
                          <AlertTriangle className="w-5 h-5 text-red-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h4 className="font-semibold text-slate-900 dark:text-white">{alert.title}</h4>
                            <Badge className={getSeverityColor(alert.severity)}>
                              {alert.severity} risk
                            </Badge>
                          </div>
                          <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">{alert.description}</p>
                          <div className="flex items-center space-x-4 text-sm text-slate-500 dark:text-slate-500">
                            <span>Category: {alert.category}</span>
                            <span>Due: {new Date(alert.dueDate).toLocaleDateString()}</span>
                            <span>Assigned: {alert.assignedTo}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-end space-x-2 pt-3 border-t border-slate-200 dark:border-slate-700">
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4 mr-1" />
                        View Details
                      </Button>
                      <Button size="sm" className="bg-gradient-to-r from-red-600 to-pink-600" onClick={() => handleComplianceAction('resolve-alert', alert.title)}>
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Resolve Alert
                      </Button>
                    </div>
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