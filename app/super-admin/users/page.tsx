'use client';

import { useState } from 'react';
import { SuperAdminLayout } from '@/components/layout/super-admin-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { 
  Users, UserPlus, Search, Filter, MoreVertical, 
  Shield, Crown, Key, Lock, Unlock, Eye,
  Edit, Trash2, Download, Upload, Bot,
  Building2, Mail, Phone, MapPin, Calendar
} from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { toast } from 'sonner';

export default function SuperAdminUsersPage() {
  const [activeTab, setActiveTab] = useState('users');
  const [searchQuery, setSearchQuery] = useState('');

  const users = [
    {
      id: 1,
      name: 'Emily Rodriguez',
      email: 'emily.rodriguez@techcorp.com',
      role: 'HR Director',
      organization: 'TechCorp Inc.',
      status: 'active',
      lastLogin: '2024-12-20T09:30:00Z',
      permissions: ['hr_full', 'user_management', 'reports'],
      avatar: 'ER'
    },
    {
      id: 2,
      name: 'Michael Chen',
      email: 'michael.chen@techcorp.com',
      role: 'Engineering Manager',
      organization: 'TechCorp Inc.',
      status: 'active',
      lastLogin: '2024-12-20T08:15:00Z',
      permissions: ['team_management', 'approvals'],
      avatar: 'MC'
    },
    {
      id: 3,
      name: 'Sarah Johnson',
      email: 'sarah.johnson@startupxyz.com',
      role: 'HR Manager',
      organization: 'StartupXYZ',
      status: 'active',
      lastLogin: '2024-12-19T16:45:00Z',
      permissions: ['hr_basic', 'recruitment'],
      avatar: 'SJ'
    },
    {
      id: 4,
      name: 'David Kim',
      email: 'david.kim@megacorp.com',
      role: 'System Admin',
      organization: 'MegaCorp Ltd.',
      status: 'inactive',
      lastLogin: '2024-12-15T14:20:00Z',
      permissions: ['system_admin', 'full_access'],
      avatar: 'DK'
    }
  ];

  const roles = [
    {
      id: 1,
      name: 'Super Admin',
      description: 'Full system access and control',
      users: 2,
      permissions: ['*'],
      level: 'system',
      color: 'bg-red-100 text-red-800'
    },
    {
      id: 2,
      name: 'Organization Admin',
      description: 'Full access within organization',
      users: 15,
      permissions: ['org_admin', 'user_management', 'billing'],
      level: 'organization',
      color: 'bg-purple-100 text-purple-800'
    },
    {
      id: 3,
      name: 'HR Director',
      description: 'Complete HR management access',
      users: 23,
      permissions: ['hr_full', 'analytics', 'compliance'],
      level: 'department',
      color: 'bg-blue-100 text-blue-800'
    },
    {
      id: 4,
      name: 'Manager',
      description: 'Team management and approvals',
      users: 156,
      permissions: ['team_management', 'approvals', 'reports'],
      level: 'team',
      color: 'bg-green-100 text-green-800'
    },
    {
      id: 5,
      name: 'Employee',
      description: 'Standard employee access',
      users: 1051,
      permissions: ['self_service', 'basic_access'],
      level: 'individual',
      color: 'bg-gray-100 text-gray-800'
    }
  ];

  const permissions = [
    { id: 'system_admin', name: 'System Administration', category: 'System', critical: true },
    { id: 'org_admin', name: 'Organization Administration', category: 'Organization', critical: true },
    { id: 'user_management', name: 'User Management', category: 'Users', critical: true },
    { id: 'hr_full', name: 'Full HR Access', category: 'HR', critical: false },
    { id: 'hr_basic', name: 'Basic HR Access', category: 'HR', critical: false },
    { id: 'team_management', name: 'Team Management', category: 'Management', critical: false },
    { id: 'approvals', name: 'Approval Workflows', category: 'Workflow', critical: false },
    { id: 'analytics', name: 'Analytics & Reports', category: 'Analytics', critical: false },
    { id: 'billing', name: 'Billing Management', category: 'Finance', critical: true },
    { id: 'compliance', name: 'Compliance Management', category: 'Compliance', critical: false }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'inactive': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      case 'suspended': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const getRoleIcon = (level: string) => {
    switch (level) {
      case 'system': return <Crown className="w-4 h-4" />;
      case 'organization': return <Building2 className="w-4 h-4" />;
      case 'department': return <Shield className="w-4 h-4" />;
      case 'team': return <Users className="w-4 h-4" />;
      default: return <Key className="w-4 h-4" />;
    }
  };

  const handleUserAction = (action: string, userName: string) => {
    const actions = {
      'edit': () => toast.info(`Opening edit form for ${userName}`),
      'suspend': () => toast.warning(`User ${userName} has been suspended`),
      'delete': () => toast.error(`User ${userName} has been deleted`),
      'reset-password': () => toast.success(`Password reset email sent to ${userName}`),
      'view-activity': () => toast.info(`Opening activity log for ${userName}`),
      'change-role': () => toast.info(`Opening role change dialog for ${userName}`),
      'view-permissions': () => toast.info(`Viewing permissions for ${userName}`)
    };
    
    const actionFn = actions[action as keyof typeof actions];
    if (actionFn) actionFn();
  };

  const handleBulkAction = (action: string) => {
    const actions = {
      'export': () => toast.success('User data exported successfully'),
      'import': () => toast.info('Opening bulk import wizard'),
      'bulk-email': () => toast.info('Bulk email composer opened'),
      'role-assignment': () => toast.info('Bulk role assignment tool opened')
    };
    
    const actionFn = actions[action as keyof typeof actions];
    if (actionFn) actionFn();
  };

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.organization.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SuperAdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
              👥 Users & Roles Management
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Manage users, roles, permissions, and access controls across all organizations
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button 
              className="bg-gradient-to-r from-blue-600 to-teal-600"
              onClick={() => handleBulkAction('import')}
            >
              <UserPlus className="w-4 h-4 mr-2" />
              Add User
            </Button>
            <Button variant="outline" onClick={() => handleBulkAction('export')}>
              <Download className="w-4 h-4 mr-2" />
              Export Users
            </Button>
          </div>
        </div>

        {/* User Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Users</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">1,247</p>
                  <p className="text-sm text-green-600 mt-1">+45 this month</p>
                </div>
                <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Active Users</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">1,198</p>
                  <p className="text-sm text-green-600 mt-1">96% active rate</p>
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
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Admin Users</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">38</p>
                  <p className="text-sm text-purple-600 mt-1">3% of total</p>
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
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Organizations</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">15</p>
                  <p className="text-sm text-orange-600 mt-1">Multi-tenant</p>
                </div>
                <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-full">
                  <Building2 className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="roles">Roles & Permissions</TabsTrigger>
            <TabsTrigger value="bulk-operations">Bulk Operations</TabsTrigger>
          </TabsList>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                  <CardTitle className="text-xl">System Users</CardTitle>
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <Input
                        placeholder="Search users..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 w-64"
                      />
                    </div>
                    <Select>
                      <SelectTrigger className="w-40">
                        <SelectValue placeholder="Filter by role" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Roles</SelectItem>
                        <SelectItem value="admin">Admin</SelectItem>
                        <SelectItem value="hr">HR</SelectItem>
                        <SelectItem value="manager">Manager</SelectItem>
                        <SelectItem value="employee">Employee</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4 mr-2" />
                      More Filters
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {filteredUsers.map((user) => (
                  <div key={user.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <Avatar className="w-12 h-12">
                          <AvatarImage src="" alt={user.name} />
                          <AvatarFallback className="bg-gradient-to-r from-blue-600 to-teal-600 text-white">
                            {user.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{user.name}</h3>
                          <p className="text-sm text-slate-600 dark:text-slate-400">{user.email}</p>
                          <div className="flex items-center space-x-4 mt-1">
                            <span className="text-sm text-slate-500 dark:text-slate-500">{user.role}</span>
                            <span className="text-sm text-slate-500 dark:text-slate-500">•</span>
                            <span className="text-sm text-slate-500 dark:text-slate-500">{user.organization}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <Badge className={getStatusColor(user.status)}>
                            {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                          </Badge>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                            Last login: {new Date(user.lastLogin).toLocaleDateString()}
                          </p>
                        </div>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleUserAction('edit', user.name)}>
                              <Edit className="w-4 h-4 mr-2" />
                              Edit User
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleUserAction('view-activity', user.name)}>
                              <Eye className="w-4 h-4 mr-2" />
                              View Activity
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleUserAction('reset-password', user.name)}>
                              <Key className="w-4 h-4 mr-2" />
                              Reset Password
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleUserAction('suspend', user.name)}>
                              <Lock className="w-4 h-4 mr-2" />
                              Suspend User
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              className="text-red-600"
                              onClick={() => handleUserAction('delete', user.name)}
                            >
                              <Trash2 className="w-4 h-4 mr-2" />
                              Delete User
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                    
                    <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-2">
                          {user.permissions.slice(0, 3).map((permission, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {permission.replace('_', ' ')}
                            </Badge>
                          ))}
                          {user.permissions.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{user.permissions.length - 3} more
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm">
                            <Shield className="w-4 h-4 mr-1" />
                            Permissions
                          </Button>
                          <Button variant="outline" size="sm">
                            <Mail className="w-4 h-4 mr-1" />
                            Contact
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Roles & Permissions Tab */}
          <TabsContent value="roles" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">System Roles</CardTitle>
                  <CardDescription>Manage role definitions and hierarchies</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {roles.map((role) => (
                    <div key={role.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-start space-x-3">
                          {getRoleIcon(role.level)}
                          <div>
                            <h4 className="font-semibold text-slate-900 dark:text-white">{role.name}</h4>
                            <p className="text-sm text-slate-600 dark:text-slate-400">{role.description}</p>
                          </div>
                        </div>
                        <Badge className={role.color}>{role.users} users</Badge>
                      </div>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {role.permissions.slice(0, 3).map((permission, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {permission === '*' ? 'Full Access' : permission.replace('_', ' ')}
                          </Badge>
                        ))}
                        {role.permissions.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{role.permissions.length - 3} more
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <Edit className="w-4 h-4 mr-1" />
                          Edit Role
                        </Button>
                        <Button variant="outline" size="sm">
                          <Users className="w-4 h-4 mr-1" />
                          Assign Users
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Permission Management</CardTitle>
                  <CardDescription>Configure system permissions and access controls</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {permissions.map((permission) => (
                    <div key={permission.id} className="flex items-center justify-between p-3 border border-slate-200 dark:border-slate-700 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                          {permission.critical ? (
                            <Lock className="w-4 h-4 text-red-600" />
                          ) : (
                            <Unlock className="w-4 h-4 text-blue-600" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-slate-900 dark:text-white">{permission.name}</p>
                          <p className="text-sm text-slate-600 dark:text-slate-400">{permission.category}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        {permission.critical && (
                          <Badge variant="destructive" className="text-xs">Critical</Badge>
                        )}
                        <div className="flex items-center space-x-2">
                          <Label htmlFor={`perm-${permission.id}`} className="text-sm">Active</Label>
                          <Switch id={`perm-${permission.id}`} defaultChecked />
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Bulk Operations Tab */}
          <TabsContent value="bulk-operations" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Bulk User Operations</CardTitle>
                  <CardDescription>Perform actions on multiple users simultaneously</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button 
                    variant="outline" 
                    className="w-full justify-start"
                    onClick={() => handleBulkAction('import')}
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Bulk Import Users
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full justify-start"
                    onClick={() => handleBulkAction('export')}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Export User Data
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full justify-start"
                    onClick={() => handleBulkAction('role-assignment')}
                  >
                    <Shield className="w-4 h-4 mr-2" />
                    Bulk Role Assignment
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full justify-start"
                    onClick={() => handleBulkAction('bulk-email')}
                  >
                    <Mail className="w-4 h-4 mr-2" />
                    Send Bulk Email
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Import/Export Templates</CardTitle>
                  <CardDescription>Download templates for bulk operations</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { name: 'User Import Template', description: 'CSV template for bulk user import' },
                    { name: 'Role Assignment Template', description: 'Template for bulk role assignments' },
                    { name: 'Permission Matrix', description: 'Complete permission reference guide' },
                    { name: 'Organization Setup', description: 'Template for new organization setup' }
                  ].map((template, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white">{template.name}</p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">{template.description}</p>
                      </div>
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4 mr-1" />
                        Download
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </SuperAdminLayout>
  );
}