
import React from 'react';
import { Search, Heart, Settings, HelpCircle } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const DashboardNavigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const navItems = [
    { name: 'Explore', icon: Search, path: '/dashboard' },
    { name: 'Saved', icon: Heart, path: '/saved' },
    { name: 'Settings', icon: Settings, path: '/settings' },
    { name: 'Help', icon: HelpCircle, path: '/help' },
  ];
  
  const handleNavigation = (path: string) => {
    navigate(path);
  };
  
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-md px-6 py-2 z-40">
      <div className="flex items-center justify-between">
        {navItems.map((item) => (
          <button
            key={item.name}
            className={`flex flex-col items-center py-1 px-4 ${
              location.pathname === item.path 
                ? 'text-primary' 
                : 'text-gray-500 hover:text-primary'
            } transition-colors`}
            onClick={() => handleNavigation(item.path)}
          >
            <item.icon className="h-5 w-5 mb-1" />
            <span className="text-xs">{item.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default DashboardNavigation;
