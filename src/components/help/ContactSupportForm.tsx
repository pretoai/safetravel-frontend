
import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { MessageCircle, Clock, Phone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ContactSupportForm = () => {
  const { toast } = useToast();
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [issueType, setIssueType] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Support request submitted",
        description: `Your request #${Math.floor(Math.random() * 100000)} has been received. We'll respond shortly.`,
      });
      
      // Reset form
      setSubject("");
      setMessage("");
      setIssueType("");
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="bg-[#9b87f5]/5 border-b">
          <CardTitle className="flex items-center gap-2">
            <MessageCircle className="h-5 w-5 text-[#9b87f5]" />
            Contact Support
          </CardTitle>
          <CardDescription>
            We're here to help! Fill out the form below and our support team will respond as soon as possible.
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="issueType">Issue Type</Label>
              <Select value={issueType} onValueChange={setIssueType} required>
                <SelectTrigger id="issueType">
                  <SelectValue placeholder="Select issue type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="account">Account Issue</SelectItem>
                  <SelectItem value="safety">Safety Feature</SelectItem>
                  <SelectItem value="app">App Problem</SelectItem>
                  <SelectItem value="billing">Billing Question</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="subject">Subject</Label>
              <Input 
                id="subject" 
                placeholder="Brief description of your issue" 
                value={subject} 
                onChange={(e) => setSubject(e.target.value)}
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea 
                id="message" 
                placeholder="Please provide details about your issue..." 
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>
            
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? "Submitting..." : "Submit Request"}
            </Button>
          </form>
        </CardContent>
      </Card>
      
      {/* Support Info Card */}
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Clock className="h-5 w-5 text-[#9b87f5] mt-0.5" />
              <div>
                <h3 className="font-medium">Response Time</h3>
                <p className="text-sm text-gray-500">We typically respond within 24 hours</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <Phone className="h-5 w-5 text-[#9b87f5] mt-0.5" />
              <div>
                <h3 className="font-medium">Emergency Support</h3>
                <p className="text-sm text-gray-500">
                  For urgent safety concerns, call our 24/7 hotline:
                  <Button 
                    variant="link" 
                    className="p-0 h-auto text-[#9b87f5]"
                    onClick={() => {
                      toast({
                        title: "Calling support hotline",
                        description: "This would connect you to our 24/7 support team."
                      });
                    }}
                  >
                    +1 (555) 123-4567
                  </Button>
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ContactSupportForm;
