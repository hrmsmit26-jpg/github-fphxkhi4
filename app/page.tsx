'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { LoginForm } from '@/components/auth/login-form';
import { authService } from '@/lib/auth';

// Export the auth service for other components to use
export { authService };

export default function LoginPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    // Check if user is already authenticated
    const checkAuth = () => {
      const { user } = authService.getState();
      if (user) {
        if (user.role === 'admin') {
          router.push('/super-admin/dashboard');
        } else {
          router.push(`/dashboard/${user.role}`);
        }
      }
    };

    // Only check auth after component is mounted to avoid hydration issues
    if (mounted) {
      checkAuth();
    }
  }, [router, mounted]);

  // Prevent hydration mismatch by not rendering until mounted
  if (!mounted) {
    return null;
  }

  return <LoginForm />;
}