'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowRight, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

export function NationalLoginForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      try {
        // In a real app, you'd handle authentication here.
        router.push('/app/dashboard');
      } catch (error) {
        console.error('Login failed:', error);
        toast({
          variant: 'destructive',
          title: 'Authentication Failed',
          description: 'Could not log in. Please try again.',
        });
        setIsLoading(false);
      }
    }, 1000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 pt-4">
      <div className="space-y-2">
        <Label htmlFor="pvc">PVC Number</Label>
        <Input id="pvc" placeholder="Enter your PVC Number" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="otp-national">One-Time Password (OTP)</Label>
        <Input
          id="otp-national"
          type="text"
          placeholder="Enter your OTP"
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
  );
}
