'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuthUser } from '@/hooks/use-auth-user';
import { Loader2 } from 'lucide-react';

interface AuthGuardProps {
  children: React.ReactNode;
}

/**
 * A wrapper component that protects routes.
 * If not authenticated, redirects to /login.
 * If authenticated but accessing admin-only pages without permission, redirects to dashboard.
 */
export function AuthGuard({ children }: AuthGuardProps) {
  const { user, loading, isAdmin } = useAuthUser();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading) {
      if (!user && pathname !== '/login') {
        router.push('/login');
      } else if (user && (pathname === '/permissions' || pathname === '/teams') && !isAdmin) {
        router.push('/');
      }
    }
  }, [user, loading, pathname, router, isAdmin]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  // If we're on the login page, just show it
  if (pathname === '/login') {
    return <>{children}</>;
  }

  // If we're not logged in and not loading, we'll be redirected by the useEffect above
  if (!user) {
    return null;
  }

  return <>{children}</>;
}
