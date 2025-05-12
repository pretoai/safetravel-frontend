
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export function LandingHero() {
  return (
    <section className="relative pt-16 pb-24 md:pt-24 md:pb-32 overflow-hidden bg-gradient-to-b from-white to-purple-50">
      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-2xl mx-auto lg:mx-0 text-center lg:text-left">
            <h1 className="font-montserrat text-4xl md:text-5xl xl:text-6xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-700 to-teal-500">
              Travel the World with Confidence
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-8">
              Discover destinations with detailed safety insights designed specifically for solo female travelers.
            </p>
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <Link to="/auth?tab=signup">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8 py-6 h-auto text-lg">
                  Explore Safely
                </Button>
              </Link>
              <Link to="/profile-setup">
                <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/10 px-8 py-6 h-auto text-lg">
                  Set Up Profile
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button size="lg" variant="ghost" className="text-primary hover:bg-primary/10 px-8 py-6 h-auto text-lg">
                  View Dashboard
                </Button>
              </Link>
            </div>
          </div>
          
          <div className="relative h-64 sm:h-80 md:h-96 lg:h-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-teal-500/20 rounded-2xl"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-full h-full rounded-2xl bg-cover bg-center" style={{ backgroundImage: "url('https://source.unsplash.com/photo-1581091226825-a6a2a5aee158')" }}></div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute -bottom-32 left-1/2 transform -translate-x-1/2 w-full max-w-5xl h-64 bg-primary/5 rounded-full blur-3xl"></div>
    </section>
  );
}
