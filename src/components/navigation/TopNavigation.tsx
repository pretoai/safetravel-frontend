
import React from 'react';
import { useLocation } from 'react-router-dom';
import { Bell, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { toast } from '@/hooks/use-toast';

const TopNavigation = () => {
  const location = useLocation();
  
  // Function to get page title based on current route
  const getPageTitle = () => {
    const path = location.pathname;
    
    if (path === '/dashboard') return 'Your Dashboard';
    if (path === '/search') return 'Explore Destinations';
    if (path === '/safety-analysis') return 'Safety Analysis';
    if (path === '/trip-planning') return 'Trip Planning';
    if (path === '/community') return 'Community';
    if (path === '/settings') return 'Settings';
    if (path === '/help') return 'Help & FAQ';
    if (path.startsWith('/destination/')) return 'Destination Details';
    if (path === '/my-access') return 'My Access';
    
    return 'SafeTravel';
  };
  
  const handleLogout = () => {
    toast({
      title: "Logged out",
      description: "You have been successfully logged out"
    });
    // In a real app, this would handle actual logout logic
  };
  
  // Updated condition to NOT hide navigation on dashboard page
  const hideNavigation = ['/auth', '/profile-setup', '/'].includes(location.pathname);
  
  if (hideNavigation) {
    return null;
  }
  
  return (
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-800">{getPageTitle()}</h1>
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="icon" onClick={() => toast({ title: "Notifications", description: "You have no new notifications" })}>
            <Bell className="h-5 w-5 text-gray-600" />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full bg-primary text-white">
                JD
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => window.location.href = '/settings'}>
                Profile Settings
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => window.location.href = '/safety-analysis'}>
                Safety Preferences
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleLogout}>
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
};

export default TopNavigation;
