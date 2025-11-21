
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ElectionCharts } from '@/components/dashboard/election-charts';
import { Progress } from '@/components/ui/progress';
import { Vote, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useEffect, useState } from 'react';
import { getElections, type Election, type User } from '@/lib/mock-data';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const [elections, setElections] = useState<Election[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    const storedUser = sessionStorage.getItem('votechain-user');
    if (storedUser) {
      const parsedUser: User = JSON.parse(storedUser);
      setUser(parsedUser);

      const fetchElections = async () => {
        setIsLoading(true);
        try {
          const data = await getElections();
          const filteredElections = data.filter((e) => {
            if (parsedUser.type === 'university') {
              return e.electionType === 'UniVote';
            }
            if (parsedUser.type === 'national') {
              return e.electionType === 'Vote-E-9ja';
            }
            return false;
          });
          setElections(filteredElections);
        } catch (err) {
          setError(err as Error);
        } finally {
          setIsLoading(false);
        }
      };
      fetchElections();
    } else {
      router.push('/');
    }
  }, [router]);

  const electionResultsTitle =
    user?.type === 'national'
      ? 'Presidential Election Results'
      : 'Student Union Election Results';

  return (
    <>
      <div className="flex items-center">
        <h1 className="font-headline text-lg font-semibold md:text-2xl">
          Election Dashboard
        </h1>
      </div>
      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <Card className="shadow-lg xl:col-span-2">
          <CardHeader>
            <CardTitle className="font-headline">
              {electionResultsTitle}
            </CardTitle>
            <CardDescription>
              Real-time tally from the blockchain. Updates automatically.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ElectionCharts electionType={user?.type || 'national'} />
          </CardContent>
        </Card>
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline">Ongoing Elections</CardTitle>
            <CardDescription>
              Elections you are eligible to vote in.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6">
            {isLoading && (
              <div className="flex items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            )}
            {error && (
              <p className="text-destructive">
                Error loading elections: {error.message}
              </p>
            )}
            {!isLoading &&
              elections.filter((e) => e.status === 'Ongoing').length === 0 && (
                <p className="text-center text-muted-foreground">
                  No ongoing elections available for you at this time.
                </p>
              )}
            {elections &&
              elections
                .filter((e) => e.status === 'Ongoing')
                .map((election) => (
                  <div
                    key={election.id}
                    className="flex items-center justify-between space-x-4"
                  >
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium leading-none">
                        {election.name}
                      </p>
                      <div className="text-sm text-muted-foreground">
                        <Badge
                          variant="outline"
                          className={
                            election.electionType === 'UniVote'
                              ? 'border-primary text-primary'
                              : 'border-accent text-accent-foreground'
                          }
                        >
                          {election.electionType}
                        </Badge>
                      </div>
                      <Progress value={election.turnout} className="mt-2 h-2" />
                      <p className="pt-1 text-xs text-muted-foreground">
                        {election.turnout}% Voter Turnout
                      </p>
                    </div>
                    <Button variant="outline">
                      <Vote className="mr-2 h-4 w-4" />
                      Vote Now
                    </Button>
                  </div>
                ))}
          </CardContent>
          <CardFooter>
            <p className="text-xs text-muted-foreground">
              Vote submission is final and recorded on the blockchain.
            </p>
          </CardFooter>
        </Card>
      </div>
    </>
  );
}
