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
import { useState, useEffect } from 'react';
import { useAuth, useUser } from '@/firebase';
import { signInAnonymously } from 'firebase/auth';
import { useToast } from '@/hooks/use-toast';

export function LoginForm() {
  const router = useRouter();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [isRedirecting, setIsRedirecting] = useState(false);

  useEffect(() => {
    // If user is logged in, redirect to dashboard
    if (!isUserLoading && user) {
      setIsRedirecting(true);
      router.push('/app/dashboard');
    }
  }, [user, isUserLoading, router]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!auth) {
      toast({
        variant: 'destructive',
        title: 'Authentication Failed',
        description: 'Firebase auth service is not available.',
      });
      return;
    }
    setIsLoading(true);

    try {
      await signInAnonymously(auth);
      // The useEffect above will handle the redirect once the user state is updated.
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
  
  const isProcessing = isLoading || isRedirecting;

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
            disabled={isProcessing}
            className="w-full bg-primary hover:bg-primary/90"
          >
            {isProcessing ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              'Login to National Election'
            )}
            {!isProcessing && <ArrowRight className="ml-2 h-4 w-4" />}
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
            disabled={isProcessing}
            className="w-full bg-primary hover:bg-primary/90"
          >
            {isProcessing ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              'Login to University Election'
            )}
            {!isProcessing && <ArrowRight className="ml-2 h-4 w-4" />}
          </Button>
        </form>
      </TabsContent>
    </Tabs>
  );
}
