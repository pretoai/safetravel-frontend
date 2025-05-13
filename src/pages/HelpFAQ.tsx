import React, { useState, useEffect } from "react";
import { ArrowLeft, Search, Shield, User, Settings, HelpCircle, Lock, AlertTriangle, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import FAQCategory from "@/components/help/FAQCategory";
import ContactSupportForm from "@/components/help/ContactSupportForm";
import FeedbackForm from "@/components/help/FeedbackForm";
import { faqs } from "@/data/faqData";

const HelpFAQ = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState("faq");
  
  // Search functionality
  useEffect(() => {
    if (searchQuery.length > 2) {
      const results = searchFaqs(searchQuery);
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  const searchFaqs = (query: string) => {
    const filteredResults: any[] = [];
    
    faqs.forEach(category => {
      const matchingQuestions = category.questions.filter(
        question => 
          question.question.toLowerCase().includes(query.toLowerCase()) ||
          question.answer.toLowerCase().includes(query.toLowerCase())
      );
      
      if (matchingQuestions.length > 0) {
        filteredResults.push({
          category: category.name,
          categoryType: category.type,
          questions: matchingQuestions
        });
      }
    });
    
    return filteredResults;
  };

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
        <h1 className="text-xl font-semibold">Help & Support</h1>
        <div className="w-10"></div> {/* Spacer for alignment */}
      </div>

      {/* Main Content */}
      <div className="container max-w-4xl mx-auto px-4 py-6">
        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <Input 
            placeholder="Search for help topics..." 
            className="pl-10 bg-white"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        {/* Search Results */}
        {searchResults.length > 0 && (
          <div className="mb-6 bg-white rounded-lg p-4 shadow-sm">
            <h2 className="text-lg font-medium mb-3">Search Results</h2>
            <div className="space-y-4">
              {searchResults.map((result, idx) => (
                <div key={`result-${idx}`} className="border-b pb-4 last:border-b-0 last:pb-0">
                  <h3 className="font-medium text-sm text-gray-500 mb-2">
                    {result.category}
                  </h3>
                  <Accordion type="single" collapsible className="w-full">
                    {result.questions.map((q: any, qIdx: number) => (
                      <AccordionItem 
                        key={`search-q-${idx}-${qIdx}`} 
                        value={`search-q-${idx}-${qIdx}`}
                        className={`
                          ${result.categoryType === 'general' ? 'border-l-4 border-l-[#9b87f5]' : ''}
                          ${result.categoryType === 'preventative' ? 'border-l-4 border-l-[#20B2AA]' : ''}
                          ${result.categoryType === 'critical' ? 'border-l-4 border-l-[#FFC107]' : ''}
                          ${result.categoryType === 'emergency' ? 'border-l-4 border-l-[#F44336]' : ''}
                          pl-2 mb-2
                        `}
                      >
                        <AccordionTrigger className="hover:no-underline">
                          <span>{q.question}</span>
                        </AccordionTrigger>
                        <AccordionContent>
                          <div className="text-gray-600 pt-2">
                            {q.answer}
                          </div>
                          {q.relatedQuestions && q.relatedQuestions.length > 0 && (
                            <div className="mt-4">
                              <p className="font-medium text-sm">Related Questions:</p>
                              <ul className="list-disc pl-5 mt-1 space-y-1">
                                {q.relatedQuestions.map((rq: string, rqIdx: number) => (
                                  <li key={`rel-q-${idx}-${qIdx}-${rqIdx}`} className="text-[#9b87f5]">
                                    <button 
                                      className="text-left text-[#9b87f5] hover:underline"
                                      onClick={() => setSearchQuery(rq)}
                                    >
                                      {rq}
                                    </button>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* Popular Searches */}
        {searchQuery.length < 3 && (
          <div className="mb-8">
            <h2 className="text-sm font-medium text-gray-500 mb-2">Popular Searches</h2>
            <div className="flex flex-wrap gap-2">
              {["Safety alerts", "Emergency contact", "Privacy settings", "Location sharing", "Trip planning"].map((term, i) => (
                <Button 
                  key={i} 
                  variant="outline" 
                  size="sm" 
                  className="bg-white hover:bg-gray-50"
                  onClick={() => setSearchQuery(term)}
                >
                  {term}
                </Button>
              ))}
            </div>
          </div>
        )}

        {/* Tabs for FAQ and Support */}
        <Tabs 
          defaultValue="faq" 
          value={activeTab} 
          onValueChange={handleTabChange} 
          className="w-full"
        >
          <TabsList className="grid grid-cols-3 mb-6 w-full">
            <TabsTrigger value="faq" className="flex items-center gap-2">
              <HelpCircle className="h-4 w-4" />
              <span>FAQ</span>
            </TabsTrigger>
            <TabsTrigger value="contact" className="flex items-center gap-2">
              <MessageCircle className="h-4 w-4" />
              <span>Contact Us</span>
            </TabsTrigger>
            <TabsTrigger value="feedback" className="flex items-center gap-2">
              <MessageCircle className="h-4 w-4" />
              <span>Feedback</span>
            </TabsTrigger>
          </TabsList>
          
          {/* FAQ Content */}
          <TabsContent value="faq" className="space-y-6">
            {/* Legend for color coding */}
            <div className="bg-white rounded-lg p-4 mb-6 shadow-sm">
              <h3 className="font-medium mb-2">Color Code Guide</h3>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-[#9b87f5]"></div>
                  <span className="text-sm">General Info</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-[#20B2AA]"></div>
                  <span className="text-sm">Safety Tips</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-[#FFC107]"></div>
                  <span className="text-sm">Critical Info</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-[#F44336]"></div>
                  <span className="text-sm">Emergency</span>
                </div>
              </div>
            </div>
            
            {/* Emergency Help - Always at the top */}
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 shadow-sm mb-6">
              <div className="flex items-center gap-2 mb-2">
                <Phone className="h-5 w-5 text-red-600" />
                <h2 className="text-lg font-semibold text-red-700">Emergency Help</h2>
              </div>
              
              <p className="text-red-700 mb-4">
                If you're in an emergency situation, please contact local emergency services immediately.
              </p>
              
              <Button 
                className="bg-red-600 hover:bg-red-700 w-full sm:w-auto"
                onClick={() => {
                  toast({
                    title: "Calling emergency services",
                    description: "This would connect to local emergency services based on your location."
                  });
                }}
              >
                <Phone className="mr-2 h-4 w-4" />
                Emergency Call
              </Button>
            </div>
            
            {/* FAQ Categories */}
            {faqs.map((category, i) => (
              <FAQCategory 
                key={i} 
                category={{
                  name: category.name,
                  icon: category.icon,
                  type: category.type as 'general' | 'preventative' | 'critical' | 'emergency',
                  questions: category.questions
                }} 
              />
            ))}
          </TabsContent>
          
          {/* Contact Support Content */}
          <TabsContent value="contact">
            <ContactSupportForm />
          </TabsContent>
          
          {/* Feedback Form Content */}
          <TabsContent value="feedback">
            <FeedbackForm />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default HelpFAQ;
