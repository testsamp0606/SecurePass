'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  History,
  LayoutDashboard,
  Shield,
  ShieldCheck,
  Users,
  Lock,
  Cog,
  KeyRound,
  FileText,
  CreditCard,
  Code,
  Database,
  File,
} from 'lucide-react';

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import { Button } from './ui/button';

export function SiteSidebar() {
  const pathname = usePathname();

  const menuItems = [
    { href: '/', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/teams', label: 'Team Management', icon: Users },
    { href: '/audit-trail', label: 'Audit Trail', icon: History },
    { href: '/security-tools', label: 'Security Tools', icon: ShieldCheck },
  ];
  
  const categoryItems = [
    { href: '/category/Password', label: 'Passwords', icon: KeyRound },
    { href: '/category/Secure Note', label: 'Secure Notes', icon: FileText },
    { href: '/category/Credit Card', label: 'Credit Cards', icon: CreditCard },
    { href: '/category/API Key', label: 'API Keys', icon: Code },
    { href: '/category/Database', label: 'Databases', icon: Database },
    { href: '/category/Secret File', label: 'Secret Files', icon: File },
  ];

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Shield className="h-8 w-8 text-primary" />
          <h2 className="font-headline text-2xl font-bold group-data-[collapsible=icon]:hidden">SecurePass</h2>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} passHref>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  tooltip={item.label}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
        <SidebarSeparator />
         <SidebarGroup>
          <SidebarGroupLabel>Categories</SidebarGroupLabel>
          <SidebarMenu>
            {categoryItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href} passHref>
                  <SidebarMenuButton
                    isActive={pathname === item.href}
                    tooltip={item.label}
                  >
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
        <SidebarSeparator />
        <SidebarGroup>
          <SidebarGroupLabel>Team Vaults</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Engineering">
                <Lock />
                <span>Engineering</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Marketing">
                <Lock />
                <span>Marketing</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
            <SidebarMenuItem>
                <Link href="#" passHref>
                    <SidebarMenuButton tooltip="Settings">
                        <Cog />
                        <span>Settings</span>
                    </SidebarMenuButton>
                </Link>
            </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
