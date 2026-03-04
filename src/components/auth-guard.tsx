'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuthUser } from '@/hooks/use-auth-user';
import { Loader2 } from 'lucide-react';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { SiteSidebar } from '@/components/site-sidebar';
import { SiteHeader } from '@/components/site-header';

interface AuthGuardProps {
  children: React.ReactNode;
}

/**
 * A wrapper component that protects routes and manages the App Shell.
 * If not authenticated, redirects to /login.
 * If authenticated, provides the Sidebar/Header shell for dashboard routes.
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

  // If we're on the login page, render it cleanly without the dashboard shell
  if (pathname === '/login') {
    return <>{children}</>;
  }

  // If we're not logged in and not loading, the useEffect will handle the redirect.
  // We return null here to prevent a flash of dashboard shell before redirecting.
  if (!user) {
    return null;
  }

  // Authenticated Dashboard Layout
  return (
    <SidebarProvider>
      <SiteSidebar />
      <SidebarInset>
        <SiteHeader />
        <div className="p-4 lg:p-6">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
