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
        <CardTitle>Users</CardTitle>
        <CardDescription>Manage users here.</CardCardDescription>
      </CardHeader>
      <CardContent>
        <p>User management interface coming soon.</p>
      </CardContent>
    </Card>
  );
}
