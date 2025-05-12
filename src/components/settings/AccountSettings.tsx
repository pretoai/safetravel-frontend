
import React, { useState } from "react";
import { 
  Card, 
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle 
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose
} from "@/components/ui/dialog";
import { Edit, User, Shield, AlertTriangle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const AccountSettings = () => {
  const { toast } = useToast();
  const [name, setName] = useState("Sarah Johnson");
  const [email, setEmail] = useState("sarah.johnson@example.com");
  const [profileCompletion, setProfileCompletion] = useState(75);

  const handleSaveProfile = () => {
    toast({
      title: "Profile Updated",
      description: "Your profile information has been updated successfully."
    });
  };

  const handleChangePassword = () => {
    toast({
      title: "Password Changed",
      description: "Your password has been changed successfully."
    });
  };

  return (
    <div className="space-y-6">
      {/* Profile Completion Card */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-[#9b87f5]" />
            Safety Profile
          </CardTitle>
          <CardDescription>
            Complete your safety profile to enhance your travel security
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <div className="flex justify-between text-sm mb-1">
              <span>Profile Completion</span>
              <span className="font-medium">{profileCompletion}%</span>
            </div>
            <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-[#9b87f5] rounded-full" 
                style={{ width: `${profileCompletion}%` }}
              />
            </div>
          </div>
          <Button variant="outline" className="w-full" onClick={() => {
            toast({
              title: "Safety Setup Wizard",
              description: "Complete your safety profile setup to unlock all safety features."
            });
          }}>
            Complete Safety Setup
          </Button>
        </CardContent>
      </Card>

      {/* Personal Information */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5 text-[#9b87f5]" />
            Account Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Profile Picture */}
          <div className="flex items-center justify-center mb-4">
            <div className="relative">
              <div className="h-24 w-24 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                {/* Placeholder or actual image */}
                <User className="h-12 w-12 text-gray-400" />
              </div>
              <Button 
                variant="outline" 
                size="icon" 
                className="absolute bottom-0 right-0 rounded-full h-8 w-8 bg-white shadow-md"
                onClick={() => toast({
                  title: "Profile Picture",
                  description: "Upload a new profile picture to personalize your account."
                })}
              >
                <Edit className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Full Name */}
          <div className="space-y-2">
            <Label htmlFor="fullName">Full Name</Label>
            <Input 
              id="fullName" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
            />
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <div className="flex gap-2">
              <Input 
                id="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                className="flex-1"
              />
              <Button 
                variant="outline"
                onClick={() => toast({
                  title: "Verify Email",
                  description: "A verification link has been sent to your email address."
                })}
              >
                Verify
              </Button>
            </div>
          </div>

          {/* Password Change */}
          <div className="space-y-2">
            <Label>Password</Label>
            <Button 
              variant="outline"
              className="w-full"
              onClick={handleChangePassword}
            >
              Change Password
            </Button>
          </div>

          <Button 
            className="w-full mt-4" 
            onClick={handleSaveProfile}
          >
            Save Changes
          </Button>
        </CardContent>
      </Card>

      {/* Account Deletion */}
      <Card className="border-red-100">
        <CardHeader className="pb-3">
          <CardTitle className="text-red-600 flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Delete Account
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-500 mb-4">
            Once you delete your account, all of your data will be permanently removed. This action cannot be undone.
          </p>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" className="w-full text-red-600 border-red-200 hover:bg-red-50">
                Delete Account
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Are you absolutely sure?</DialogTitle>
                <DialogDescription>
                  This action cannot be undone. This will permanently delete your account and remove your data from our servers.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DialogClose>
                <Button 
                  variant="destructive"
                  onClick={() => {
                    toast({
                      title: "Account Deleted",
                      description: "Your account has been successfully deleted."
                    });
                  }}
                >
                  Delete Account
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardContent>
      </Card>
    </div>
  );
};

export default AccountSettings;
