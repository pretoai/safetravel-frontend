
import React from "react";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Shield, User, Settings, HelpCircle, Lock, AlertTriangle } from "lucide-react";

interface Question {
  question: string;
  answer: string;
  relatedQuestions?: string[];
}

interface CategoryProps {
  category: {
    name: string;
    icon: string;
    type: 'general' | 'preventative' | 'critical' | 'emergency';
    questions: Question[];
  };
}

const FAQCategory: React.FC<CategoryProps> = ({ category }) => {
  // Determine the appropriate color based on category type
  const getBorderColor = () => {
    switch (category.type) {
      case 'general':
        return 'border-[#9b87f5] bg-purple-50';
      case 'preventative':
        return 'border-[#20B2AA] bg-teal-50';
      case 'critical':
        return 'border-[#FFC107] bg-amber-50';
      case 'emergency':
        return 'border-[#F44336] bg-red-50';
      default:
        return 'border-gray-200 bg-white';
    }
  };
  
  const getIconColor = () => {
    switch (category.type) {
      case 'general':
        return 'text-[#9b87f5]';
      case 'preventative':
        return 'text-[#20B2AA]';
      case 'critical':
        return 'text-[#FFC107]';
      case 'emergency':
        return 'text-[#F44336]';
      default:
        return 'text-gray-500';
    }
  };
  
  // Get the correct icon component
  const getIconComponent = () => {
    switch (category.icon) {
      case 'Shield':
        return <Shield className={`h-5 w-5 ${getIconColor()}`} />;
      case 'User':
        return <User className={`h-5 w-5 ${getIconColor()}`} />;
      case 'Settings':
        return <Settings className={`h-5 w-5 ${getIconColor()}`} />;
      case 'HelpCircle':
        return <HelpCircle className={`h-5 w-5 ${getIconColor()}`} />;
      case 'Lock':
        return <Lock className={`h-5 w-5 ${getIconColor()}`} />;
      case 'AlertTriangle':
        return <AlertTriangle className={`h-5 w-5 ${getIconColor()}`} />;
      default:
        return <HelpCircle className={`h-5 w-5 ${getIconColor()}`} />;
    }
  };

  return (
    <div className={`bg-white rounded-lg shadow-sm overflow-hidden border-l-4 ${getBorderColor()}`}>
      <div className="p-4">
        <div className="flex items-center gap-2 mb-2">
          {getIconComponent()}
          <h2 className="text-lg font-semibold">{category.name}</h2>
        </div>
        
        <Accordion type="single" collapsible className="w-full">
          {category.questions.map((question, idx) => (
            <AccordionItem key={idx} value={`item-${category.name.toLowerCase()}-${idx}`} className="border-b last:border-b-0">
              <AccordionTrigger className="hover:no-underline">
                <span>{question.question}</span>
              </AccordionTrigger>
              <AccordionContent>
                <div className="text-gray-600 pt-2">
                  {question.answer}
                </div>
                {question.relatedQuestions && question.relatedQuestions.length > 0 && (
                  <div className="mt-4">
                    <p className="font-medium text-sm">Related Questions:</p>
                    <ul className="list-disc pl-5 mt-1 space-y-1">
                      {question.relatedQuestions.map((rq, rqIdx) => (
                        <li key={rqIdx} className="text-[#9b87f5]">
                          <a href="#" className="hover:underline">{rq}</a>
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
    </div>
  );
};

export default FAQCategory;
