'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowRight, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { authenticateUser } from '@/lib/mock-data';

export function UniversityLoginForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    const formData = new FormData(e.currentTarget);
    const studentId = formData.get('student-id') as string;
    const otp = formData.get('otp-uni') as string;

    try {
      const user = await authenticateUser(studentId, otp, 'university');
      if (user) {
        sessionStorage.setItem('votechain-user', JSON.stringify(user));
        if (user.role.includes('admin')) {
          router.push('/app/admin/dashboard');
        } else if (user.role.includes('officer')) {
          router.push('/app/officer/dashboard');
        } else {
          router.push('/app/dashboard');
        }
      } else {
        toast({
          variant: 'destructive',
          title: 'Authentication Failed',
          description: 'Invalid Student ID or OTP. Please try again.',
        });
        setIsLoading(false);
      }
    } catch (error) {
      console.error('Login failed:', error);
      toast({
        variant: 'destructive',
        title: 'Authentication Failed',
        description: 'Could not log in. Please try again.',
      });
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 pt-4">
      <div className="space-y-2">
        <Label htmlFor="student-id">Student ID</Label>
        <Input
          id="student-id"
          name="student-id"
          placeholder="Enter your Student ID"
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="otp-uni">One-Time Password (OTP)</Label>
        <Input
          id="otp-uni"
          name="otp-uni"
          type="password"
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
  );
}
