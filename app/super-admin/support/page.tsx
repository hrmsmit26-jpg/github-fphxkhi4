'use client';

import { useState } from 'react';
import { SuperAdminLayout } from '@/components/layout/super-admin-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  HelpCircle, MessageSquare, Phone, Mail, 
  Clock, CheckCircle, AlertTriangle, Search,
  Filter, Eye, Edit, Plus, BookOpen,
  Users, TrendingUp, Bot, Star
} from 'lucide-react';
import { toast } from 'sonner';

export default function SuperAdminSupportPage() {
  const [activeTab, setActiveTab] = useState('tickets');

  const supportStats = {
    totalTickets: 156,
    openTickets: 23,
    avgResponseTime: 2.4,
    satisfactionScore: 4.6
  };

  const tickets = [
    {
      id: 'TICK-001',
      title: 'SSO Integration Issue',
      organization: 'TechCorp Inc.',
      priority: 'high',
      status: 'open',
      assignee: 'Support Team',
      created: '2024-12-20T09:30:00Z',
      lastUpdate: '2024-12-20T11:15:00Z',
      category: 'Integration'
    },
    {
      id: 'TICK-002',
      title: 'Payroll Module Configuration',
      organization: 'StartupXYZ',
      priority: 'medium',
      status: 'in-progress',
      assignee: 'Technical Support',
      created: '2024-12-19T14:20:00Z',
      lastUpdate: '2024-12-20T08:45:00Z',
      category: 'Configuration'
    },
    {
      id: 'TICK-003',
      title: 'User Access Permission Error',
      organization: 'MegaCorp Ltd.',
      priority: 'low',
      status: 'resolved',
      assignee: 'Security Team',
      created: '2024-12-18T16:10:00Z',
      lastUpdate: '2024-12-19T10:30:00Z',
      category: 'Access Control'
    },
    {
      id: 'TICK-004',
      title: 'AI Feature Request',
      organization: 'InnovateCo',
      priority: 'medium',
      status: 'open',
      assignee: 'Product Team',
      created: '2024-12-17T11:45:00Z',
      lastUpdate: '2024-12-18T09:20:00Z',
      category: 'Feature Request'
    }
  ];

  const knowledgeBase = [
    {
      id: 1,
      title: 'Getting Started with HRMS 2030',
      category: 'Setup',
      views: 2340,
      rating: 4.8,
      lastUpdated: '2024-12-15'
    },
    {
      id: 2,
      title: 'SSO Configuration Guide',
      category: 'Authentication',
      views: 1890,
      rating: 4.6,
      lastUpdated: '2024-12-10'
    },
    {
      id: 3,
      title: 'AI Features Overview',
      category: 'AI',
      views: 1567,
      rating: 4.9,
      lastUpdated: '2024-12-08'
    },
    {
      id: 4,
      title: 'Troubleshooting Common Issues',
      category: 'Troubleshooting',
      views: 3456,
      rating: 4.7,
      lastUpdated: '2024-12-05'
    }
  ];

  const supportTeam = [
    {
      name: 'Alex Thompson',
      role: 'Senior Support Engineer',
      specialization: 'Technical Issues',
      tickets: 45,
      rating: 4.8,
      avatar: 'AT'
    },
    {
      name: 'Maria Garcia',
      role: 'Integration Specialist',
      specialization: 'SSO & Integrations',
      tickets: 32,
      rating: 4.9,
      avatar: 'MG'
    },
    {
      name: 'David Chen',
      role: 'Product Support',
      specialization: 'Feature Requests',
      tickets: 28,
      rating: 4.7,
      avatar: 'DC'
    }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'low': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'in-progress': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'resolved': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'closed': return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const handleTicketAction = (action: string, ticketId: string) => {
    const actions = {
      'view': () => toast.info(`Opening ticket details: ${ticketId}`),
      'assign': () => toast.success(`Ticket ${ticketId} assigned to support team`),
      'escalate': () => toast.warning(`Ticket ${ticketId} escalated to senior support`),
      'resolve': () => toast.success(`Ticket ${ticketId} marked as resolved`),
      'close': () => toast.success(`Ticket ${ticketId} closed`),
      'reopen': () => toast.info(`Ticket ${ticketId} reopened`),
      'add-note': () => toast.info(`Adding note to ticket ${ticketId}`)
    };
    
    const actionFn = actions[action as keyof typeof actions];
    if (actionFn) actionFn();
  };

  const handleSupportAction = (action: string) => {
    const actions = {
      'create-ticket': () => toast.info('Opening new ticket creation form'),
      'contact-vendor': () => toast.info('Connecting to vendor support channel'),
      'schedule-call': () => toast.success('Support call scheduled for tomorrow at 2:00 PM'),
      'export-tickets': () => toast.success('Support tickets exported successfully'),
      'knowledge-base': () => toast.info('Opening knowledge base management'),
      'team-management': () => toast.info('Opening support team management')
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
              🆘 Support & Helpdesk
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Manage support tickets, knowledge base, and vendor communications
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button 
              className="bg-gradient-to-r from-blue-600 to-teal-600"
              onClick={() => handleSupportAction('create-ticket')}
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Ticket
            </Button>
            <Button variant="outline" onClick={() => handleSupportAction('contact-vendor')}>
              <Phone className="w-4 h-4 mr-2" />
              Contact Vendor
            </Button>
          </div>
        </div>

        {/* Support Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Tickets</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{supportStats.totalTickets}</p>
                  <p className="text-sm text-blue-600 mt-1">This month</p>
                </div>
                <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full">
                  <MessageSquare className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Open Tickets</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{supportStats.openTickets}</p>
                  <p className="text-sm text-orange-600 mt-1">Need attention</p>
                </div>
                <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-full">
                  <AlertTriangle className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Avg Response</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{supportStats.avgResponseTime}h</p>
                  <p className="text-sm text-green-600 mt-1">Within SLA</p>
                </div>
                <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-full">
                  <Clock className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Satisfaction</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{supportStats.satisfactionScore}/5</p>
                  <p className="text-sm text-purple-600 mt-1">Customer rating</p>
                </div>
                <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-full">
                  <Star className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="tickets">Support Tickets</TabsTrigger>
            <TabsTrigger value="knowledge-base">Knowledge Base</TabsTrigger>
            <TabsTrigger value="team">Support Team</TabsTrigger>
          </TabsList>

          {/* Support Tickets Tab */}
          <TabsContent value="tickets" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                  <CardTitle className="text-xl">Support Tickets</CardTitle>
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <Input placeholder="Search tickets..." className="pl-10 w-64" />
                    </div>
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4 mr-2" />
                      Filter
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => handleSupportAction('export-tickets')}>
                      <TrendingUp className="w-4 h-4 mr-2" />
                      Export
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {tickets.map((ticket) => (
                  <div key={ticket.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{ticket.title}</h3>
                          <Badge className={getPriorityColor(ticket.priority)}>
                            {ticket.priority} priority
                          </Badge>
                          <Badge className={getStatusColor(ticket.status)}>
                            {ticket.status.replace('-', ' ')}
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-slate-600 dark:text-slate-400">
                          <span>#{ticket.id}</span>
                          <span>{ticket.organization}</span>
                          <span>{ticket.category}</span>
                          <span>Assigned to: {ticket.assignee}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-700">
                      <div className="flex items-center space-x-4 text-sm text-slate-500 dark:text-slate-500">
                        <span>Created: {new Date(ticket.created).toLocaleDateString()}</span>
                        <span>Updated: {new Date(ticket.lastUpdate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" onClick={() => handleTicketAction('view', ticket.id)}>
                          <Eye className="w-4 h-4 mr-1" />
                          View
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleTicketAction('assign', ticket.id)}>
                          <Users className="w-4 h-4 mr-1" />
                          Assign
                        </Button>
                        {ticket.status === 'open' && (
                          <Button size="sm" className="bg-gradient-to-r from-green-600 to-emerald-600" onClick={() => handleTicketAction('resolve', ticket.id)}>
                            <CheckCircle className="w-4 h-4 mr-1" />
                            Resolve
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Knowledge Base Tab */}
          <TabsContent value="knowledge-base" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                  <CardTitle className="text-xl">Knowledge Base</CardTitle>
                  <div className="flex items-center space-x-3">
                    <Button className="bg-gradient-to-r from-blue-600 to-teal-600">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Article
                    </Button>
                    <Button variant="outline">
                      <Bot className="w-4 h-4 mr-2" />
                      AI Content Generator
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {knowledgeBase.map((article) => (
                  <div key={article.id} className="flex items-center justify-between p-4 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                        <BookOpen className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-900 dark:text-white">{article.title}</h4>
                        <div className="flex items-center space-x-4 text-sm text-slate-600 dark:text-slate-400">
                          <span>{article.category}</span>
                          <span>{article.views} views</span>
                          <span className="flex items-center space-x-1">
                            <Star className="w-3 h-3 text-yellow-500" />
                            <span>{article.rating}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        Updated {new Date(article.lastUpdated).toLocaleDateString()}
                      </p>
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4 mr-1" />
                        View
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit className="w-4 h-4 mr-1" />
                        Edit
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Support Team Tab */}
          <TabsContent value="team" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Support Team</CardTitle>
                <CardDescription>Manage support team members and their specializations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {supportTeam.map((member, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-slate-200 dark:border-slate-700 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src="" alt={member.name} />
                        <AvatarFallback className="bg-gradient-to-r from-blue-600 to-teal-600 text-white">
                          {member.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-semibold text-slate-900 dark:text-white">{member.name}</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">{member.role}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-500">
                          Specialization: {member.specialization}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-2 mb-1">
                        <Star className="w-4 h-4 text-yellow-500" />
                        <span className="font-medium text-slate-900 dark:text-white">{member.rating}</span>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-400">{member.tickets} tickets handled</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Vendor Support Contacts</CardTitle>
                <CardDescription>Direct contact information for vendor support</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                    <div className="flex items-center space-x-2 mb-2">
                      <Phone className="w-4 h-4 text-blue-600" />
                      <p className="font-medium text-slate-900 dark:text-white">Emergency Support</p>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      24/7 Critical Issues: +1 (800) 555-0199
                    </p>
                  </div>
                  <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                    <div className="flex items-center space-x-2 mb-2">
                      <Mail className="w-4 h-4 text-green-600" />
                      <p className="font-medium text-slate-900 dark:text-white">Technical Support</p>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      support@hrms2030.com
                    </p>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => handleSupportAction('schedule-call')}
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Schedule Support Call
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </SuperAdminLayout>
  );
}