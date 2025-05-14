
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
import TopNavigation from "./components/navigation/TopNavigation";
import HelpChatButton from "./components/help/HelpChatButton";
import ThreadView from "./pages/ThreadView";
import CreatePost from "./pages/CreatePost";
import CommunityGuidelines from "./pages/CommunityGuidelines";
import CategoryView from "./pages/CategoryView";

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <BrowserRouter>
          <TopNavigation />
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
            
            {/* Community Forum Pages */}
            <Route path="/community" element={<Community />} />
            <Route path="/thread/:threadId" element={<ThreadView />} />
            <Route path="/create-post" element={<CreatePost />} />
            <Route path="/community-guidelines" element={<CommunityGuidelines />} />
            <Route path="/category/:categoryId" element={<CategoryView />} />
            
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
