import Link from 'next/link';
import {
  GraduationCap,
  Shield,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function PortalPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background text-foreground">
      <main className="flex flex-1 flex-col items-center justify-center p-4 text-center">
        <h1 className="text-5xl font-bold md:text-7xl">
          Secure. Transparent. <br />
          <span className="text-primary">Verifiable.</span>
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          VOTE CHAIN powers the next generation of democratic processes using
          blockchain technology. Select your portal to begin.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <Card className="group relative w-full max-w-sm overflow-hidden text-left shadow-lg transition-transform duration-300 hover:-translate-y-2">
            <CardHeader className="relative z-10">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100">
                <GraduationCap className="h-6 w-6 text-blue-600" />
              </div>
              <CardTitle className="text-xl font-bold">
                UniVote Institution
              </CardTitle>
            </CardHeader>
            <CardContent className="relative z-10">
              <CardDescription>
                For Universities, Faculties, and Student Unions. Login with
                Student ID.
              </CardDescription>
              <Link
                href="/login/university"
                className="mt-6 inline-flex items-center font-semibold text-primary"
              >
                Enter Portal <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </CardContent>
            <div className="absolute -right-12 -top-12 z-0 h-40 w-40 rounded-full bg-blue-50/50 transition-transform duration-500 group-hover:scale-[8]"></div>
            <GraduationCap className="absolute -right-4 -top-4 z-0 h-24 w-24 text-blue-100/50 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
          </Card>

          <Card className="group relative w-full max-w-sm overflow-hidden text-left shadow-lg transition-transform duration-300 hover:-translate-y-2">
            <CardHeader className="relative z-10">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-green-100">
                <Shield className="h-6 w-6 text-green-600" />
              </div>
              <CardTitle className="text-xl font-bold">
                Vote-E-9ja National
              </CardTitle>
            </CardHeader>
            <CardContent className="relative z-10">
              <CardDescription>
                For National, State, and Local Government Elections. Login with
                PVC.
              </CardDescription>
              <Link
                href="/login/national"
                className="mt-6 inline-flex items-center font-semibold text-primary"
              >
                Enter Portal <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </CardContent>
            <div className="absolute -right-12 -top-12 z-0 h-40 w-40 rounded-full bg-green-50/50 transition-transform duration-500 group-hover:scale-[8]"></div>
            <Shield className="absolute -right-4 -top-4 z-0 h-24 w-24 text-green-100/50 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
          </Card>
        </div>
      </main>

      <footer className="w-full p-8 text-center">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm text-muted-foreground">
          <span className="inline-flex items-center">
            <CheckCircle2 className="mr-2 h-4 w-4 text-green-500" />
            Immutable Ledger
          </span>
          <span className="inline-flex items-center">
            <CheckCircle2 className="mr-2 h-4 w-4 text-green-500" />
            Privacy Preserved
          </span>
          <span className="inline-flex items-center">
            <CheckCircle2 className="mr-2 h-4 w-4 text-green-500" />
            Real-time Audit
          </span>
        </div>
      </footer>
    </div>
  );
}
