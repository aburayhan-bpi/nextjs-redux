'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Users, 
  BarChart3, 
  Settings,
  ChevronDown,
  ChevronRight 
} from 'lucide-react';
import { useAppSelector } from '@/hooks/redux';
import { selectUser } from '@/lib/store/authSlice';
import { cn } from '@/lib/utils';
import { UserRole } from '@/types';
import { Button } from '@/components/ui/Button';

// Simple navigation items
const sidebarItems = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
    roles: [UserRole.USER, UserRole.ADMIN, UserRole.SUPER_ADMIN],
  },
  {
    title: 'Users',
    href: '/dashboard/users',
    icon: Users,
    roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN],
  },
  {
    title: 'Analytics',
    href: '/dashboard/analytics',
    icon: BarChart3,
    roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN],
  },
  {
    title: 'Settings',
    href: '/dashboard/settings',
    icon: Settings,
    roles: [UserRole.SUPER_ADMIN],
  },
];

interface SidebarProps {
  isOpen?: boolean;
  onToggle?: () => void;
}

export function Sidebar({ isOpen = true, onToggle }: SidebarProps) {
  const pathname = usePathname();
  const user = useAppSelector(selectUser);

  // Filter navigation items based on user role
  const allowedItems = sidebarItems.filter(item => 
    user && item.roles.includes(user.role)
  );

  return (
    <div className={cn(
      'flex flex-col w-64 bg-background border-r transition-all duration-300 ease-in-out',
      !isOpen && 'w-16'
    )}>
      {/* Sidebar Header */}
      <div className="flex items-center justify-between p-4 border-b">
        {isOpen && (
          <h2 className="text-lg font-semibold">Dashboard</h2>
        )}
        {onToggle && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggle}
            className="h-8 w-8"
          >
            {isOpen ? <ChevronDown /> : <ChevronRight />}
          </Button>
        )}
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 p-2 space-y-1">
        {allowedItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || 
                          (item.href !== '/dashboard' && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                'hover:bg-accent hover:text-accent-foreground',
                isActive && 'bg-accent text-accent-foreground',
                !isOpen && 'justify-center'
              )}
              title={!isOpen ? item.title : undefined}
            >
              <Icon className={cn('h-4 w-4', isOpen && 'mr-3')} />
              {isOpen && <span>{item.title}</span>}
            </Link>
          );
        })}
      </nav>

      {/* User Info */}
      {user && isOpen && (
        <div className="p-4 border-t">
          <div className="flex items-center space-x-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <span className="text-sm font-medium">
                {user.firstName.charAt(0)}{user.lastName.charAt(0)}
              </span>
            </div>
            <div className="flex-1 space-y-1">
              <p className="text-sm font-medium leading-none">
                {user.firstName} {user.lastName}
              </p>
              <p className="text-xs leading-none text-muted-foreground">
                {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
