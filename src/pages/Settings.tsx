
import React, { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import DashboardNavigation from "@/components/dashboard/DashboardNavigation";
import AccountSettings from "@/components/settings/AccountSettings";
import PrivacySettings from "@/components/settings/PrivacySettings";
import NotificationSettings from "@/components/settings/NotificationSettings";
import AppPreferenceSettings from "@/components/settings/AppPreferenceSettings";
import SafetyNetworkSettings from "@/components/settings/SafetyNetworkSettings";
import { ArrowLeft, Shield, User, Bell, Settings as SettingsIcon, Users, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const Settings = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("account");

  const handleTabChange = (value: string) => {
    setActiveTab(value);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-teal-50 pb-16">
      {/* Header */}
      <div className="bg-white py-4 px-5 flex justify-between items-center shadow-sm sticky top-0 z-10">
        <Button 
          variant="ghost"
          size="icon"
          onClick={() => navigate(-1)}
          className="mr-2"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-xl font-semibold">Settings</h1>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate('/help')}
        >
          <HelpCircle className="h-5 w-5" />
        </Button>
      </div>

      {/* Settings Content */}
      <div className="container max-w-3xl mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
          <TabsList className="grid grid-cols-5 mb-6">
            <TabsTrigger value="account" className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <span className="hidden sm:inline">Account</span>
            </TabsTrigger>
            <TabsTrigger value="privacy" className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              <span className="hidden sm:inline">Privacy</span>
            </TabsTrigger>
            <TabsTrigger value="safety-network" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <span className="hidden sm:inline">Safety Network</span>
            </TabsTrigger>
            <TabsTrigger value="notifications" className="flex items-center gap-2">
              <Bell className="h-4 w-4" />
              <span className="hidden sm:inline">Notifications</span>
            </TabsTrigger>
            <TabsTrigger value="app" className="flex items-center gap-2">
              <SettingsIcon className="h-4 w-4" />
              <span className="hidden sm:inline">App</span>
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="account">
            <AccountSettings />
          </TabsContent>
          
          <TabsContent value="privacy">
            <PrivacySettings />
          </TabsContent>
          
          <TabsContent value="safety-network">
            <SafetyNetworkSettings />
          </TabsContent>
          
          <TabsContent value="notifications">
            <NotificationSettings />
          </TabsContent>
          
          <TabsContent value="app">
            <AppPreferenceSettings />
          </TabsContent>
        </Tabs>
        
        {/* Help button */}
        <div className="mt-8 text-center">
          <Button 
            variant="outline"
            onClick={() => navigate('/help')}
            className="text-[#9b87f5]"
          >
            <HelpCircle className="mr-2 h-4 w-4" />
            Help & Support
          </Button>
        </div>
      </div>

      {/* Bottom Navigation */}
      <DashboardNavigation />
    </div>
  );
};

export default Settings;
