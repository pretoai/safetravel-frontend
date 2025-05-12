
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useToast } from "@/components/ui/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SignUpForm from "@/components/auth/SignUpForm";
import LoginForm from "@/components/auth/LoginForm";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const Auth = () => {
  const [activeTab, setActiveTab] = useState("signup");
  const { toast } = useToast();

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
          
          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-center text-sm text-gray-500">
              <span role="img" aria-label="secure">🔒</span> Your data is secure and encrypted. We prioritize the privacy and safety of our users.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
