'use client';

import { useState } from 'react';
import { SuperAdminLayout } from '@/components/layout/super-admin-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Building2, Users, Plus, Search, Filter, MoreVertical,
  Globe, MapPin, Calendar, TrendingUp, Settings,
  Eye, Edit, Trash2, Crown, Shield, Bot
} from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { toast } from 'sonner';

export default function SuperAdminOrganizationsPage() {
  const [activeTab, setActiveTab] = useState('organizations');

  const organizations = [
    {
      id: 1,
      name: 'TechCorp Inc.',
      domain: 'techcorp.com',
      plan: 'Enterprise+',
      employees: 450,
      admins: 3,
      status: 'active',
      location: 'San Francisco, CA',
      industry: 'Technology',
      joinDate: '2023-01-15',
      lastActivity: '2024-12-20T10:30:00Z',
      usage: {
        storage: 85,
        aiRequests: 12500,
        activeUsers: 423
      },
      logo: 'TC'
    },
    {
      id: 2,
      name: 'StartupXYZ',
      domain: 'startupxyz.com',
      plan: 'Professional',
      employees: 89,
      admins: 2,
      status: 'active',
      location: 'Austin, TX',
      industry: 'Fintech',
      joinDate: '2023-06-20',
      lastActivity: '2024-12-20T09:15:00Z',
      usage: {
        storage: 45,
        aiRequests: 2800,
        activeUsers: 78
      },
      logo: 'SX'
    },
    {
      id: 3,
      name: 'MegaCorp Ltd.',
      domain: 'megacorp.com',
      plan: 'Enterprise',
      employees: 1200,
      admins: 8,
      status: 'active',
      location: 'New York, NY',
      industry: 'Manufacturing',
      joinDate: '2022-03-10',
      lastActivity: '2024-12-20T11:45:00Z',
      usage: {
        storage: 92,
        aiRequests: 28900,
        activeUsers: 1156
      },
      logo: 'MC'
    },
    {
      id: 4,
      name: 'InnovateCo',
      domain: 'innovateco.com',
      plan: 'Professional',
      employees: 156,
      admins: 2,
      status: 'trial',
      location: 'Seattle, WA',
      industry: 'Healthcare',
      joinDate: '2024-11-01',
      lastActivity: '2024-12-19T16:20:00Z',
      usage: {
        storage: 23,
        aiRequests: 890,
        activeUsers: 134
      },
      logo: 'IC'
    }
  ];

  const departments = [
    { name: 'Engineering', organizations: 15, totalEmployees: 2340 },
    { name: 'Sales & Marketing', organizations: 12, totalEmployees: 1890 },
    { name: 'Human Resources', organizations: 15, totalEmployees: 234 },
    { name: 'Operations', organizations: 10, totalEmployees: 1456 },
    { name: 'Finance', organizations: 8, totalEmployees: 567 },
    { name: 'Product', organizations: 9, totalEmployees: 890 }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'trial': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'suspended': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      case 'inactive': return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const getPlanColor = (plan: string) => {
    switch (plan) {
      case 'Enterprise+': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400';
      case 'Enterprise': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'Professional': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'Starter': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const handleOrgAction = (action: string, orgName: string) => {
    const actions = {
      'view': () => toast.info(`Opening detailed view for ${orgName}`),
      'edit': () => toast.info(`Opening edit form for ${orgName}`),
      'suspend': () => toast.warning(`Organization ${orgName} has been suspended`),
      'delete': () => toast.error(`Organization ${orgName} has been deleted`),
      'upgrade': () => toast.success(`${orgName} has been upgraded to Enterprise plan`),
      'billing': () => toast.info(`Opening billing details for ${orgName}`),
      'configure': () => toast.info(`Opening configuration panel for ${orgName}`),
      'analytics': () => toast.info(`Opening analytics dashboard for ${orgName}`)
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
              🏢 Organization Management
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Multi-company setup, departments, and organizational hierarchy control
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button className="bg-gradient-to-r from-blue-600 to-teal-600">
              <Plus className="w-4 h-4 mr-2" />
              Add Organization
            </Button>
            <Button variant="outline">
              <Bot className="w-4 h-4 mr-2" />
              AI Org Insights
            </Button>
          </div>
        </div>

        {/* Organization Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Organizations</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">15</p>
                  <p className="text-sm text-green-600 mt-1">+2 this month</p>
                </div>
                <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full">
                  <Building2 className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Employees</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">7,377</p>
                  <p className="text-sm text-green-600 mt-1">+156 this month</p>
                </div>
                <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-full">
                  <Users className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Enterprise Clients</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">8</p>
                  <p className="text-sm text-purple-600 mt-1">53% of total</p>
                </div>
                <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-full">
                  <Crown className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Global Reach</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">12</p>
                  <p className="text-sm text-orange-600 mt-1">Countries</p>
                </div>
                <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-full">
                  <Globe className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="organizations">Organizations</TabsTrigger>
            <TabsTrigger value="departments">Departments</TabsTrigger>
            <TabsTrigger value="hierarchy">Org Chart</TabsTrigger>
          </TabsList>

          {/* Organizations Tab */}
          <TabsContent value="organizations" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                  <CardTitle className="text-xl">Organizations</CardTitle>
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <Input placeholder="Search organizations..." className="pl-10 w-64" />
                    </div>
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4 mr-2" />
                      Filter
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {organizations.map((org) => (
                  <div key={org.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-6 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start space-x-4">
                        <Avatar className="w-16 h-16">
                          <AvatarImage src="" alt={org.name} />
                          <AvatarFallback className="bg-gradient-to-r from-blue-600 to-teal-600 text-white text-lg">
                            {org.logo}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{org.name}</h3>
                            <Badge className={getStatusColor(org.status)}>
                              {org.status.charAt(0).toUpperCase() + org.status.slice(1)}
                            </Badge>
                            <Badge className={getPlanColor(org.plan)}>{org.plan}</Badge>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-600 dark:text-slate-400">
                            <div className="flex items-center space-x-2">
                              <Globe className="w-4 h-4" />
                              <span>{org.domain}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <MapPin className="w-4 h-4" />
                              <span>{org.location}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Users className="w-4 h-4" />
                              <span>{org.employees} employees</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Calendar className="w-4 h-4" />
                              <span>Joined {new Date(org.joinDate).toLocaleDateString()}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleOrgAction('view', org.name)}>
                            <Eye className="w-4 h-4 mr-2" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleOrgAction('edit', org.name)}>
                            <Edit className="w-4 h-4 mr-2" />
                            Edit Organization
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleOrgAction('billing', org.name)}>
                            <Settings className="w-4 h-4 mr-2" />
                            Billing Settings
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleOrgAction('suspend', org.name)}>
                            <Shield className="w-4 h-4 mr-2" />
                            Suspend Access
                          </DropdownMenuItem>
                          <DropdownMenuItem 
                            className="text-red-600"
                            onClick={() => handleOrgAction('delete', org.name)}
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete Organization
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Storage Usage</p>
                        <p className="text-lg font-bold text-blue-600">{org.usage.storage}%</p>
                        <Progress value={org.usage.storage} className="h-2 mt-1" />
                      </div>
                      <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">AI Requests</p>
                        <p className="text-lg font-bold text-green-600">{org.usage.aiRequests.toLocaleString()}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">This month</p>
                      </div>
                      <div className="text-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Active Users</p>
                        <p className="text-lg font-bold text-purple-600">{org.usage.activeUsers}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {Math.round((org.usage.activeUsers / org.employees) * 100)}% of total
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-700">
                      <div className="flex items-center space-x-4 text-sm text-slate-500 dark:text-slate-500">
                        <span>Industry: {org.industry}</span>
                        <span>Last activity: {new Date(org.lastActivity).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-1" />
                          Dashboard
                        </Button>
                        <Button variant="outline" size="sm">
                          <Settings className="w-4 h-4 mr-1" />
                          Configure
                        </Button>
                        <Button size="sm" className="bg-gradient-to-r from-blue-600 to-teal-600">
                          <TrendingUp className="w-4 h-4 mr-1" />
                          Analytics
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Departments Tab */}
          <TabsContent value="departments" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Department Overview</CardTitle>
                <CardDescription>Department distribution across all organizations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {departments.map((dept, index) => (
                    <div key={index} className="p-4 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-semibold text-slate-900 dark:text-white">{dept.name}</h4>
                        <Badge variant="outline">{dept.organizations} orgs</Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-600 dark:text-slate-400">Total Employees</span>
                          <span className="font-medium text-slate-900 dark:text-white">{dept.totalEmployees.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-600 dark:text-slate-400">Avg per Org</span>
                          <span className="font-medium text-slate-900 dark:text-white">
                            {Math.round(dept.totalEmployees / dept.organizations)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Org Chart Tab */}
          <TabsContent value="hierarchy" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Organizational Hierarchy Control</CardTitle>
                <CardDescription>Manage organizational structures and reporting relationships</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Building2 className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Interactive Org Chart</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-4">
                    Visual organizational hierarchy management and reporting structure control coming soon.
                  </p>
                  <Button variant="outline">
                    <Settings className="w-4 h-4 mr-2" />
                    Configure Hierarchy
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