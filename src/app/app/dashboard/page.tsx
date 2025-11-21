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
import { Vote } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const elections = [
  {
    id: 1,
    title: 'National Presidential Election 2024',
    type: 'Vote-E-9ja',
    status: 'Ongoing',
    turnout: 65,
  },
  {
    id: 2,
    title: 'University Student Union President',
    type: 'UniVote',
    status: 'Ongoing',
    turnout: 82,
  },
  {
    id: 3,
    title: 'Gubernatorial Election - Federal State',
    type: 'Vote-E-9ja',
    status: 'Concluded',
    turnout: 55,
  },
];

export default function DashboardPage() {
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
              Presidential Election Results
            </CardTitle>
            <CardDescription>
              Real-time tally from the blockchain. Updates automatically.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ElectionCharts />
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
            {elections
              .filter((e) => e.status === 'Ongoing')
              .map((election) => (
                <div
                  key={election.id}
                  className="flex items-center justify-between space-x-4"
                >
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {election.title}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      <Badge
                        variant="outline"
                        className={
                          election.type === 'UniVote'
                            ? 'border-primary text-primary'
                            : 'border-accent text-accent-foreground'
                        }
                      >
                        {election.type}
                      </Badge>
                    </p>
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
