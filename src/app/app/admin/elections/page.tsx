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
        <CardTitle>Elections</CardTitle>
        <CardDescription>Manage elections here.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Election management interface coming soon.</p>
      </CardContent>
    </Card>
  );
}
