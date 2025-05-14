
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Auth from "./pages/Auth";
import ProfileSetup from "./pages/ProfileSetup";
import Dashboard from "./pages/Dashboard";
import Search from "./pages/Search";
import DestinationDetail from "./pages/DestinationDetail";
import SafetyAnalysis from "./pages/SafetyAnalysis";
import Settings from "./pages/Settings";
import HelpFAQ from "./pages/HelpFAQ";
import Community from "./pages/Community";
import TripPlanning from "./pages/TripPlanning";
import DashboardNavigation from "./components/dashboard/DashboardNavigation";
import HelpChatButton from "./components/help/HelpChatButton";

const queryClient = new QueryClient();

// Helper function to determine if we should show the navigation bar
const shouldShowNavigation = (pathname: string) => {
  const dashboardRoutes = [
    '/dashboard',
    '/search',
    '/settings',
    '/safety-analysis',
    '/trip-planning',
    '/destination',
    '/help',
    '/community',
    '/saved',
  ];
  
  // Check if the current path starts with any of the dashboard routes
  return dashboardRoutes.some(route => 
    pathname === route || pathname.startsWith(`${route}/`));
};

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/profile-setup" element={<ProfileSetup />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/saved" element={<Dashboard />} />
            <Route path="/settings" element={<Settings />} />
            
            {/* New Routes for Search Workflow */}
            <Route path="/search" element={<Search />} />
            <Route path="/destination/:id" element={<DestinationDetail />} />
            <Route path="/safety-analysis" element={<SafetyAnalysis />} />
            
            {/* Trip Planning Route */}
            <Route path="/trip-planning" element={<TripPlanning />} />
            
            {/* Help & FAQ Page */}
            <Route path="/help" element={<HelpFAQ />} />
            
            {/* Community Forum Page */}
            <Route path="/community" element={<Community />} />
            
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          <DashboardNavigation />
          <HelpChatButton />
          <Toaster />
          <Sonner />
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
