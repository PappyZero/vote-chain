import { GraduationCap } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { UniversityLoginForm } from '@/components/auth/university-login-form';
import Link from 'next/link';

export default function UniversityLoginPage() {
  return (
    <div className="dark:bg-background">
      <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
        <div className="flex flex-col items-center space-y-4 text-center">
          <Link href="/" className="flex items-center space-x-3">
            <GraduationCap className="h-12 w-12 text-primary" />
            <h1 className="text-5xl font-headline font-bold text-primary">
              VoteChain
            </h1>
          </Link>
          <p className="max-w-xl text-lg text-muted-foreground">
            Secure and Transparent Voting Powered by Blockchain Technology.
          </p>
        </div>
        <Card className="mt-8 w-full max-w-md shadow-2xl">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">
              University Voter Authentication
            </CardTitle>
            <CardDescription>
              Enter your Student ID to proceed.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <UniversityLoginForm />
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
