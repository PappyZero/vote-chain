import { ShieldCheck } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { LoginForm } from '@/components/auth/login-form';

export default function LoginPage() {
  return (
    <div className="dark:bg-background">
      <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4 pattern-dots pattern-green-200 pattern-bg-white pattern-size-4 pattern-opacity-20 dark:pattern-gray-800 dark:pattern-bg-background">
        <div className="flex flex-col items-center space-y-4 text-center">
          <div className="flex items-center space-x-3">
            <ShieldCheck className="h-12 w-12 text-primary" />
            <h1 className="text-5xl font-headline font-bold text-primary">
              VoteChain
            </h1>
          </div>
          <p className="max-w-xl text-lg text-muted-foreground">
            Secure and Transparent Voting Powered by Blockchain Technology.
          </p>
        </div>
        <Card className="mt-8 w-full max-w-md shadow-2xl">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">
              Voter Authentication
            </CardTitle>
            <CardDescription>
              Select your election type to proceed.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <LoginForm />
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
