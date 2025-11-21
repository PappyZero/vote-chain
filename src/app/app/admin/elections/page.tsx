'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { getElections, type Election, type User } from '@/lib/mock-data';
import { useToast } from '@/hooks/use-toast';

export default function ElectionManagementPage() {
  const [user, setUser] = useState<User | null>(null);
  const [elections, setElections] = useState<Election[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    const storedUser = sessionStorage.getItem('votechain-user');
    if (storedUser) {
      const parsedUser: User = JSON.parse(storedUser);
      if (!parsedUser.role.includes('admin')) {
        router.push('/app/dashboard');
        return;
      }
      setUser(parsedUser);
      fetchElections(parsedUser.type);
    } else {
      router.push('/');
    }
  }, [router]);

  const fetchElections = async (userType: 'national' | 'university') => {
    setIsLoading(true);
    try {
      const data = await getElections(userType);
      setElections(data);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not fetch elections.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleApprove = (electionId: string) => {
    // In a real app, this would be an API call.
    // Here we just update the local state to simulate approval.
    setElections((prevElections) =>
      prevElections.map((e) =>
        e.id === electionId ? { ...e, status: 'Ongoing' } : e
      )
    );
    toast({
      title: 'Success',
      description: 'Election has been approved and is now ongoing.',
    });
  };

  const getStatusBadge = (status: Election['status']) => {
    switch (status) {
      case 'Ongoing':
        return <Badge className="bg-blue-600">Ongoing</Badge>;
      case 'Concluded':
        return <Badge variant="secondary">Concluded</Badge>;
      case 'Pending Approval':
        return <Badge variant="destructive">Pending Approval</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Election Management</CardTitle>
        <CardDescription>
          Review, approve, and manage all elections for the {user?.type} portal.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Election Name</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created By</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {elections.map((election) => (
                <TableRow key={election.id}>
                  <TableCell className="font-medium">{election.name}</TableCell>
                  <TableCell>{getStatusBadge(election.status)}</TableCell>
                  <TableCell>{election.createdBy}</TableCell>
                  <TableCell className="text-right">
                    {election.status === 'Pending Approval' ? (
                      <Button
                        size="sm"
                        onClick={() => handleApprove(election.id)}
                        variant={user?.type === 'national' ? 'brand' : 'default'}
                      >
                        Approve
                      </Button>
                    ) : (
                      <Button size="sm" variant="outline" disabled>
                        Manage
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}
