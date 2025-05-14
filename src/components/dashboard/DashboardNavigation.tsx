
import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Home, Search, Users, HelpCircle, Shield, MapPin, User } from 'lucide-react';

const DashboardNavigation = () => {
  const location = useLocation();
  
  // Navigation items with their paths and icons
  const navItems = [
    { path: '/dashboard', label: 'Home', icon: Home },
    { path: '/trip-planning', label: 'Trips', icon: MapPin },
    { path: '/search', label: 'Explore', icon: Search },
    { path: '/my-access', label: 'My Access', icon: User },
    { path: '/community', label: 'Community', icon: Users },
  ];
  
  // Check if the current path matches the nav item path
  const isActive = (path: string) => {
    return location.pathname === path;
  };

  // Hide navigation on landing page, auth pages, profile setup
  const hideNavigation = ['/auth', '/profile-setup', '/'].includes(location.pathname);
  
  if (hideNavigation) {
    return null;
  }
  
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 py-2 px-4 z-10">
      <div className="container mx-auto">
        <div className="flex justify-around items-center">
          {navItems.map((item, index) => {
            const active = isActive(item.path);
            const IconComponent = item.icon;
            
            return (
              <NavLink 
                to={item.path} 
                key={index}
                className="flex flex-col items-center justify-center"
              >
                <div className={`p-2 rounded-full ${active ? 'bg-primary text-white' : 'text-gray-500'}`}>
                  <IconComponent size={18} />
                </div>
                <span className={`text-xs mt-1 ${active ? 'text-primary font-medium' : 'text-gray-500'}`}>
                  {item.label}
                </span>
              </NavLink>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default DashboardNavigation;
