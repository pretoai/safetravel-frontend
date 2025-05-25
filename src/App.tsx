
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import ProfileSetup from "./pages/ProfileSetup";
import Search from "./pages/Search";
import Settings from "./pages/Settings";
import DestinationDetail from "./pages/DestinationDetail";
import SafetyAnalysis from "./pages/SafetyAnalysis";
import HelpFAQ from "./pages/HelpFAQ";
import TripPlanning from "./pages/TripPlanning";
import Community from "./pages/Community";
import CategoryView from "./pages/CategoryView";
import ThreadView from "./pages/ThreadView";
import CommunityGuidelines from "./pages/CommunityGuidelines";
import CreatePost from "./pages/CreatePost";
import MyAccess from "./pages/MyAccess";
import PackSelection from "./pages/PackSelection";
import PurchaseConfirmation from "./pages/PurchaseConfirmation";
import TopNavigation from "./components/navigation/TopNavigation";
import DashboardNavigation from "./components/dashboard/DashboardNavigation";
import TripHistory from "./pages/TripHistory";
import TripDetails from "./pages/TripDetails";

// New pages
import About from "./pages/About";
import Features from "./pages/Features";
import Pricing from "./pages/Pricing";
import Blog from "./pages/Blog";
import SafetyTips from "./pages/SafetyTips";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import CookiePolicy from "./pages/CookiePolicy";
import ContactUs from "./pages/ContactUs";

import "./App.css";

function App() {
  return (
    <Router>
      <TopNavigation />
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/login" element={<Auth />} />
        <Route path="/signup" element={<Auth />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile-setup" element={<ProfileSetup />} />
        <Route path="/search" element={<Search />} />
        <Route path="/destination/:id" element={<DestinationDetail />} />
        <Route path="/safety-analysis" element={<SafetyAnalysis />} />
        <Route path="/help" element={<HelpFAQ />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/trip-planning" element={<TripPlanning />} />
        <Route path="/trip-history" element={<TripHistory />} />
        <Route path="/trip-details/:id" element={<TripDetails />} />
        <Route path="/community" element={<Community />} />
        <Route path="/category/:id" element={<CategoryView />} />
        <Route path="/thread/:id" element={<ThreadView />} />
        <Route path="/community-guidelines" element={<CommunityGuidelines />} />
        <Route path="/create-post" element={<CreatePost />} />
        
        {/* Monetization routes */}
        <Route path="/my-access" element={<MyAccess />} />
        <Route path="/pack-selection" element={<PackSelection />} />
        <Route path="/purchase-confirmation" element={<PurchaseConfirmation />} />
        
        {/* New static pages */}
        <Route path="/about" element={<About />} />
        <Route path="/features" element={<Features />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/safety-tips" element={<SafetyTips />} />
        <Route path="/faq" element={<HelpFAQ />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsOfService />} />
        <Route path="/cookies" element={<CookiePolicy />} />
        <Route path="/contact" element={<ContactUs />} />
        
        <Route path="*" element={<NotFound />} />
      </Routes>
      <DashboardNavigation />
    </Router>
  );
}

export default App;
