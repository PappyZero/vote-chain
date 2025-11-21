'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import {
  FileScan,
  LayoutDashboard,
  LogOut,
  Menu,
  ShieldCheck,
  User,
  Loader2,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { useEffect } from 'react';
import { useAuth, useFirestore, useUser } from '@/firebase';
import { seedDatabase } from '@/lib/seed-db';
import { signOut } from 'firebase/auth';

const navItems = [
  {
    href: '/app/dashboard',
    icon: LayoutDashboard,
    label: 'Dashboard',
  },
  {
    href: '/app/document-verification',
    icon: FileScan,
    label: 'Document Verification',
  },
];

export default function AppLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const firestore = useFirestore();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  useEffect(() => {
    if (firestore && user) {
      // Check a flag to see if we've seeded for this user before
      const hasSeededKey = `hasSeeded_${user.uid}`;
      if (!sessionStorage.getItem(hasSeededKey)) {
        seedDatabase(firestore);
        sessionStorage.setItem(hasSeededKey, 'true');
      }
    }
  }, [firestore, user]);

  const handleLogout = async () => {
    if (!auth) return;
    await signOut(auth);
    // Clear the seeding flag on logout
    if (user) {
      sessionStorage.removeItem(`hasSeeded_${user.uid}`);
    }
    router.push('/');
  };

  if (isUserLoading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  const navLinks = (
    <nav className="grid items-start gap-2 px-2 text-sm font-medium lg:px-4">
      {navItems.map(({ href, icon: Icon, label }) => (
        <Link
          key={href}
          href={href}
          className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-all ${
            pathname === href
              ? 'bg-accent text-accent-foreground'
              : 'text-muted-foreground hover:text-primary'
          }`}
        >
          <Icon className="h-4 w-4" />
          {label}
        </Link>
      ))}
    </nav>
  );

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-muted/40 md:block">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
            <Link
              href="/app/dashboard"
              className="flex items-center gap-2 font-semibold"
            >
              <ShieldCheck className="h-6 w-6 text-primary" />
              <span className="font-headline text-primary">VoteChain</span>
            </Link>
          </div>
          <div className="flex-1">{navLinks}</div>
          <div className="mt-auto p-4">
            <Button
              onClick={handleLogout}
              variant="secondary"
              className="w-full justify-start"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
      </div>
      <div className="flex flex-col">
        <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="shrink-0 md:hidden"
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col">
              <nav className="grid gap-2 text-lg font-medium">
                <Link
                  href="/app/dashboard"
                  className="mb-4 flex items-center gap-2 text-lg font-semibold"
                >
                  <ShieldCheck className="h-6 w-6 text-primary" />
                  <span className="sr-only">VoteChain</span>
                </Link>
                {navItems.map(({ href, icon: Icon, label }) => (
                  <Link
                    key={href}
                    href={href}
                    className={`mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 ${
                      pathname === href
                        ? 'bg-muted text-primary'
                        : 'text-muted-foreground hover:text-primary'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    {label}
                  </Link>
                ))}
              </nav>
              <div className="mt-auto">
                <Button
                  onClick={handleLogout}
                  variant="secondary"
                  className="w-full justify-start"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </Button>
              </div>
            </SheetContent>
          </Sheet>
          <div className="w-full flex-1" />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="secondary"
                size="icon"
                className="rounded-full"
              >
                <Avatar>
                  <AvatarImage
                    src="https://picsum.photos/seed/voter/40/40"
                    data-ai-hint="person face"
                  />
                  <AvatarFallback>
                    <User />
                  </AvatarFallback>
                </Avatar>
                <span className="sr-only">Toggle user menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuItem>Support</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout}>Logout</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
