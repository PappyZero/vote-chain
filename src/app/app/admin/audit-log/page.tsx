'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
export default function Page() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Audit Log</CardTitle>
        <CardDescription>View audit logs here.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Audit log viewer coming soon.</p>
      </CardContent>
    </Card>
  );
}
