'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  LogIn, UserPlus, Eye, EyeOff, Bot, Users, 
  Crown, Shield, AlertCircle, CheckCircle, Database
} from 'lucide-react';
import { toast } from 'sonner';
import { User, AuthState, authService } from '@/lib/auth';
import { testDatabaseConnection } from '@/lib/database-test';

export function LoginForm() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('login');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<'checking' | 'connected' | 'error'>('checking');
  
  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  });

  const [signupData, setSignupData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    position: '',
    department: '',
    role: 'employee'
  });

  useEffect(() => {
    // Test database connection on component mount
    testDatabaseConnection().then((success) => {
      setConnectionStatus(success ? 'connected' : 'error');
    });
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await authService.signIn(loginData.email, loginData.password);
      
      if (result.success) {
        const user = authService.getState().user;
        if (user) {
          // Route based on role
          if (user.role === 'admin') {
            router.push('/super-admin/dashboard');
          } else {
            router.push(`/dashboard/${user.role}`);
          }
        }
      }
    } catch (error) {
      console.error('Login error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (signupData.password !== signupData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      const result = await authService.signUp(signupData.email, signupData.password, {
        firstName: signupData.firstName,
        lastName: signupData.lastName,
        position: signupData.position,
        department: signupData.department,
        role: signupData.role as 'employee' | 'manager' | 'hr'
      });
      
      if (result.success) {
        toast.success('Account created! Please sign in.');
        setActiveTab('login');
      }
    } catch (error) {
      console.error('Signup error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async (role: 'employee' | 'manager' | 'hr' | 'admin') => {
    setLoading(true);
    
    try {
      const result = await authService.demoLogin(role);
      
      if (result.success) {
        // Route based on role
        if (role === 'admin') {
          router.push('/super-admin/dashboard');
        } else {
          router.push(`/dashboard/${role}`);
        }
      }
    } catch (error) {
      console.error('Demo login error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleTestDatabase = async () => {
    setConnectionStatus('checking');
    const success = await testDatabaseConnection();
    setConnectionStatus(success ? 'connected' : 'error');
  };

  const getConnectionStatusColor = () => {
    switch (connectionStatus) {
      case 'connected': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'error': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      default: return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
    }
  };

  const getConnectionIcon = () => {
    switch (connectionStatus) {
      case 'connected': return <CheckCircle className="w-4 h-4" />;
      case 'error': return <AlertCircle className="w-4 h-4" />;
      default: return <Database className="w-4 h-4 animate-pulse" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center space-x-3">
            <div className="p-3 bg-gradient-to-r from-blue-600 to-teal-600 rounded-xl">
              <Bot className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white">HRMS 2030</h1>
              <p className="text-sm text-slate-600 dark:text-slate-400">Next-Gen HR Management</p>
            </div>
          </div>
          
          {/* Connection Status */}
          <div className="flex items-center justify-center">
            <Badge className={getConnectionStatusColor()}>
              {getConnectionIcon()}
              <span className="ml-2">
                {connectionStatus === 'connected' ? 'Database Connected' : 
                 connectionStatus === 'error' ? 'Connection Error' : 'Checking Connection...'}
              </span>
            </Badge>
          </div>
        </div>

        {/* Demo Login Cards */}
        <div className="grid grid-cols-2 gap-3">
          <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => handleDemoLogin('employee')}>
            <CardContent className="p-4 text-center">
              <Users className="w-6 h-6 text-blue-600 mx-auto mb-2" />
              <p className="text-sm font-medium text-slate-900 dark:text-white">Employee</p>
              <p className="text-xs text-slate-600 dark:text-slate-400">Sarah Johnson</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => handleDemoLogin('manager')}>
            <CardContent className="p-4 text-center">
              <Shield className="w-6 h-6 text-green-600 mx-auto mb-2" />
              <p className="text-sm font-medium text-slate-900 dark:text-white">Manager</p>
              <p className="text-xs text-slate-600 dark:text-slate-400">Michael Chen</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => handleDemoLogin('hr')}>
            <CardContent className="p-4 text-center">
              <Users className="w-6 h-6 text-purple-600 mx-auto mb-2" />
              <p className="text-sm font-medium text-slate-900 dark:text-white">HR Admin</p>
              <p className="text-xs text-slate-600 dark:text-slate-400">Emily Rodriguez</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => handleDemoLogin('admin')}>
            <CardContent className="p-4 text-center">
              <Crown className="w-6 h-6 text-orange-600 mx-auto mb-2" />
              <p className="text-sm font-medium text-slate-900 dark:text-white">Super Admin</p>
              <p className="text-xs text-slate-600 dark:text-slate-400">System Admin</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Login/Signup Form */}
        <Card className="shadow-xl">
          <CardHeader className="text-center">
            <CardTitle>Welcome to HRMS 2030</CardTitle>
            <CardDescription>
              Sign in to access your intelligent HR dashboard
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="login">Sign In</TabsTrigger>
                <TabsTrigger value="signup">Sign Up</TabsTrigger>
              </TabsList>

              <TabsContent value="login" className="space-y-4">
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={loginData.email}
                      onChange={(e) => setLoginData(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        value={loginData.password}
                        onChange={(e) => setLoginData(prev => ({ ...prev, password: e.target.value }))}
                        placeholder="Enter your password"
                        required
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </Button>
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                        Signing In...
                      </>
                    ) : (
                      <>
                        <LogIn className="w-4 h-4 mr-2" />
                        Sign In
                      </>
                    )}
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="signup" className="space-y-4">
                <form onSubmit={handleSignup} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input
                        id="firstName"
                        value={signupData.firstName}
                        onChange={(e) => setSignupData(prev => ({ ...prev, firstName: e.target.value }))}
                        placeholder="First name"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input
                        id="lastName"
                        value={signupData.lastName}
                        onChange={(e) => setSignupData(prev => ({ ...prev, lastName: e.target.value }))}
                        placeholder="Last name"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="signupEmail">Email</Label>
                    <Input
                      id="signupEmail"
                      type="email"
                      value={signupData.email}
                      onChange={(e) => setSignupData(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="Enter your email"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="signupPassword">Password</Label>
                      <Input
                        id="signupPassword"
                        type="password"
                        value={signupData.password}
                        onChange={(e) => setSignupData(prev => ({ ...prev, password: e.target.value }))}
                        placeholder="Password"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword">Confirm Password</Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        value={signupData.confirmPassword}
                        onChange={(e) => setSignupData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                        placeholder="Confirm password"
                        required
                      />
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                        Creating Account...
                      </>
                    ) : (
                      <>
                        <UserPlus className="w-4 h-4 mr-2" />
                        Create Account
                      </>
                    )}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Connection Test */}
        {connectionStatus === 'error' && (
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Database connection failed. 
              <Button variant="link" className="p-0 h-auto ml-1" onClick={handleTestDatabase}>
                Test connection
              </Button>
            </AlertDescription>
          </Alert>
        )}

        {/* Footer */}
        <div className="text-center">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Powered by AI • Secure • Real-time
          </p>
        </div>
      </div>
    </div>
  );
}