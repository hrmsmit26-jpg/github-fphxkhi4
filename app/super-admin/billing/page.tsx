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
  CreditCard, DollarSign, TrendingUp, Calendar,
  AlertTriangle, CheckCircle, Eye, Edit, Download,
  Building2, Users, Crown, Star, Bot, BarChart3
} from 'lucide-react';
import { toast } from 'sonner';

export default function SuperAdminBillingPage() {
  const [activeTab, setActiveTab] = useState('overview');

  const billingStats = {
    totalRevenue: 2456789,
    monthlyRecurring: 245678,
    churnRate: 2.3,
    avgRevenuePerUser: 89
  };

  const subscriptions = [
    {
      id: 1,
      organization: 'TechCorp Inc.',
      plan: 'Enterprise+',
      users: 450,
      monthlyRevenue: 45000,
      status: 'active',
      renewalDate: '2025-01-15',
      paymentMethod: 'Credit Card',
      logo: 'TC'
    },
    {
      id: 2,
      organization: 'MegaCorp Ltd.',
      plan: 'Enterprise',
      users: 1200,
      monthlyRevenue: 96000,
      status: 'active',
      renewalDate: '2025-03-10',
      paymentMethod: 'Invoice',
      logo: 'MC'
    },
    {
      id: 3,
      organization: 'StartupXYZ',
      plan: 'Professional',
      users: 89,
      monthlyRevenue: 4450,
      status: 'active',
      renewalDate: '2025-06-20',
      paymentMethod: 'Credit Card',
      logo: 'SX'
    },
    {
      id: 4,
      organization: 'InnovateCo',
      plan: 'Professional',
      users: 156,
      monthlyRevenue: 7800,
      status: 'trial',
      renewalDate: '2024-12-31',
      paymentMethod: 'Trial',
      logo: 'IC'
    }
  ];

  const plans = [
    {
      name: 'Starter',
      price: 15,
      users: 'Up to 50',
      features: ['Basic HR', 'Employee Self-Service', 'Basic Reports'],
      organizations: 3,
      revenue: 2250
    },
    {
      name: 'Professional',
      price: 50,
      users: 'Up to 500',
      features: ['Advanced HR', 'AI Assistant', 'Custom Reports', 'Integrations'],
      organizations: 6,
      revenue: 67500
    },
    {
      name: 'Enterprise',
      price: 80,
      users: 'Up to 2000',
      features: ['Full HR Suite', 'Advanced AI', 'Analytics', 'Priority Support'],
      organizations: 4,
      revenue: 128000
    },
    {
      name: 'Enterprise+',
      price: 120,
      users: 'Unlimited',
      features: ['Everything', 'Custom Development', 'Dedicated Support', 'SLA'],
      organizations: 2,
      revenue: 108000
    }
  ];

  const recentTransactions = [
    {
      id: 1,
      organization: 'TechCorp Inc.',
      amount: 45000,
      type: 'subscription',
      status: 'completed',
      date: '2024-12-01',
      invoice: 'INV-2024-001'
    },
    {
      id: 2,
      organization: 'MegaCorp Ltd.',
      amount: 96000,
      type: 'subscription',
      status: 'completed',
      date: '2024-12-01',
      invoice: 'INV-2024-002'
    },
    {
      id: 3,
      organization: 'StartupXYZ',
      amount: 4450,
      type: 'subscription',
      status: 'pending',
      date: '2024-12-15',
      invoice: 'INV-2024-003'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'trial': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'expired': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      case 'suspended': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'completed': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'failed': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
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

  const handleBillingAction = (action: string, orgName?: string) => {
    const actions = {
      'generate-invoice': () => toast.success('Invoice generated and sent'),
      'process-payment': () => toast.success('Payment processed successfully'),
      'update-plan': () => toast.info(`Plan updated for ${orgName}`),
      'suspend-billing': () => toast.warning(`Billing suspended for ${orgName}`),
      'export-revenue': () => toast.success('Revenue report exported'),
      'send-reminder': () => toast.info('Payment reminder sent'),
      'view-invoice': () => toast.info(`Opening invoice details for ${orgName}`),
      'payment-history': () => toast.info(`Opening payment history for ${orgName}`),
      'configure-billing': () => toast.info(`Opening billing configuration for ${orgName}`)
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
              💳 Billing & Subscription Management
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Manage plans, renewals, license management, and payment history
            </p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <Button 
              className="bg-gradient-to-r from-blue-600 to-teal-600"
              onClick={() => handleBillingAction('export-revenue')}
            >
              <Download className="w-4 h-4 mr-2" />
              Export Revenue Report
            </Button>
            <Button variant="outline">
              <Bot className="w-4 h-4 mr-2" />
              AI Billing Insights
            </Button>
          </div>
        </div>

        {/* Revenue Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Revenue</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">
                    ${(billingStats.totalRevenue / 1000000).toFixed(1)}M
                  </p>
                  <p className="text-sm text-green-600 mt-1">+18% YoY</p>
                </div>
                <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-full">
                  <DollarSign className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Monthly Recurring</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">
                    ${(billingStats.monthlyRecurring / 1000).toFixed(0)}K
                  </p>
                  <p className="text-sm text-blue-600 mt-1">+12% vs last month</p>
                </div>
                <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-full">
                  <TrendingUp className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Churn Rate</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{billingStats.churnRate}%</p>
                  <p className="text-sm text-green-600 mt-1">-0.5% improvement</p>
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
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">ARPU</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">${billingStats.avgRevenuePerUser}</p>
                  <p className="text-sm text-purple-600 mt-1">Per user/month</p>
                </div>
                <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-full">
                  <Users className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Subscriptions</TabsTrigger>
            <TabsTrigger value="plans">Plans & Pricing</TabsTrigger>
            <TabsTrigger value="transactions">Transactions</TabsTrigger>
            <TabsTrigger value="analytics">Revenue Analytics</TabsTrigger>
          </TabsList>

          {/* Subscriptions Tab */}
          <TabsContent value="overview" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Active Subscriptions</CardTitle>
                <CardDescription>Manage organization subscriptions and renewals</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {subscriptions.map((sub) => (
                  <div key={sub.id} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-4">
                        <Avatar className="w-12 h-12">
                          <AvatarImage src="" alt={sub.organization} />
                          <AvatarFallback className="bg-gradient-to-r from-blue-600 to-teal-600 text-white">
                            {sub.logo}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{sub.organization}</h3>
                          <div className="flex items-center space-x-3">
                            <Badge className={getPlanColor(sub.plan)}>{sub.plan}</Badge>
                            <Badge className={getStatusColor(sub.status)}>
                              {sub.status.charAt(0).toUpperCase() + sub.status.slice(1)}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-slate-900 dark:text-white">
                          ${sub.monthlyRevenue.toLocaleString()}/mo
                        </p>
                        <p className="text-sm text-slate-600 dark:text-slate-400">{sub.users} users</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Users</p>
                        <p className="text-lg font-bold text-blue-600">{sub.users}</p>
                      </div>
                      <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Monthly Revenue</p>
                        <p className="text-lg font-bold text-green-600">${sub.monthlyRevenue.toLocaleString()}</p>
                      </div>
                      <div className="text-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Renewal Date</p>
                        <p className="text-lg font-bold text-purple-600">
                          {new Date(sub.renewalDate).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-700">
                      <div className="flex items-center space-x-4 text-sm text-slate-500 dark:text-slate-500">
                        <span>Payment: {sub.paymentMethod}</span>
                        <span>
                          {sub.status === 'trial' 
                            ? `Trial ends ${new Date(sub.renewalDate).toLocaleDateString()}`
                            : `Renews ${new Date(sub.renewalDate).toLocaleDateString()}`
                          }
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4 mr-1" />
                          View Details
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="w-4 h-4 mr-1" />
                          Modify Plan
                        </Button>
                        <Button size="sm" className="bg-gradient-to-r from-blue-600 to-teal-600">
                          <CreditCard className="w-4 h-4 mr-1" />
                          Billing
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Plans & Pricing Tab */}
          <TabsContent value="plans" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Subscription Plans</CardTitle>
                <CardDescription>Manage pricing tiers and plan features</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {plans.map((plan, index) => (
                    <div key={index} className="border border-slate-200 dark:border-slate-700 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="text-center mb-4">
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{plan.name}</h3>
                        <div className="text-3xl font-bold text-blue-600 my-2">
                          ${plan.price}
                          <span className="text-sm text-slate-500 dark:text-slate-400">/user/mo</span>
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-400">{plan.users}</p>
                      </div>

                      <div className="space-y-2 mb-4">
                        {plan.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span className="text-sm text-slate-700 dark:text-slate-300">{feature}</span>
                          </div>
                        ))}
                      </div>

                      <div className="space-y-2 pt-4 border-t border-slate-200 dark:border-slate-700">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-600 dark:text-slate-400">Organizations</span>
                          <span className="font-medium text-slate-900 dark:text-white">{plan.organizations}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-600 dark:text-slate-400">Monthly Revenue</span>
                          <span className="font-medium text-green-600">${plan.revenue.toLocaleString()}</span>
                        </div>
                      </div>

                      <Button variant="outline" className="w-full mt-4">
                        <Edit className="w-4 h-4 mr-2" />
                        Edit Plan
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Transactions Tab */}
          <TabsContent value="transactions" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Recent Transactions</CardTitle>
                <CardDescription>Payment history and transaction management</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentTransactions.map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-4 border border-slate-200 dark:border-slate-700 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-lg">
                        <DollarSign className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-900 dark:text-white">{transaction.organization}</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                          {transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1)} • {transaction.invoice}
                        </p>
                        <p className="text-sm text-slate-500 dark:text-slate-500">
                          {new Date(transaction.date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-slate-900 dark:text-white">
                        ${transaction.amount.toLocaleString()}
                      </p>
                      <Badge className={getStatusColor(transaction.status)}>
                        {transaction.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Revenue Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Revenue Analytics</CardTitle>
                <CardDescription>Detailed financial analytics and forecasting</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <BarChart3 className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Advanced Revenue Analytics</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-4">
                    Comprehensive revenue analytics, forecasting, and financial insights dashboard.
                  </p>
                  <Button variant="outline">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    View Financial Dashboard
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