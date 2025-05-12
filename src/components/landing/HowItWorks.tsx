
import { Search, Shield, Map } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      icon: <Search className="h-10 w-10 text-primary" />,
      title: "Search Destinations",
      description: "Easily search for your next travel destination through our intuitive platform."
    },
    {
      icon: <Shield className="h-10 w-10 text-primary" />,
      title: "View Safety Insights",
      description: "Get comprehensive safety scores and detailed analysis for each location."
    },
    {
      icon: <Map className="h-10 w-10 text-primary" />,
      title: "Make Informed Decisions",
      description: "Plan your trip with confidence based on reliable safety information."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-montserrat text-3xl md:text-4xl font-bold mb-6">How It Works</h2>
          <p className="text-lg text-gray-700">
            Preto.ai provides safety insights for women travelers in three simple steps
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center text-center p-6 rounded-xl bg-white shadow-md hover:shadow-lg transition-shadow">
              <div className="h-16 w-16 flex items-center justify-center rounded-full bg-primary/10 mb-6">
                {step.icon}
              </div>
              <h3 className="font-montserrat text-xl font-bold mb-4">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <div className="inline-flex items-center text-primary font-medium hover:underline cursor-pointer">
            <span>Learn more about our safety analysis</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-1 h-4 w-4">
              <path d="M5 12h14"></path>
              <path d="m12 5 7 7-7 7"></path>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
