
import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, MapPin, Shield, Calendar, Star, Info, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { AspectRatio } from '@/components/ui/aspect-ratio';

const DestinationDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  
  // Mock data for destination
  const destination = {
    id,
    name: 'Paris, France',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cGFyaXN8ZW58MHx8MHx8fDA%3D',
    safety_score: 87,
    description: 'Paris, the City of Light, offers a blend of iconic landmarks, artistic treasures, and charming neighborhoods. While generally safe for solo female travelers, remain vigilant in tourist areas and use reliable transportation at night.',
    best_time: 'April to June, September to November',
    neighborhoods: [
      { name: 'Le Marais', safety: 'Very Safe', notes: 'Trendy area with good nightlife and boutique shops. Well-populated throughout the day and evening.' },
      { name: 'Latin Quarter', safety: 'Generally Safe', notes: 'Student area with lively atmosphere. Main streets are well-lit but some smaller alleys may be best avoided late at night.' },
      { name: 'Montmartre', safety: 'Exercise Caution', notes: 'Beautiful area but be alert for pickpockets near tourist spots. Upper area safer than areas around the base of the hill.' }
    ],
    transportation: [
      { type: 'Metro', safety: 'Generally Safe', notes: 'Efficient and extensive. Avoid empty cars late at night.' },
      { type: 'Taxi', safety: 'Very Safe', notes: 'Use official taxis or registered ride-sharing apps.' },
      { type: 'Walking', safety: 'Depends on Area', notes: 'Main areas are pedestrian-friendly and safe during the day.' }
    ],
    emergency_contacts: [
      { name: 'Emergency Services', number: '112' },
      { name: 'Tourist Police', number: '+33 1 53 71 53 71' },
      { name: 'US Embassy', number: '+33 1 43 12 22 22' }
    ]
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-teal-50">
      {/* Header with back button */}
      <div className="relative">
        <AspectRatio ratio={16/9}>
          <img 
            src={destination.image} 
            alt={destination.name} 
            className="w-full object-cover h-[300px]"
          />
        </AspectRatio>
        
        <div className="absolute top-0 left-0 w-full p-4 bg-gradient-to-b from-black/50 to-transparent">
          <div className="flex justify-between items-center">
            <Button 
              variant="ghost" 
              size="icon"
              className="bg-white/30 backdrop-blur-sm hover:bg-white/50"
              onClick={() => navigate('/search')}
            >
              <ArrowLeft className="h-5 w-5 text-white" />
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              className="bg-white/30 backdrop-blur-sm hover:bg-white/50"
              onClick={() => navigate('/help')}
            >
              <HelpCircle className="h-5 w-5 text-white" />
            </Button>
          </div>
        </div>
        
        <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/70 to-transparent">
          <h1 className="text-2xl font-bold text-white flex items-center">
            <MapPin className="inline-block mr-2 h-5 w-5" />
            {destination.name}
          </h1>
          <div className="flex items-center mt-1">
            <Shield className={`h-4 w-4 ${destination.safety_score >= 80 ? 'text-green-400' : destination.safety_score >= 60 ? 'text-amber-400' : 'text-red-400'}`} />
            <span className="text-white ml-1">Safety Score: {destination.safety_score}/100</span>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="container max-w-4xl mx-auto px-4 py-6">
        {/* Description */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <h2 className="text-lg font-semibold mb-2 flex items-center">
              <Info className="mr-2 h-5 w-5 text-[#9b87f5]" />
              About This Destination
            </h2>
            <p className="text-gray-700">
              {destination.description}
            </p>
            <div className="mt-4 flex items-center text-sm text-gray-500">
              <Calendar className="mr-2 h-4 w-4" />
              <span>Best time to visit: {destination.best_time}</span>
            </div>
          </CardContent>
        </Card>

        {/* Safety Analysis Button */}
        <div className="mb-6">
          <Button 
            className="w-full bg-[#9b87f5] hover:bg-[#8a2be2]"
            onClick={() => navigate('/safety-analysis')}
          >
            <Shield className="mr-2 h-4 w-4" />
            View Full Safety Analysis
          </Button>
        </div>

        {/* Neighborhood Safety */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-3">Neighborhood Safety</h2>
          <div className="space-y-3">
            {destination.neighborhoods.map((neighborhood, idx) => (
              <Card key={idx}>
                <CardContent className="p-4">
                  <div className="flex justify-between items-center">
                    <h3 className="font-medium">{neighborhood.name}</h3>
                    <span className={`text-sm px-2 py-0.5 rounded-full ${
                      neighborhood.safety === 'Very Safe' ? 'bg-green-100 text-green-800' :
                      neighborhood.safety === 'Generally Safe' ? 'bg-blue-100 text-blue-800' :
                      'bg-amber-100 text-amber-800'
                    }`}>
                      {neighborhood.safety}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{neighborhood.notes}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Transportation Safety */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-3">Transportation Options</h2>
          <div className="space-y-3">
            {destination.transportation.map((option, idx) => (
              <Card key={idx}>
                <CardContent className="p-4">
                  <div className="flex justify-between items-center">
                    <h3 className="font-medium">{option.type}</h3>
                    <span className={`text-sm px-2 py-0.5 rounded-full ${
                      option.safety === 'Very Safe' ? 'bg-green-100 text-green-800' :
                      option.safety === 'Generally Safe' ? 'bg-blue-100 text-blue-800' :
                      'bg-amber-100 text-amber-800'
                    }`}>
                      {option.safety}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{option.notes}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Emergency Contacts */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Emergency Contacts</h2>
          <Card className="border-red-100">
            <CardContent className="p-4">
              <div className="space-y-3">
                {destination.emergency_contacts.map((contact, idx) => (
                  <div key={idx} className="flex justify-between items-center">
                    <span className="text-gray-700">{contact.name}</span>
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="border-red-200 text-red-600 hover:bg-red-50"
                      onClick={() => {
                        // In a real app, this would initiate a phone call
                        console.log(`Calling ${contact.name} at ${contact.number}`);
                      }}
                    >
                      {contact.number}
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Help button */}
        <div className="mt-8 text-center">
          <Button 
            variant="outline"
            onClick={() => navigate('/help')}
            className="text-[#9b87f5]"
          >
            <HelpCircle className="mr-2 h-4 w-4" />
            Help & Support
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DestinationDetail;
