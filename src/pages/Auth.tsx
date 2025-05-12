
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useToast } from "@/components/ui/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SignUpForm from "@/components/auth/SignUpForm";
import LoginForm from "@/components/auth/LoginForm";
import { ArrowLeft, Shield, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const Auth = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const tabFromUrl = queryParams.get('tab');
  
  const [activeTab, setActiveTab] = useState(tabFromUrl === 'login' ? 'login' : 'signup');
  const { toast } = useToast();

  useEffect(() => {
    // Update the active tab when the URL query parameter changes
    if (tabFromUrl === 'login' || tabFromUrl === 'signup') {
      setActiveTab(tabFromUrl);
    }
  }, [tabFromUrl]);

  const handleTabChange = (value: string) => {
    setActiveTab(value);
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-purple-50 to-teal-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 flex items-center justify-between">
          <Link to="/">
            <Button variant="ghost" size="sm" className="gap-1">
              <ArrowLeft size={16} />
              Back to Home
            </Button>
          </Link>
          
          <Link to="/" className="flex items-center">
            <h2 className="font-montserrat text-2xl font-bold text-primary">Preto.ai</h2>
          </Link>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
          <Tabs defaultValue={activeTab} onValueChange={handleTabChange} className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="signup">Sign Up</TabsTrigger>
              <TabsTrigger value="login">Log In</TabsTrigger>
            </TabsList>
            
            <TabsContent value="signup">
              <SignUpForm />
            </TabsContent>
            
            <TabsContent value="login">
              <LoginForm />
            </TabsContent>
          </Tabs>
          
          <div className="mt-8 pt-6 border-t border-gray-200 space-y-4">
            <div className="flex items-center gap-2 bg-primary/5 p-3 rounded-lg">
              <Shield className="h-5 w-5 text-primary flex-shrink-0" />
              <p className="text-sm text-gray-600">
                <span className="font-medium">Enhanced Security:</span> Your data is encrypted and we never share your personal information.
              </p>
            </div>
            
            <div className="flex items-center gap-2">
              <Globe className="h-5 w-5 text-primary flex-shrink-0" />
              <p className="text-sm text-gray-600">
                Join over <Badge variant="outline" className="font-semibold">5,000+</Badge> women traveling safely with Preto.ai
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
