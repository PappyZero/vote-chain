'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';

export function LoginForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    // In a real app, you'd handle OTP sending and verification here.
    // For this demo, we'll just redirect to the dashboard.
    setTimeout(() => {
      router.push('/app/dashboard');
    }, 1000);
  };

  return (
    <Tabs defaultValue="national" className="w-full">
      <TabsList className="grid w-full grid-cols-2 bg-muted/80">
        <TabsTrigger value="national">Vote-E-9ja</TabsTrigger>
        <TabsTrigger value="university">UniVote</TabsTrigger>
      </TabsList>
      <TabsContent value="national" className="pt-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="pvc">PVC Number</Label>
            <Input id="pvc" placeholder="Enter your PVC Number" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="otp-national">One-Time Password (OTP)</Label>
            <Input
              id="otp-national"
              type="text"
              placeholder="Enter your OTP"
              required
            />
          </div>
          <Button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary hover:bg-primary/90"
          >
            {isLoading ? 'Verifying...' : 'Login to National Election'}
            {!isLoading && <ArrowRight className="ml-2 h-4 w-4" />}
          </Button>
        </form>
      </TabsContent>
      <TabsContent value="university" className="pt-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="student-id">Student ID</Label>
            <Input id="student-id" placeholder="Enter your Student ID" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="otp-uni">One-Time Password (OTP)</Label>
            <Input
              id="otp-uni"
              type="text"
              placeholder="Enter your OTP"
              required
            />
          </div>
          <Button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary hover:bg-primary/90"
          >
            {isLoading ? 'Verifying...' : 'Login to University Election'}
            {!isLoading && <ArrowRight className="ml-2 h-4 w-4" />}
          </Button>
        </form>
      </TabsContent>
    </Tabs>
  );
}
