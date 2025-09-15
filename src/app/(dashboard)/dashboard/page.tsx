'use client';

import React from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { useAppSelector } from '@/hooks/redux';
import { selectUser } from '@/lib/store/authSlice';
import { BarChart3, Users, DollarSign, TrendingUp } from 'lucide-react';

export default function DashboardPage() {
  const user = useAppSelector(selectUser);

  const stats = [
    { title: 'Total Users', value: '2,350', icon: Users },
    { title: 'Revenue', value: '$45,231.89', icon: DollarSign },
    { title: 'Sales', value: '+12,234', icon: BarChart3 },
    { title: 'Active Now', value: '+573', icon: TrendingUp },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
          <div className="flex items-center space-x-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
              <span className="text-2xl font-bold text-white">
                {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
              </span>
            </div>
            <div>
              <h1 className="text-3xl font-bold">Welcome back, {user?.firstName}! 👋</h1>
              <p className="text-blue-100 mt-2">Here's what's happening with your account today.</p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            const gradients = [
              'from-blue-500 to-blue-600',
              'from-purple-500 to-purple-600',
              'from-emerald-500 to-emerald-600',
              'from-orange-500 to-orange-600'
            ];
            return (
              <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                  </div>
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r ${gradients[index]} text-white`}>
                    <Icon className="h-6 w-6" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Recent Activity */}
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <Users className="h-4 w-4" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium leading-none">
                      New user registered
                    </p>
                    <p className="text-sm text-muted-foreground">
                      2 minutes ago
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <DollarSign className="h-4 w-4" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium leading-none">
                      Payment received
                    </p>
                    <p className="text-sm text-muted-foreground">
                      5 minutes ago
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <BarChart3 className="h-4 w-4" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium leading-none">
                      Report generated
                    </p>
                    <p className="text-sm text-muted-foreground">
                      10 minutes ago
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-3 border rounded-lg hover:bg-accent/50 cursor-pointer transition-colors">
                  <div className="font-medium">Create New Project</div>
                  <div className="text-sm text-muted-foreground">
                    Start a new project from scratch
                  </div>
                </div>
                <div className="p-3 border rounded-lg hover:bg-accent/50 cursor-pointer transition-colors">
                  <div className="font-medium">Invite Team Member</div>
                  <div className="text-sm text-muted-foreground">
                    Add a new member to your team
                  </div>
                </div>
                <div className="p-3 border rounded-lg hover:bg-accent/50 cursor-pointer transition-colors">
                  <div className="font-medium">View Analytics</div>
                  <div className="text-sm text-muted-foreground">
                    Check your latest performance metrics
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
