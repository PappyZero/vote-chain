
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { formatDistanceToNow } from 'date-fns';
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
import {
  Loader2,
  User,
  ShieldCheck,
  Settings,
  Monitor,
  PlusCircle,
} from 'lucide-react';
import { getAuditLogs, type AuditLog, type User as AuthUser } from '@/lib/mock-data';
import { useToast } from '@/hooks/use-toast';

const iconMap: { [key: string]: React.ElementType } = {
  User,
  ShieldCheck,
  Settings,
  Monitor,
  PlusCircle,
};

export default function AuditLogPage() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    const storedUser = sessionStorage.getItem('votechain-user');
    if (storedUser) {
      const parsedUser: AuthUser = JSON.parse(storedUser);
      if (!parsedUser.role.includes('admin')) {
        router.push('/app/dashboard');
        return;
      }
      setUser(parsedUser);
      fetchLogs(parsedUser.type);
    } else {
      router.push('/');
    }
  }, [router]);

  const fetchLogs = async (userType: 'national' | 'university') => {
    setIsLoading(true);
    try {
      const data = await getAuditLogs(userType);
      setLogs(data);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not fetch audit logs.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getActionBadge = (action: string) => {
    if (action.includes('Login')) return <Badge variant="default">{action}</Badge>;
    if (action.includes('Approved'))
      return <Badge className="bg-green-600 text-white">{action}</Badge>;
    if (action.includes('Created'))
      return <Badge variant="secondary">{action}</Badge>;
    if (action.includes('Changed'))
      return <Badge variant="destructive">{action}</Badge>;
    return <Badge variant="outline">{action}</Badge>;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Audit Log</CardTitle>
        <CardDescription>
          A chronological record of all system activities and administrative
          actions.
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
                <TableHead className="w-[100px]">Action</TableHead>
                <TableHead>Actor</TableHead>
                <TableHead>Details</TableHead>
                <TableHead className="text-right">Timestamp</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {logs.map((log) => {
                const Icon = iconMap[log.icon];
                return (
                  <TableRow key={log.id}>
                    <TableCell>{getActionBadge(log.action)}</TableCell>
                    <TableCell className="font-medium">{log.actor}</TableCell>
                    <TableCell>
                      <div className="flex items-center">
                        {Icon && <Icon className="mr-2 h-4 w-4 text-muted-foreground" />}
                        <span>{log.details}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right text-muted-foreground">
                      {formatDistanceToNow(new Date(log.timestamp), {
                        addSuffix: true,
                      })}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}
