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
import { ArrowRight, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '@/firebase';
import { signInAnonymously } from 'firebase/auth';
import { useToast } from '@/hooks/use-toast';

export function LoginForm() {
  const router = useRouter();
  const auth = useAuth();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await signInAnonymously(auth);
      // The onAuthStateChanged listener in the provider will handle the redirect.
      // For this demo, we'll redirect manually after a short delay to simulate.
      setTimeout(() => {
        router.push('/app/dashboard');
      }, 1000);
    } catch (error) {
      console.error('Anonymous sign-in failed:', error);
      toast({
        variant: 'destructive',
        title: 'Authentication Failed',
        description: 'Could not log in. Please try again.',
      });
      setIsLoading(false);
    }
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
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              'Login to National Election'
            )}
            {!isLoading && <ArrowRight className="ml-2 h-4 w-4" />}
          </Button>
        </form>
      </TabsContent>
      <TabsContent value="university" className="pt-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="student-id">Student ID</Label>
            <Input
              id="student-id"
              placeholder="Enter your Student ID"
              required
            />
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
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              'Login to University Election'
            )}
            {!isLoading && <ArrowRight className="ml-2 h-4 w-4" />}
          </Button>
        </form>
      </TabsContent>
    </Tabs>
  );
}
