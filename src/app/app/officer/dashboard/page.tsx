'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ElectionCharts } from '@/components/dashboard/election-charts';
import {
  Vote,
  Power,
  Users,
  Monitor,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Play,
  Pause,
  StopCircle,
  Loader2,
} from 'lucide-react';
import type { User as AuthUser, Activity, Kiosk } from '@/lib/mock-data';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getActivities, getKiosks } from '@/lib/mock-data';

export default function OfficerDashboardPage() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [kiosks, setKiosks] = useState<Kiosk[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const storedUser = sessionStorage.getItem('votechain-user');
    if (storedUser) {
      const parsedUser: AuthUser = JSON.parse(storedUser);
      setUser(parsedUser);
      if (!parsedUser.role.includes('officer')) {
        // Redirect non-officer users
        router.push('/app/dashboard');
      } else {
        const fetchData = async () => {
          setIsLoading(true);
          try {
            const [activitiesData, kiosksData] = await Promise.all([
              getActivities(parsedUser.type),
              getKiosks(parsedUser.type),
            ]);
            setActivities(activitiesData);
            setKiosks(kiosksData);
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

  const isUniversity = user?.type === 'university';

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Active':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'Inactive':
        return <XCircle className="h-5 w-5 text-gray-500" />;
      case 'Needs Attention':
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />;
      default:
        return null;
    }
  };

  const electionResultsTitle =
    user?.type === 'national'
      ? 'Live Presidential Election Results'
      : 'Live Student Union Election Results';

  return (
    <div className="flex w-full flex-col">
      <div className="flex items-center justify-between">
        <h1 className="font-headline text-lg font-semibold md:text-2xl">
          {isUniversity ? 'Institution' : 'National'} Officer Dashboard
        </h1>
        <div className="flex items-center space-x-2">
          <Power className="h-4 w-4 text-green-500" />
          <span className="text-sm font-medium">All Systems Operational</span>
        </div>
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

      <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <Card className="shadow-lg lg:col-span-2">
          <CardHeader>
            <CardTitle className="font-headline">
              Polling Kiosk Management
            </CardTitle>
            <CardDescription>
              Monitor and manage all assigned voting kiosks.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : (
              <div className="space-y-4">
                {kiosks.map((kiosk) => (
                  <div
                    key={kiosk.id}
                    className="flex items-center justify-between rounded-lg border p-3"
                  >
                    <div className="flex items-center space-x-3">
                      <Monitor className="h-6 w-6 text-primary" />
                      <div>
                        <p className="font-semibold">{kiosk.name}</p>
                        <p className="text-sm text-muted-foreground">
                          ID: {kiosk.id}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(kiosk.status)}
                        <span className="text-sm">{kiosk.status}</span>
                      </div>
                      <div className="flex space-x-1">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                        >
                          <Play className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                        >
                          <Pause className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="destructive"
                          size="icon"
                          className="h-8 w-8"
                        >
                          <StopCircle className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline">Live Activity</CardTitle>
            <CardDescription>
              A real-time stream of voting events.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading && (
              <div className="flex items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            )}
            {!isLoading && activities.length === 0 && (
              <p className="text-center text-muted-foreground">
                No activities to show.
              </p>
            )}
            <ul className="space-y-4">
              {activities.map((activity, index) => (
                <li key={index} className="flex items-center">
                  <Vote className="mr-3 h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium">{activity.text}</p>
                    <p className="text-xs text-muted-foreground">
                      {activity.time}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
