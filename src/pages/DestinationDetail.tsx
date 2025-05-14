
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, MapPin, Shield, Calendar, Star, Info, HelpCircle, Lock, ChevronRight, Clock, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { toast } from '@/hooks/use-toast';

// Define add-on pack types
type AddOnPack = {
  id: string;
  name: string;
  description: string;
  price: number;
  features: string[];
  popular?: boolean;
};

// Mock destination data with access control flags
const getDestinationData = (id: string | undefined) => {
  return {
    id,
    name: 'Paris, France',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cGFyaXN8ZW58MHx8MHx8fDA%3D',
    safety_score: 87,
    tier: 'premium',
    basePrice: 19.99,
    daysRemaining: null, // null means not purchased
    description: 'Paris, the City of Light, offers a blend of iconic landmarks, artistic treasures, and charming neighborhoods. While generally safe for solo female travelers, remain vigilant in tourist areas and use reliable transportation at night.',
    best_time: 'April to June, September to November',
    // Base access neighborhoods
    neighborhoods: [
      { name: 'Le Marais', safety: 'Very Safe', notes: 'Trendy area with good nightlife and boutique shops. Well-populated throughout the day and evening.' },
      { name: 'Latin Quarter', safety: 'Generally Safe', notes: 'Student area with lively atmosphere. Main streets are well-lit but some smaller alleys may be best avoided late at night.' },
    ],
    // Premium neighborhoods (requires Neighborhoods Pack)
    premium_neighborhoods: [
      { name: 'Montmartre', safety: 'Exercise Caution', notes: 'Beautiful area but be alert for pickpockets near tourist spots. Upper area safer than areas around the base of the hill.' },
      { name: 'Canal Saint-Martin', safety: 'Generally Safe', notes: 'Hip area with great nightlife. Safer during day, exercise standard caution at night.' },
      { name: 'Belleville', safety: 'Moderate Caution', notes: 'Diverse neighborhood with excellent food options. Some areas may feel less safe at night.' }
    ],
    // Base access transportation
    transportation: [
      { type: 'Metro', safety: 'Generally Safe', notes: 'Efficient and extensive. Avoid empty cars late at night.' },
    ],
    // Premium transportation (requires Transportation Pack)
    premium_transportation: [
      { type: 'Taxi', safety: 'Very Safe', notes: 'Use official taxis or registered ride-sharing apps.' },
      { type: 'Walking', safety: 'Depends on Area', notes: 'Main areas are pedestrian-friendly and safe during the day.' },
      { type: 'Bicycle', safety: 'Moderate', notes: 'Dedicated bike lanes in many areas, but traffic can be challenging.' },
      { type: 'Night Bus', safety: 'Exercise Caution', notes: 'Limited service after midnight. Sit near the driver when possible.' }
    ],
    emergency_contacts: [
      { name: 'Emergency Services', number: '112' },
      { name: 'Tourist Police', number: '+33 1 53 71 53 71' },
      { name: 'US Embassy', number: '+33 1 43 12 22 22' }
    ],
    // Preview of premium accommodations
    accommodations_preview: [
      { name: 'Hôtel du Louvre', type: 'Hotel', safety: 'Very Safe', price: '€€€' },
      { name: 'Le Marais Apartment', type: 'Apartment', safety: 'Very Safe', price: '€€' }
    ],
    // Premium accommodations (requires Accommodation Pack)
    premium_accommodations: [
      { name: 'Saint-Germain Boutique Hotel', type: 'Hotel', safety: 'Very Safe', price: '€€€', features: ['24hr Security', 'Female-only floor', 'Safe neighborhood'] },
      { name: 'Latin Quarter Studio', type: 'Apartment', safety: 'Very Safe', price: '€€', features: ['Secure building', 'Well-lit entrance', 'Close to metro'] },
      { name: 'Montmartre Guest House', type: 'Guesthouse', safety: 'Generally Safe', price: '€', features: ['Local host', 'Security cameras', 'Traveler recommended'] },
      { name: 'Opera District Hostel', type: 'Hostel', safety: 'Very Safe', price: '€', features: ['Female-only dorms', '24hr reception', 'Locker storage'] },
      { name: 'Champs-Élysées Luxury Apartment', type: 'Apartment', safety: 'Very Safe', price: '€€€€', features: ['Doorman building', 'Secure parking', 'In-room safe'] }
    ],
    // User purchased packs (if any)
    purchased_packs: []
  };
};

