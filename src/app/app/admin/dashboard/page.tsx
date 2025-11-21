'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Users,
  Vote,
  ShieldCheck,
  PlusCircle,
  BarChart,
  UserCheck,
} from 'lucide-react';
import type { User as AuthUser } from '@/lib/mock-data';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminDashboardPage() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const router = useRouter();

  useEffect(() => {
    const storedUser = sessionStorage.getItem('votechain-user');
    if (storedUser) {
      const parsedUser: AuthUser = JSON.parse(storedUser);
      setUser(parsedUser);
      if (!parsedUser.role.includes('admin')) {
        // Redirect non-admin users
        router.push('/app/dashboard');
      }
    } else {
      router.push('/');
    }
  }, [router]);

  const isAdminForInstitution = user?.type === 'university';

  const stats = [
    {
      title: 'Total Elections',
      value: '12',
      icon: ShieldCheck,
      color: 'text-primary',
    },
    {
      title: 'Total Voters',
      value: isAdminForInstitution ? '8,492' : '85,302,122',
      icon: Users,
      color: 'text-green-600',
    },
    {
      title: 'Active Kiosks',
      value: '34',
      icon: UserCheck,
      color: 'text-yellow-600',
    },
    { title: 'Total Votes Cast', value: '4,102', icon: Vote, color: 'text-blue-600' },
  ];

  return (
    <div className="flex w-full flex-col">
      <div className="flex items-center justify-between">
        <h1 className="font-headline text-lg font-semibold md:text-2xl">
          {isAdminForInstitution ? 'Institution' : 'National'} Admin Dashboard
        </h1>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Create Election
        </Button>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Card key={index} className="shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                +20.1% from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline">Recent Activity</CardTitle>
            <CardDescription>
              An overview of recent administrative actions and system events.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              <li className="flex items-center">
                <BarChart className="mr-3 h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm font-medium">
                    "National Presidential Election 2024" was created.
                  </p>
                  <p className="text-xs text-muted-foreground">
                    by admin-nat - 2 hours ago
                  </p>
                </div>
              </li>
              <li className="flex items-center">
                <Users className="mr-3 h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm font-medium">
                    New sub-admin "officer-uni" was added.
                  </p>
                  <p className="text-xs text-muted-foreground">
                    by admin-uni - 1 day ago
                  </p>
                </div>
              </li>
              <li className="flex items-center">
                <Vote className="mr-3 h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm font-medium">
                    Voting concluded for "Gubernatorial Election - Federal State".
                  </p>
                  <p className="text-xs text-muted-foreground">
                    System - 3 days ago
                  </p>
                </div>
              </li>
            </ul>
          </CardContent>
        </Card>
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline">Quick Actions</CardTitle>
            <CardDescription>
              Shortcuts for common administrative tasks.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            <Button variant="outline">Manage Elections</Button>
            <Button variant="outline">View Audit Logs</Button>
            <Button variant="outline">Register New Users</Button>
            <Button variant="outline">Configure Settings</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}