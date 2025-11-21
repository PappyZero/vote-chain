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
        <CardTitle>Settings</CardTitle>
        <CardDescription>Manage settings here.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Settings management interface coming soon.</p>
      </CardContent>
    </Card>
  );
}
