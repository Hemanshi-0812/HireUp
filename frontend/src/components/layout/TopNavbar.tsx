import React from 'react';
import { useDispatch } from 'react-redux';
import { toggleSidebar } from '@/store';
import { useTheme } from 'next-themes';
import { Link } from 'react-router-dom';
import { getStoredUser, clearAuthSession } from '@/features/auth/authApi';
import { 
  Menu, 
  Search, 
  Bell, 
  Moon, 
  Sun, 
  LogOut, 
  User,
  Settings
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

export function TopNavbar() {
  const dispatch = useDispatch();
  const { theme, setTheme } = useTheme();
  const user = getStoredUser();
  const initials = user?.name
    ? user.name.split(' ').map((part: string) => part[0]).join('').slice(0, 2).toUpperCase()
    : 'HU';

  return (
    <header className="h-16 px-4 md:px-6 flex items-center justify-between border-b border-slate-200/50 dark:border-slate-800/50 sticky top-0 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md z-10">
      <div className="flex items-center flex-1">
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={() => dispatch(toggleSidebar())}
          className="mr-2 md:mr-4 shrink-0 text-muted-foreground hover:text-foreground"
        >
          <Menu className="w-5 h-5" />
        </Button>
        
        {/* Global Search */}
        <div className="relative max-w-md w-full hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search jobs, skills, or applications..."
            className="w-full pl-9 pr-4 py-2 bg-muted/50 border-none rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-muted-foreground"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        {/* Dark Mode Toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="text-muted-foreground hover:text-foreground shrink-0"
        >
          <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">Toggle theme</span>
        </Button>

        {/* Notification Center */}
        <DropdownMenu>
          {/* @ts-ignore */}
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-foreground shrink-0">
              <Bell className="w-5 h-5" />
              <Badge className="absolute top-1 right-1 h-4 w-4 p-0 flex items-center justify-center bg-destructive text-destructive-foreground text-[10px]">3</Badge>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel>Notifications</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <div className="max-h-80 overflow-y-auto">
              {/* Placeholder Notifications */}
              <DropdownMenuItem className="flex flex-col items-start p-4 cursor-pointer">
                <span className="font-semibold text-sm">Application Update</span>
                <span className="text-xs text-muted-foreground mt-1">Your application for Senior Frontend Engineer is under review.</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex flex-col items-start p-4 cursor-pointer">
                <span className="font-semibold text-sm">New Job Match</span>
                <span className="text-xs text-muted-foreground mt-1">You have a 92% match for a new role at TechCorp.</span>
              </DropdownMenuItem>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="justify-center text-primary font-medium cursor-pointer">
              View all notifications
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Profile Dropdown */}
        <DropdownMenu>
          {/* @ts-ignore */}
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-9 w-9 rounded-full ml-2 shrink-0">
              <Avatar className="h-9 w-9">
                <AvatarImage src={user?.avatar || ''} alt={user?.name || 'User'} />
                <AvatarFallback className="bg-primary/10 text-primary font-semibold">{initials}</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">{user?.name || 'Guest User'}</p>
                <p className="text-xs leading-none text-muted-foreground">{user?.email || 'Sign in to sync your data'}</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {/* @ts-ignore */}
            <DropdownMenuItem asChild className="cursor-pointer">
              <Link to="/candidate/profile">
                <User className="mr-2 h-4 w-4" />
                <span>Profile</span>
              </Link>
            </DropdownMenuItem>
            {/* @ts-ignore */}
            <DropdownMenuItem asChild className="cursor-pointer">
              <Link to="/candidate/settings">
                <Settings className="mr-2 h-4 w-4" />
                <span>Settings</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            {/* @ts-ignore */}
            <DropdownMenuItem asChild className="cursor-pointer text-destructive focus:text-destructive focus:bg-destructive/10">
              <Link to="/auth" onClick={() => clearAuthSession()}>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
