'use client';

import { useState } from 'react';
import { SuperAdminLayout } from '@/components/layout/super-admin-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';
import { 
  User, Mail, Phone, MapPin, Calendar, Briefcase, 
  GraduationCap, Award, Edit, Camera, Save, 
  Building2, Users, Star, Bot, Zap, Crown,
  Shield, Lock, Key, Activity, Globe
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';

export default function SuperAdminProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    firstName: 'System',
    lastName: 'Administrator',
    email: 'admin@hrms2030.com',
    phone: '+1 (555) 000-0000',
    location: 'Global',
    department: 'System Administration',
    position: 'Super Administrator',
    startDate: '2024-01-01',
    bio: 'System administrator with full access to HRMS 2030 platform. Responsible for managing all organizations, users, and system configurations.',
    skills: ['System Administration', 'User Management', 'Security', 'Compliance', 'AI Configuration', 'Database Management', 'Analytics', 'Support']
  });

  const achievements = [
    { title: 'System Launch', date: 'January 2024', icon: Star },
    { title: 'Security Certification', date: 'March 2024', icon: Shield },
    { title: 'AI Implementation', date: 'June 2024', icon: Bot },
    { title: 'Compliance Excellence', date: 'September 2024', icon: Award }
  ];

  const systemMetrics = {
    totalUsers: 1247,
    totalOrganizations: 15,
    systemUptime: 99.9,
    securityScore: 98,
    aiAccuracy: 94
  };

  const adminStats = {
    usersManaged: 1247,
    organizationsManaged: 15,
    systemsManaged: 25,
    securityIncidents: 0
  };

  const handleSaveProfile = () => {
    toast.success('Profile updated successfully');
    setIsEditing(false);
  };

  const handleSystemAction = (action: string) => {
    const actions = {
      'view-logs': () => toast.info('Opening system audit logs'),
      'security-overview': () => toast.info('Opening security dashboard'),
      'performance-metrics': () => toast.info('Opening performance metrics'),
      'ai-insights': () => toast.info('Opening AI insights dashboard')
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
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">👑 Super Admin Profile</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Manage your administrator profile and system access credentials
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button 
              onClick={() => isEditing ? handleSaveProfile() : setIsEditing(true)} 
              variant={isEditing ? "default" : "outline"}
              className={isEditing ? "bg-gradient-to-r from-blue-600 to-teal-600" : ""}
            >
              {isEditing ? <Save className="w-4 h-4 mr-2" /> : <Edit className="w-4 h-4 mr-2" />}
              {isEditing ? 'Save Changes' : 'Edit Profile'}
            </Button>
            <Button variant="outline">
              <Bot className="w-4 h-4 mr-2" />
              AI Admin Insights
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Profile Content */}
          <div className="lg:col-span-2 space-y-8">
            <Tabs defaultValue="personal" className="space-y-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="personal">Personal Info</TabsTrigger>
                <TabsTrigger value="system">System Access</TabsTrigger>
                <TabsTrigger value="security">Security</TabsTrigger>
              </TabsList>

              <TabsContent value="personal" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <User className="w-5 h-5 mr-2" />
                      Administrator Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center space-x-6">
                      <div className="relative">
                        <Avatar className="w-24 h-24">
                          <AvatarImage src="" alt="Super Admin" />
                          <AvatarFallback className="bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xl">
                            SA
                          </AvatarFallback>
                        </Avatar>
                        {isEditing && (
                          <button className="absolute -bottom-2 -right-2 p-2 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition-colors">
                            <Camera className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                      <div className="flex-1 space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="firstName">First Name</Label>
                            <Input
                              id="firstName"
                              value={profileData.firstName}
                              onChange={(e) => setProfileData(prev => ({ ...prev, firstName: e.target.value }))}
                              disabled={!isEditing}
                              className={!isEditing ? "bg-slate-50 dark:bg-slate-800" : ""}
                            />
                          </div>
                          <div>
                            <Label htmlFor="lastName">Last Name</Label>
                            <Input
                              id="lastName"
                              value={profileData.lastName}
                              onChange={(e) => setProfileData(prev => ({ ...prev, lastName: e.target.value }))}
                              disabled={!isEditing}
                              className={!isEditing ? "bg-slate-50 dark:bg-slate-800" : ""}
                            />
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="bio">Bio</Label>
                          <Textarea
                            id="bio"
                            value={profileData.bio}
                            onChange={(e) => setProfileData(prev => ({ ...prev, bio: e.target.value }))}
                            disabled={!isEditing}
                            className={`resize-none ${!isEditing ? "bg-slate-50 dark:bg-slate-800" : ""}`}
                            rows={3}
                          />
                        </div>
                      </div>
                    </div>

                    <Separator />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="flex items-center space-x-3">
                          <Mail className="w-5 h-5 text-slate-400" />
                          <div className="flex-1">
                            <Label htmlFor="email">Email</Label>
                            <Input
                              id="email"
                              value={profileData.email}
                              onChange={(e) => setProfileData(prev => ({ ...prev, email: e.target.value }))}
                              disabled={!isEditing}
                              className={!isEditing ? "bg-slate-50 dark:bg-slate-800" : ""}
                            />
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <Phone className="w-5 h-5 text-slate-400" />
                          <div className="flex-1">
                            <Label htmlFor="phone">Phone</Label>
                            <Input
                              id="phone"
                              value={profileData.phone}
                              onChange={(e) => setProfileData(prev => ({ ...prev, phone: e.target.value }))}
                              disabled={!isEditing}
                              className={!isEditing ? "bg-slate-50 dark:bg-slate-800" : ""}
                            />
                          </div>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="flex items-center space-x-3">
                          <MapPin className="w-5 h-5 text-slate-400" />
                          <div className="flex-1">
                            <Label htmlFor="location">Location</Label>
                            <Input
                              id="location"
                              value={profileData.location}
                              onChange={(e) => setProfileData(prev => ({ ...prev, location: e.target.value }))}
                              disabled={!isEditing}
                              className={!isEditing ? "bg-slate-50 dark:bg-slate-800" : ""}
                            />
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <Calendar className="w-5 h-5 text-slate-400" />
                          <div className="flex-1">
                            <Label>Start Date</Label>
                            <Input
                              value={new Date(profileData.startDate).toLocaleDateString()}
                              disabled
                              className="bg-slate-50 dark:bg-slate-800"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="system" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Crown className="w-5 h-5 mr-2" />
                      System Access & Permissions
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="department">Department</Label>
                          <Input
                            id="department"
                            value={profileData.department}
                            disabled
                            className="bg-slate-50 dark:bg-slate-800"
                          />
                        </div>
                        <div>
                          <Label htmlFor="position">Position</Label>
                          <Input
                            id="position"
                            value={profileData.position}
                            disabled
                            className="bg-slate-50 dark:bg-slate-800"
                          />
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <Label>Access Level</Label>
                          <Input
                            value="Super Administrator"
                            disabled
                            className="bg-slate-50 dark:bg-slate-800"
                          />
                        </div>
                        <div>
                          <Label>Admin ID</Label>
                          <Input
                            value="ADMIN-2024-001"
                            disabled
                            className="bg-slate-50 dark:bg-slate-800"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-semibold text-slate-900 dark:text-white">System Permissions</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                          'Full System Access',
                          'User Management',
                          'Organization Management', 
                          'Billing & Subscriptions',
                          'Security & Compliance',
                          'AI Configuration',
                          'Module Management',
                          'Analytics & Reporting'
                        ].map((permission, index) => (
                          <div key={index} className="flex items-center space-x-2 p-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span className="text-sm text-slate-700 dark:text-slate-300">{permission}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="security" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Shield className="w-5 h-5 mr-2" />
                      Security & Authentication
                    </CardTitle>
                    <CardDescription>Security settings and authentication methods</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                          <div className="flex items-center space-x-2 mb-2">
                            <Lock className="w-4 h-4 text-green-600" />
                            <p className="font-medium text-slate-900 dark:text-white">Two-Factor Authentication</p>
                          </div>
                          <p className="text-sm text-slate-600 dark:text-slate-400">Enabled and active</p>
                        </div>
                        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                          <div className="flex items-center space-x-2 mb-2">
                            <Key className="w-4 h-4 text-blue-600" />
                            <p className="font-medium text-slate-900 dark:text-white">API Access</p>
                          </div>
                          <p className="text-sm text-slate-600 dark:text-slate-400">Full administrative API access</p>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
                          <div className="flex items-center space-x-2 mb-2">
                            <Activity className="w-4 h-4 text-purple-600" />
                            <p className="font-medium text-slate-900 dark:text-white">Session Management</p>
                          </div>
                          <p className="text-sm text-slate-600 dark:text-slate-400">Advanced session controls</p>
                        </div>
                        <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg border border-orange-200 dark:border-orange-800">
                          <div className="flex items-center space-x-2 mb-2">
                            <Globe className="w-4 h-4 text-orange-600" />
                            <p className="font-medium text-slate-900 dark:text-white">Global Access</p>
                          </div>
                          <p className="text-sm text-slate-600 dark:text-slate-400">Multi-region system access</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* System Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">System Overview</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600 dark:text-slate-400">Users Managed</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{adminStats.usersManaged.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600 dark:text-slate-400">Organizations</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{adminStats.organizationsManaged}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600 dark:text-slate-400">Systems Managed</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{adminStats.systemsManaged}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600 dark:text-slate-400">Security Incidents</span>
                  <span className="font-semibold text-green-600">{adminStats.securityIncidents}</span>
                </div>
              </CardContent>
            </Card>

            {/* AI Admin Insights */}
            <Card className="border-2 border-purple-200 dark:border-purple-800 bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-950/50 dark:to-indigo-950/50">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center text-lg">
                  <Bot className="w-5 h-5 mr-2 text-purple-600" />
                  AI Admin Insights
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-3 bg-white/60 dark:bg-slate-800/60 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <Zap className="w-4 h-4 text-yellow-600" />
                    <p className="text-sm font-medium text-slate-900 dark:text-white">System Optimization</p>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    System performance is optimal. Consider scaling AI services for 30% usage increase.
                  </p>
                </div>
                <div className="p-3 bg-white/60 dark:bg-slate-800/60 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <Shield className="w-4 h-4 text-blue-600" />
                    <p className="text-sm font-medium text-slate-900 dark:text-white">Security Status</p>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    All security protocols active. Zero critical vulnerabilities detected.
                  </p>
                </div>
                <Button size="sm" variant="outline" className="w-full" onClick={() => handleSystemAction('ai-insights')}>
                  Get Detailed Report
                </Button>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  variant="outline" 
                  className="w-full justify-start" 
                  size="sm"
                  onClick={() => handleSystemAction('view-logs')}
                >
                  <Activity className="w-4 h-4 mr-2" />
                  View System Logs
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start" 
                  size="sm"
                  onClick={() => handleSystemAction('security-overview')}
                >
                  <Shield className="w-4 h-4 mr-2" />
                  Security Overview
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start" 
                  size="sm"
                  onClick={() => handleSystemAction('performance-metrics')}
                >
                  <Activity className="w-4 h-4 mr-2" />
                  Performance Metrics
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </SuperAdminLayout>
  );
}