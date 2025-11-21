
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
  Building,
  Landmark,
  Loader2,
} from 'lucide-react';
import type {
  User as AuthUser,
  Stat,
  AdminActivity,
} from '@/lib/mock-data';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getStats, getAdminActivities } from '@/lib/mock-data';
import { ElectionCharts } from '@/components/dashboard/election-charts';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const iconMap: { [key: string]: React.ElementType } = {
  Users,
  Vote,
  ShieldCheck,
  PlusCircle,
  BarChart,
  UserCheck,
  Building,
  Landmark,
};

export default function AdminDashboardPage() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [stats, setStats] = useState<Stat[]>([]);
  const [activities, setActivities] = useState<AdminActivity[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const storedUser = sessionStorage.getItem('votechain-user');
    if (storedUser) {
      const parsedUser: AuthUser = JSON.parse(storedUser);
      setUser(parsedUser);
      if (
        !parsedUser.role.includes('admin') &&
        !parsedUser.role.includes('sub-admin')
      ) {
        // Redirect non-admin/sub-admin users
        router.push('/app/dashboard');
      } else {
        const fetchData = async () => {
          setIsLoading(true);
          try {
            const [statsData, activitiesData] = await Promise.all([
              getStats(parsedUser.type),
              getAdminActivities(parsedUser.type),
            ]);
            setStats(statsData);
            setActivities(activitiesData);
          } finally {
            setIsLoading(false);
          }
        };
        fetchData();
      }
    } else {
      router.push('/');
    }
  }, [router]);

  const isAdminForInstitution = user?.type === 'university';
  const electionResultsTitle =
    user?.type === 'national'
      ? 'Live Presidential Election Results'
      : 'Live Student Union Election Results';

  return (
    <div className="flex w-full flex-col">
      <div className="flex items-center justify-between">
        <h1 className="font-headline text-lg font-semibold md:text-2xl">
          {isAdminForInstitution ? 'Institution' : 'National'} Admin Dashboard
        </h1>
        <Link href="/app/admin/elections/create">
          <Button
            className={cn({
              'bg-green-600 hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-800':
                !isAdminForInstitution,
            })}
          >
            <PlusCircle className="mr-2 h-4 w-4" />
            Create Election
          </Button>
        </Link>
      </div>

      <Card className="mt-4 shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline">{electionResultsTitle}</CardTitle>
          <CardDescription>
            Real-time tally from the blockchain. Updates automatically.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ElectionCharts electionType={user?.type || 'national'} />
        </CardContent>
      </Card>

      {isLoading ? (
        <div className="mt-4 grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
             <Card key={i}><CardHeader><CardTitle><Loader2 className="h-8 w-8 animate-spin text-primary" /></CardTitle></CardHeader><CardContent></CardContent></Card>
          ))}
        </div>
      ) : (
        <div className="mt-4 grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = iconMap[stat.icon];
            return (
              <Card key={index} className="shadow-lg">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {stat.title}
                  </CardTitle>
                  {Icon && <Icon className={`h-5 w-5 ${stat.color}`} />}
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <p className="text-xs text-muted-foreground">
                    +20.1% from last month
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline">Recent Activity</CardTitle>
            <CardDescription>
              An overview of recent administrative actions and system events.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
               <div className="flex items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : (
              <ul className="space-y-4">
                {activities.map((activity, index) => {
                  const Icon = iconMap[activity.icon];
                  return (
                    <li key={index} className="flex items-center">
                      {Icon && <Icon className="mr-3 h-5 w-5 text-gray-400" />}
                      <div>
                        <p className="text-sm font-medium">{activity.text}</p>
                        <p className="text-xs text-muted-foreground">
                          {activity.by}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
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