// Available add-on packs
const availableAddOns: AddOnPack[] = [
  {
    id: 'neighborhood-pack',
    name: 'Neighborhood Safety Pack',
    description: 'Detailed safety insights for all neighborhoods with insider tips',
    price: 7.99,
    features: [
      'Complete neighborhood safety analysis',
      'Time-based safety scores (day/night)',
      'Local insider tips and routes',
      'Safe and unsafe zone maps'
    ]
  },
  {
    id: 'transportation-pack',
    name: 'Transportation Deep Dive',
    description: 'Comprehensive transportation options with safety ratings',
    price: 5.99,
    features: [
      'All transportation options analyzed',
      'Night transportation safety guide',
      'Recommended routes between areas',
      'Fare negotiation tips and scam alerts'
    ],
    popular: true
  },
  {
    id: 'accommodation-pack',
    name: 'Accommodation Safety Pack',
    description: 'Curated list of safe and verified accommodations',
    price: 9.99,
    features: [
      'Expanded list of verified accommodations',
      'Safety inspection reports',
      'Neighborhood context for each property',
      'Woman traveler reviews and ratings'
    ]
  },
  {
    id: 'complete-pack',
    name: 'Complete City Experience',
    description: 'All premium content for this destination',
    price: 19.99,
    features: [
      'All neighborhood insights',
      'Complete transportation guide',
      'Premium accommodation recommendations',
      'Nightlife & dining safety guide',
      'Shopping district analysis',
      'Cultural etiquette guide',
      '45-day access to all updates'
    ],
    popular: true
  }
];

const DestinationDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('overview');
  const [showPackModal, setShowPackModal] = useState(false);
  const [selectedPack, setSelectedPack] = useState<AddOnPack | null>(null);
  
  // Get destination data
  const destination = getDestinationData(id);

  const handlePurchasePack = (pack: AddOnPack) => {
    setSelectedPack(pack);
    setShowPackModal(true);
    
    // In a real app, this would open a payment flow
    toast({
      title: "Purchase Flow Initiated",
      description: `Starting purchase flow for ${pack.name} ($${pack.price.toFixed(2)})`
    });
  };
  
  const handlePurchaseConfirm = () => {
    if (selectedPack) {
      toast({
        title: "Purchase Successful",
        description: `You now have access to ${selectedPack.name}!`
      });
      setShowPackModal(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-teal-50 pb-20">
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
          <div className="flex justify-between items-end">
            <div>
              <h1 className="text-2xl font-bold text-white flex items-center">
                <MapPin className="inline-block mr-2 h-5 w-5" />
                {destination.name}
              </h1>
              <div className="flex items-center mt-1">
                <Shield className={`h-4 w-4 ${destination.safety_score >= 80 ? 'text-green-400' : destination.safety_score >= 60 ? 'text-amber-400' : 'text-red-400'}`} />
                <span className="text-white ml-1">Safety Score: {destination.safety_score}/100</span>
              </div>
            </div>
            
            <Badge className="bg-[#9b87f5]">{destination.tier === 'premium' ? 'Premium' : 'Standard'}</Badge>
          </div>
        </div>
      </div>

      {/* Your Access Status */}
      {destination.daysRemaining ? (
        <div className="bg-green-50 border-green-100 border p-3 mx-4 mt-4 rounded-lg flex items-center justify-between">
          <div className="flex items-center">
            <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
            <div>
              <p className="text-sm font-medium text-green-800">Full Access Available</p>
              <p className="text-xs text-green-700">{destination.daysRemaining} days remaining</p>
            </div>
          </div>
          <Button 
            size="sm" 
            variant="outline" 
            className="text-green-600 border-green-200"
            onClick={() => navigate('/my-access')}
          >
            Manage
          </Button>
        </div>
      ) : (
        <div className="bg-blue-50 border-blue-100 border p-3 mx-4 mt-4 rounded-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Info className="h-5 w-5 text-blue-600 mr-2" />
              <p className="text-sm font-medium text-blue-800">Base Preview Access</p>
            </div>
            <Button 
              size="sm"
              onClick={() => handlePurchasePack(availableAddOns.find(pack => pack.id === 'complete-pack')!)}
              className="bg-[#9b87f5] hover:bg-[#8a2be2] text-xs"
            >
              Get Complete Access
            </Button>
          </div>
          <p className="text-xs text-blue-700 mt-1 ml-7">
            Viewing limited preview content. Purchase full access for comprehensive insights.
          </p>
        </div>
      )}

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

        {/* Complete City Experience Banner */}
        {!destination.daysRemaining && (
          <Card className="mb-6 overflow-hidden border-[#9b87f5] bg-gradient-to-r from-purple-50 to-[#E5DEFF]">
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div className="mb-4 md:mb-0">
                  <h3 className="font-semibold text-lg text-[#9b87f5] mb-1">Complete City Experience</h3>
                  <p className="text-sm text-gray-600">Get full access to all premium features for this destination</p>
                  <div className="flex items-center mt-2">
                    <Badge variant="outline" className="mr-2 border-[#9b87f5] text-[#9b87f5] bg-white/50">45-day access</Badge>
                    <p className="text-[#9b87f5] font-medium">${availableAddOns.find(pack => pack.id === 'complete-pack')?.price.toFixed(2)}</p>
                  </div>
                </div>
                <Button 
                  className="bg-[#9b87f5] hover:bg-[#8a2be2]"
                  onClick={() => handlePurchasePack(availableAddOns.find(pack => pack.id === 'complete-pack')!)}
                >
                  Unlock Complete Access
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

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

        {/* Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
          <TabsList className="grid grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="neighborhoods" className="flex items-center gap-1">
              Neighborhoods
              {!destination.daysRemaining && <Lock className="h-3 w-3" />}
            </TabsTrigger>
            <TabsTrigger value="transportation" className="flex items-center gap-1">
              Transport
              {!destination.daysRemaining && <Lock className="h-3 w-3" />}
            </TabsTrigger>
            <TabsTrigger value="accommodations" className="flex items-center gap-1">
              Stay
              {!destination.daysRemaining && <Lock className="h-3 w-3" />}
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab - Base Access */}
          <TabsContent value="overview">
            {/* Neighborhood Safety Preview */}
            <div className="mb-6">
              <h2 className="text-lg font-semibold mb-3">Neighborhood Safety Preview</h2>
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
              
              {/* Premium Neighborhood Teaser */}
              {!destination.daysRemaining && (
                <Card className="mt-4 border-dashed border-gray-300 bg-gray-50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base flex items-center">
                      <Lock className="h-4 w-4 mr-2 text-gray-400" />
                      Premium Neighborhoods
                    </CardTitle>
                    <CardDescription>
                      {destination.premium_neighborhoods.length} additional neighborhoods with detailed safety analysis
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0 pb-4">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {destination.premium_neighborhoods.map((n, i) => (
                        <Badge key={i} variant="outline" className="text-xs bg-gray-100">
                          {n.name}
                        </Badge>
                      ))}
                    </div>
                    <Button 
                      variant="outline" 
                      className="w-full text-[#9b87f5] border-[#9b87f5]"
                      onClick={() => handlePurchasePack(availableAddOns.find(pack => pack.id === 'neighborhood-pack')!)}
                    >
                      Unlock Neighborhood Pack
                      <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                  </CardContent>
                </Card>
              )}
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
                            toast({
                              title: "Emergency Contact",
                              description: `Calling ${contact.name} at ${contact.number}`
                            });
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
          </TabsContent>

          {/* Neighborhoods Tab - Premium Content */}
          <TabsContent value="neighborhoods">
            {destination.daysRemaining ? (
              <div className="space-y-4">
                <h2 className="text-lg font-semibold">Complete Neighborhood Analysis</h2>
                <div className="space-y-3">
                  {[...destination.neighborhoods, ...destination.premium_neighborhoods].map((neighborhood, idx) => (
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
                        
                        {/* Additional premium content would go here */}
                        <div className="mt-3 pt-3 border-t border-gray-100">
                          <h4 className="text-sm font-medium mb-2">Neighborhood Highlights</h4>
                          <div className="flex flex-wrap gap-2">
                            <Badge variant="outline" className="bg-blue-50">Safe at Night</Badge>
                            <Badge variant="outline" className="bg-green-50">Good Public Transport</Badge>
                            <Badge variant="outline" className="bg-purple-50">Woman-friendly</Badge>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-10">
                <div className="mx-auto w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                  <Lock className="h-8 w-8 text-gray-400" />
                </div>
                <h2 className="text-lg font-medium mb-2">Premium Content</h2>
                <p className="text-gray-500 max-w-md mx-auto mb-6">
                  Access detailed safety analysis for all neighborhoods, including insider tips and time-based safety scores.
                </p>
                <Button 
                  onClick={() => handlePurchasePack(availableAddOns.find(pack => pack.id === 'neighborhood-pack')!)}
                  className="bg-[#9b87f5] hover:bg-[#8a2be2]"
                >
                  Unlock Neighborhood Pack (${availableAddOns.find(pack => pack.id === 'neighborhood-pack')?.price.toFixed(2)})
                </Button>
                <p className="text-xs text-gray-500 mt-4">
                  Or get the <span className="text-[#9b87f5] font-medium cursor-pointer" onClick={() => handlePurchasePack(availableAddOns.find(pack => pack.id === 'complete-pack')!)}>Complete City Package</span> for best value
                </p>
              </div>
            )}
          </TabsContent>

          {/* Transportation Tab - Premium Content */}
          <TabsContent value="transportation">
            {destination.daysRemaining ? (
              <div className="space-y-4">
                <h2 className="text-lg font-semibold">Transportation Safety Guide</h2>
                <div className="space-y-3">
                  {[...destination.transportation, ...destination.premium_transportation].map((option, idx) => (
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
                        
                        {/* Additional premium content */}
                        <div className="mt-3 pt-3 border-t border-gray-100">
                          <h4 className="text-sm font-medium mb-2">Safety Tips</h4>
                          <ul className="text-sm space-y-1">
                            <li className="flex items-center">
                              <span className="h-1.5 w-1.5 rounded-full bg-[#9b87f5] mr-2"></span>
                              Use official stops and stations
                            </li>
                            <li className="flex items-center">
                              <span className="h-1.5 w-1.5 rounded-full bg-[#9b87f5] mr-2"></span>
                              Keep valuables secured and out of sight
                            </li>
                            <li className="flex items-center">
                              <span className="h-1.5 w-1.5 rounded-full bg-[#9b87f5] mr-2"></span>
                              Consider location when traveling at night
                            </li>
                          </ul>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-10">
                <div className="mx-auto w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                  <Lock className="h-8 w-8 text-gray-400" />
                </div>
                <h2 className="text-lg font-medium mb-2">Premium Transportation Guide</h2>
                <p className="text-gray-500 max-w-md mx-auto mb-6">
                  Access comprehensive transportation safety insights, including night transportation options and safety tips.
                </p>
                <Button 
                  onClick={() => handlePurchasePack(availableAddOns.find(pack => pack.id === 'transportation-pack')!)}
                  className="bg-[#9b87f5] hover:bg-[#8a2be2]"
                >
                  Unlock Transportation Pack (${availableAddOns.find(pack => pack.id === 'transportation-pack')?.price.toFixed(2)})
                </Button>
                <p className="text-xs text-gray-500 mt-4">
                  Or get the <span className="text-[#9b87f5] font-medium cursor-pointer" onClick={() => handlePurchasePack(availableAddOns.find(pack => pack.id === 'complete-pack')!)}>Complete City Package</span> for best value
                </p>
              </div>
            )}
          </TabsContent>

          {/* Accommodations Tab - Premium Content */}
          <TabsContent value="accommodations">
            {destination.daysRemaining ? (
              <div className="space-y-4">
                <h2 className="text-lg font-semibold">Verified Safe Accommodations</h2>
                <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                  {destination.premium_accommodations.map((accommodation, idx) => (
                    <Card key={idx}>
                      <CardHeader className="pb-2">
                        <div className="flex justify-between items-start">
                          <CardTitle className="text-base">{accommodation.name}</CardTitle>
                          <Badge className={`${
                            accommodation.safety === 'Very Safe' ? 'bg-green-100 text-green-800 border-green-200' :
                            'bg-blue-100 text-blue-800 border-blue-200'
                          }`}>
                            {accommodation.safety}
                          </Badge>
                        </div>
                        <CardDescription className="flex items-center justify-between">
                          <span>{accommodation.type}</span>
                          <span>{accommodation.price}</span>
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <div className="mt-2">
                          <h4 className="text-xs font-medium text-gray-500 mb-1">Safety Features</h4>
                          <div className="flex flex-wrap gap-1">
                            {accommodation.features.map((feature, i) => (
                              <Badge key={i} variant="outline" className="text-xs bg-gray-50">
                                {feature}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ) : (
              <>
                <div className="mb-6">
                  <h2 className="text-lg font-semibold mb-3">Accommodation Preview</h2>
                  <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                    {destination.accommodations_preview.map((accommodation, idx) => (
                      <Card key={idx}>
                        <CardHeader className="pb-2">
                          <div className="flex justify-between items-start">
                            <CardTitle className="text-base">{accommodation.name}</CardTitle>
                            <Badge className={`${
                              accommodation.safety === 'Very Safe' ? 'bg-green-100 text-green-800 border-green-200' :
                              'bg-blue-100 text-blue-800 border-blue-200'
                            }`}>
                              {accommodation.safety}
                            </Badge>
                          </div>
                          <CardDescription className="flex items-center justify-between">
                            <span>{accommodation.type}</span>
                            <span>{accommodation.price}</span>
                          </CardDescription>
                        </CardHeader>
                      </Card>
                    ))}
                  </div>
                </div>
                
                <div className="text-center py-6 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                  <div className="mx-auto w-12 h-12 rounded-full bg-white flex items-center justify-center mb-3 border border-gray-200">
                    <Lock className="h-6 w-6 text-gray-400" />
                  </div>
                  <h2 className="text-base font-medium mb-2">Premium Accommodations</h2>
                  <p className="text-gray-500 text-sm max-w-md mx-auto mb-4">
                    Access our complete list of safety-verified accommodations with detailed safety features.
                  </p>
                  <Button 
                    onClick={() => handlePurchasePack(availableAddOns.find(pack => pack.id === 'accommodation-pack')!)}
                    className="bg-[#9b87f5] hover:bg-[#8a2be2]"
                  >
                    Unlock Accommodation Pack (${availableAddOns.find(pack => pack.id === 'accommodation-pack')?.price.toFixed(2)})
                  </Button>
                </div>
              </>
            )}
          </TabsContent>
        </Tabs>

        {/* Available Add-On Packs */}
        {!destination.daysRemaining && (
          <div className="mt-8">
            <h2 className="text-lg font-semibold mb-4">Available Add-On Packs</h2>
            <div className="space-y-4">
              {availableAddOns.map(pack => (
                <Card key={pack.id} className={`${pack.popular ? 'border-[#9b87f5]' : ''}`}>
                  {pack.popular && (
                    <div className="bg-[#9b87f5] text-white text-xs font-medium px-3 py-1 text-center">
                      Most Popular
                    </div>
                  )}
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-base">{pack.name}</CardTitle>
                      <p className="font-medium text-[#9b87f5]">${pack.price.toFixed(2)}</p>
                    </div>
                    <CardDescription>{pack.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="py-0">
                    <ul className="space-y-2 mb-4">
                      {pack.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start text-sm">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter className="pt-0">
                    <Button 
                      className={`w-full ${pack.id === 'complete-pack' ? 'bg-[#9b87f5] hover:bg-[#8a2be2]' : 'bg-white hover:bg-gray-50 text-[#9b87f5] border border-[#9b87f5]'}`}
                      onClick={() => handlePurchasePack(pack)}
                    >
                      {pack.id === 'complete-pack' ? 'Get Complete Access' : `Add ${pack.name}`}
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        )}
        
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
