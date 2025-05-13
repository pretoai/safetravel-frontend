
import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { MessageCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const FeedbackForm = () => {
  const { toast } = useToast();
  const [feedbackType, setFeedbackType] = useState("");
  const [feedback, setFeedback] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Thank you for your feedback!",
        description: "Your insights help us improve the app for all travelers.",
      });
      
      // Reset form
      setFeedbackType("");
      setFeedback("");
    }, 1500);
  };

  return (
    <Card>
      <CardHeader className="bg-[#20B2AA]/5 border-b">
        <CardTitle className="flex items-center gap-2">
          <MessageCircle className="h-5 w-5 text-[#20B2AA]" />
          Share Your Feedback
        </CardTitle>
        <CardDescription>
          We value your thoughts and suggestions! Help us improve the app by sharing your experience.
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="feedbackType">Feedback Type</Label>
            <Select value={feedbackType} onValueChange={setFeedbackType} required>
              <SelectTrigger id="feedbackType">
                <SelectValue placeholder="Select feedback type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="feature">Feature Suggestion</SelectItem>
                <SelectItem value="improvement">Improvement Idea</SelectItem>
                <SelectItem value="experience">Share Your Experience</SelectItem>
                <SelectItem value="bug">Report an Issue</SelectItem>
                <SelectItem value="other">Other Feedback</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="feedback">Your Feedback</Label>
            <Textarea 
              id="feedback" 
              placeholder="Share your thoughts, ideas, or experiences..." 
              rows={5}
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              required
            />
          </div>
          
          <div>
            <p className="text-xs text-gray-500 mb-4">
              Your feedback helps us create a safer and better experience for all travelers. We appreciate your input!
            </p>
          </div>
          
          <Button type="submit" className="w-full" disabled={isSubmitting} style={{ backgroundColor: "#20B2AA" }}>
            {isSubmitting ? "Submitting..." : "Submit Feedback"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default FeedbackForm;
