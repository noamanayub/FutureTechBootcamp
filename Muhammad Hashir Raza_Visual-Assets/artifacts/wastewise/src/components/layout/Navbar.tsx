import React, { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Leaf, Menu, X, Bell } from 'lucide-react';
import { useListNotifications } from '@workspace/api-client-react';

export function Navbar() {
  const { user, isAuthenticated, isAdmin, logout, token } = useAuth();
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const { data: notificationsData } = useListNotifications({
    query: {
      enabled: !!token
    }
  });

  const unreadCount = notificationsData?.data?.filter(n => !n.isRead).length || 0;

  const closeMenu = () => setIsMobileMenuOpen(false);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Map', href: '/map' },
    { label: 'Schedule', href: '/schedule' },
    { label: 'Guide', href: '/recycling-guide' },
    { label: 'Centers', href: '/recycling-centers' },
    { label: 'Community', href: '/community' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2" onClick={closeMenu}>
          <div className="bg-primary p-1.5 rounded-lg">
            <Leaf className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-foreground">WasteWise</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link 
              key={link.href} 
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-primary ${location === link.href ? 'text-primary' : 'text-muted-foreground'}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Link href="/report">
            <Button variant="default" className="font-semibold shadow-sm hover-elevate">
              Report Issue
            </Button>
          </Link>
          
          {isAuthenticated ? (
            <div className="flex items-center gap-2">
              <Link href="/dashboard" className="relative p-2 text-muted-foreground hover:text-foreground transition-colors">
                <Bell className="h-5 w-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 flex h-2.5 w-2.5 rounded-full bg-destructive" />
                )}
              </Link>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                    <Avatar className="h-9 w-9 border border-border">
                      <AvatarFallback className="bg-primary/10 text-primary font-medium">
                        {user?.name?.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <div className="flex items-center justify-start gap-2 p-2">
                    <div className="flex flex-col space-y-0.5 leading-none">
                      <p className="font-medium text-sm">{user?.name}</p>
                      <p className="w-[200px] truncate text-xs text-muted-foreground">
                        {user?.email}
                      </p>
                    </div>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard" className="w-full cursor-pointer">Dashboard</Link>
                  </DropdownMenuItem>
                  {isAdmin && (
                    <DropdownMenuItem asChild>
                      <Link href="/admin" className="w-full cursor-pointer">Admin Portal</Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem 
                    className="text-destructive focus:text-destructive cursor-pointer"
                    onClick={() => logout()}
                  >
                    Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          ) : (
            <Link href="/login">
              <Button variant="outline" className="font-semibold">Log in</Button>
            </Link>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden p-2 text-foreground"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-b border-border bg-background">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                onClick={closeMenu}
                className={`text-sm font-medium p-2 rounded-md ${location === link.href ? 'bg-primary/10 text-primary' : 'text-foreground'}`}
              >
                {link.label}
              </Link>
            ))}
            <div className="h-px bg-border my-2" />
            <Link href="/report" onClick={closeMenu}>
              <Button className="w-full justify-start">Report Issue</Button>
            </Link>
            {isAuthenticated ? (
              <>
                <Link href="/dashboard" onClick={closeMenu}>
                  <Button variant="outline" className="w-full justify-start">Dashboard</Button>
                </Link>
                {isAdmin && (
                  <Link href="/admin" onClick={closeMenu}>
                    <Button variant="outline" className="w-full justify-start">Admin Portal</Button>
                  </Link>
                )}
                <Button variant="ghost" className="w-full justify-start text-destructive" onClick={() => { logout(); closeMenu(); }}>
                  Log out
                </Button>
              </>
            ) : (
              <Link href="/login" onClick={closeMenu}>
                <Button variant="outline" className="w-full justify-start">Log in</Button>
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}