
import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Shield, Users, MessageSquare, AlertTriangle, Heart, ThumbsUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const CommunityGuidelines = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F5F5F8]">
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
        <h1 className="text-xl font-semibold">Community Guidelines</h1>
        <div className="w-10"></div> {/* Spacer for centering title */}
      </div>

      {/* Main Content */}
      <div className="container max-w-2xl mx-auto px-4 py-6">
        <Card className="mb-6">
          <CardHeader className="bg-gradient-to-r from-[#E5DEFF] to-[#F2FCE2] pb-6">
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-2xl mb-2">Welcome to Our Community</CardTitle>
                <CardDescription className="text-gray-700">
                  Our community is built on trust, respect, and mutual support. 
                  These guidelines help ensure everyone has a safe and positive experience.
                </CardDescription>
              </div>
              <Shield className="h-10 w-10 text-[#9b87f5]" />
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-600 mb-6">
              As travelers supporting each other's safety, we're committed to creating 
              a respectful, inclusive space where everyone feels comfortable sharing
              experiences and asking questions.
            </p>
            
            <Separator className="my-6" />
            
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="bg-[#E5DEFF] p-3 rounded-full h-min">
                  <Users className="h-6 w-6 text-[#9b87f5]" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Respect & Inclusivity</h3>
                  <p className="text-gray-600">
                    Treat all community members with respect, regardless of their background,
                    identity, or experience level. Remember that cultural perspectives vary, 
                    and what's normal in one place may not be in another.
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="bg-[#F2FCE2] p-3 rounded-full h-min">
                  <MessageSquare className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Constructive Communication</h3>
                  <p className="text-gray-600">
                    Focus on being helpful and constructive. Share your experiences clearly 
                    and avoid dismissing others' concerns. Remember that safety perceptions 
                    are personal and valid.
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="bg-[#FEF7CD] p-3 rounded-full h-min">
                  <AlertTriangle className="h-6 w-6 text-amber-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Accurate Information</h3>
                  <p className="text-gray-600">
                    When sharing safety information, be specific and accurate. Distinguish 
                    between personal experience, things you've heard, and verified facts. 
                    Providing sources for claims is always appreciated.
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="bg-[#FFDEE2] p-3 rounded-full h-min">
                  <Heart className="h-6 w-6 text-pink-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Support Others</h3>
                  <p className="text-gray-600">
                    Our community thrives when we support each other. Offer empathy to those 
                    who have had difficult experiences, and celebrate positive outcomes. 
                    Remember we're here to help each other travel safely.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-xl">Content Policies</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-2">
              <div className="bg-red-100 p-1 rounded-full">
                <ThumbsUp className="h-4 w-4 text-red-600" />
              </div>
              <p className="text-gray-600 text-sm">
                <span className="font-medium">Prohibited:</span> Hate speech, discriminatory comments, harassment, 
                personal attacks, spam, explicit content, doxxing.
              </p>
            </div>
            
            <div className="flex items-start gap-2">
              <div className="bg-amber-100 p-1 rounded-full">
                <ThumbsUp className="h-4 w-4 text-amber-600 rotate-180" />
              </div>
              <p className="text-gray-600 text-sm">
                <span className="font-medium">Use Caution:</span> Discussing specific individuals or businesses by name, 
                sharing unverified incident reports, political discussions.
              </p>
            </div>
            
            <div className="flex items-start gap-2">
              <div className="bg-green-100 p-1 rounded-full">
                <ThumbsUp className="h-4 w-4 text-green-600" />
              </div>
              <p className="text-gray-600 text-sm">
                <span className="font-medium">Encouraged:</span> First-hand experiences, fact-based information, 
                constructive advice, questions, support for other travelers.
              </p>
            </div>
            
            <Separator className="my-4" />
            
            <p className="text-sm text-gray-600">
              Our moderation team reviews reports and may remove content that violates these guidelines.
              Repeated violations may result in temporary or permanent restrictions.
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Emergency Situations</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">
              This community is not a replacement for emergency services. If you're in immediate 
              danger, please contact local emergency services first.
            </p>
            
            <div className="bg-red-50 border border-red-100 p-4 rounded-md mb-4">
              <h4 className="font-medium text-red-700 mb-1">For immediate emergency help:</h4>
              <ul className="list-disc pl-4 text-sm text-gray-700 space-y-1">
                <li>Call local emergency services (911, 112, 999, etc.)</li>
                <li>Contact your country's embassy or consulate</li>
                <li>Use the Emergency Alert feature in the Safety section of this app</li>
              </ul>
            </div>
            
            <Button 
              className="w-full"
              onClick={() => navigate('/safety-analysis')}
            >
              View Safety Resources
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CommunityGuidelines;
