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
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import {
  FileScan,
  LayoutDashboard,
  LogOut,
  Menu,
  ShieldCheck,
  User,
  Users,
  Settings,
  History,
  Monitor,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';
import type { User as AuthUser } from '@/lib/mock-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

const voterNavItems = [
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

const adminNavItems = [
  {
    href: '/app/admin/dashboard',
    icon: LayoutDashboard,
    label: 'Overview',
  },
  {
    href: '/app/admin/elections',
    icon: ShieldCheck,
    label: 'Election Management',
  },
  {
    href: '/app/admin/users',
    icon: Users,
    label: 'User Management',
  },
  {
    href: '/app/admin/audit-log',
    icon: History,
    label: 'Audit Log',
  },
  {
    href: '/app/admin/settings',
    icon: Settings,
    label: 'Settings',
  },
];

const officerNavItems = [
  {
    href: '/app/officer/dashboard',
    icon: LayoutDashboard,
    label: 'Kiosk Dashboard',
  },
  {
    href: '/app/document-verification',
    icon: FileScan,
    label: 'Document Verification',
  },
  {
    href: '/app/officer/settings',
    icon: Settings,
    label: 'Settings',
  },
];

export default function AppLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [navItems, setNavItems] = useState(voterNavItems);

  const userAvatar = PlaceHolderImages.find((img) => img.id === 'user-avatar');

  useEffect(() => {
    const storedUser = sessionStorage.getItem('votechain-user');
    if (storedUser) {
      const parsedUser: AuthUser = JSON.parse(storedUser);
      setUser(parsedUser);
      if (parsedUser.role.includes('admin')) {
        setNavItems(adminNavItems);
      } else if (parsedUser.role.includes('officer')) {
        setNavItems(officerNavItems);
      } else {
        setNavItems(voterNavItems);
      }
    } else {
      router.push('/');
    }
  }, [router]);

  const handleLogout = async () => {
    sessionStorage.removeItem('votechain-user');
    router.push('/');
  };

  const navLinks = (
    <nav className="grid items-start gap-2 px-2 text-sm font-medium lg:px-4">
      {navItems.map(({ href, icon: Icon, label }) => {
        const isActive = pathname.startsWith(href);
        const isNational = user?.type === 'national';
        const activeClass = isNational
          ? 'bg-accent-light text-accent-foreground'
          : 'bg-primary text-primary-foreground';
        
        const hoverClass = isNational
          ? 'hover:bg-accent hover:text-accent-foreground'
          : 'hover:text-primary';

        return (
          <Link
            key={href}
            href={href}
            className={cn(
              'flex items-center gap-3 rounded-lg px-3 py-2 transition-all',
              isActive
                ? activeClass
                : `text-muted-foreground ${hoverClass}`
            )}
          >
            <Icon className="h-4 w-4" />
            {label}
          </Link>
        );
      })}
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
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              <nav className="grid gap-2 text-lg font-medium">
                <Link
                  href="/app/dashboard"
                  className="mb-4 flex items-center gap-2 text-lg font-semibold"
                >
                  <ShieldCheck className="h-6 w-6 text-primary" />
                  <span className="sr-only">VoteChain</span>
                </Link>
                {navItems.map(({ href, icon: Icon, label }) => {
                  const isActive = pathname.startsWith(href);
                  const isNational = user?.type === 'national';
                   const activeClass = isNational
                    ? 'bg-accent-light text-accent-foreground'
                    : 'bg-primary text-primary-foreground';
                  const hoverClass = isNational
                    ? 'hover:bg-accent hover:text-accent-foreground'
                    : 'hover:text-primary';
                  return (
                    <Link
                      key={href}
                      href={href}
                      className={cn(
                        'mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2',
                        isActive
                          ? activeClass
                          : `text-muted-foreground ${hoverClass}`
                      )}
                    >
                      <Icon className="h-5 w-5" />
                      {label}
                    </Link>
                  );
                })}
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
                  {userAvatar && (
                    <AvatarImage
                      src={userAvatar.imageUrl}
                      data-ai-hint={userAvatar.imageHint}
                    />
                  )}
                  <AvatarFallback>
                    <User />
                  </AvatarFallback>
                </Avatar>
                <span className="sr-only">Toggle user menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>
                {user?.name} ({user?.role.join(', ')})
              </DropdownMenuLabel>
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
