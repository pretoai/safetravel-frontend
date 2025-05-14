
import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { 
  ArrowLeft, MapPin, Shield, Package, CheckCircle, CreditCard, X, Calendar, Clock
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from '@/hooks/use-toast';
import { Progress } from '@/components/ui/progress';

// Pack types
type PackType = 'neighborhood-pack' | 'transportation-pack' | 'accommodation-pack' | 'complete-pack';

// Pack prices
const packPrices: Record<PackType, number> = {
  'neighborhood-pack': 7.99,
  'transportation-pack': 5.99,
  'accommodation-pack': 9.99,
  'complete-pack': 19.99
};

// Pack details
const packDetails: Record<PackType, {
  name: string;
  description: string;
  icon: React.ReactNode;
  features: string[];
  popular?: boolean;
}> = {
  'neighborhood-pack': {
    name: 'Neighborhood Safety Pack',
    description: 'Detailed safety insights for all neighborhoods with insider tips',
    icon: <MapPin className="h-5 w-5 text-blue-500" />,
    features: [
      'Complete neighborhood safety analysis',
      'Time-based safety scores (day/night)',
      'Local insider tips and routes',
      'Safe and unsafe zone maps'
    ]
  },
  'transportation-pack': {
    name: 'Transportation Deep Dive',
    description: 'Comprehensive transportation options with safety ratings',
    icon: <Shield className="h-5 w-5 text-green-500" />,
    features: [
      'All transportation options analyzed',
      'Night transportation safety guide',
      'Recommended routes between areas',
      'Fare negotiation tips and scam alerts'
    ],
    popular: true
  },
  'accommodation-pack': {
    name: 'Accommodation Safety Pack',
    description: 'Curated list of safe and verified accommodations',
    icon: <Shield className="h-5 w-5 text-purple-500" />,
    features: [
      'Expanded list of verified accommodations',
      'Safety inspection reports',
      'Neighborhood context for each property',
      'Woman traveler reviews and ratings'
    ]
  },
  'complete-pack': {
    name: 'Complete City Experience',
    description: 'All premium content for this destination',
    icon: <Package className="h-5 w-5 text-[#9b87f5]" />,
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
};

// Mock destinations data
const availableDestinations = [
  {
    id: 'paris',
    name: 'Paris',
    country: 'France',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cGFyaXN8ZW58MHx8MHx8fDA%3D',
  },
  {
    id: 'barcelona',
    name: 'Barcelona',
    country: 'Spain',
    image: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmFyY2Vsb25hfGVufDB8fDB8fHww',
  },
  {
    id: 'new-york',
    name: 'New York City',
    country: 'United States',
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fG5ldyUyMHlvcmt8ZW58MHx8MHx8fDA%3D',
  },
  {
    id: 'tokyo',
    name: 'Tokyo',
    country: 'Japan',
    image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dG9reW98ZW58MHx8MHx8fDA%3D',
    purchased: true,
  },
  {
    id: 'lisbon',
    name: 'Lisbon',
    country: 'Portugal',
    image: 'https://images.unsplash.com/photo-1580323956656-43f19682f73f?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8bGlzYm9ufGVufDB8fDB8fHww',
    purchased: true,
  },
];

// Access period options
const accessPeriods = [
  { days: 45, price: 1, name: '45 days access' },
  { days: 90, price: 1.8, name: '90 days access (10% savings)' },
  { days: 180, price: 3.2, name: '180 days access (20% savings)' },
];

const PackSelection = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const packTypeParam = searchParams.get('type') as PackType | null;
  
  const [selectedPack, setSelectedPack] = useState<PackType | null>(packTypeParam);
  const [selectedDestination, setSelectedDestination] = useState<string | null>(null);
  const [accessPeriod, setAccessPeriod] = useState<number>(45);
  const [showConfirm, setShowConfirm] = useState<boolean>(false);
  
  // Calculate pricing
  const basePrice = selectedPack ? packPrices[selectedPack] : 0;
  const accessMultiplier = accessPeriods.find(p => p.days === accessPeriod)?.price || 1;
  const totalPrice = basePrice * accessMultiplier;
  
  const handleContinue = () => {
    if (!selectedPack || !selectedDestination) {
      toast({
        title: "Selection Required",
        description: "Please select both a destination and a pack to continue",
        variant: "destructive"
      });
      return;
    }
    
    setShowConfirm(true);
  };
  
  const handlePurchase = () => {
    toast({
      title: "Processing Payment",
      description: `Starting purchase for ${packDetails[selectedPack!].name} for ${availableDestinations.find(d => d.id === selectedDestination)?.name}`
    });
    
    // In a real app, this would process the payment
    setTimeout(() => {
      navigate('/purchase-confirmation', { 
        state: { 
          packType: selectedPack,
          destinationId: selectedDestination,
          accessPeriod: accessPeriod,
          totalPrice: totalPrice
        }
      });
    }, 1500);
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-teal-50">
      {/* Header */}
      <div className="bg-white py-4 px-5 flex justify-between items-center shadow-sm sticky top-0 z-10">
        <div className="flex items-center">
          <Button 
            variant="ghost"
            size="icon"
            onClick={() => showConfirm ? setShowConfirm(false) : navigate(-1)}
            className="mr-2"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-semibold">
            {!showConfirm ? 'Select Pack' : 'Confirm Purchase'}
          </h1>
        </div>
      </div>

      {/* Main content */}
      <div className="container max-w-4xl mx-auto px-4 py-6">
        {!showConfirm ? (
          // Pack selection view
          <>
            {/* Step 1: Select Pack */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#9b87f5] text-white text-sm mr-2">
                    1
                  </span>
                  Select Safety Pack
                </CardTitle>
                <CardDescription>Choose the safety data package you need</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries(packDetails).map(([packId, pack]) => (
                    <Card 
                      key={packId}
                      className={`cursor-pointer transition-all ${
                        selectedPack === packId 
                          ? 'border-[#9b87f5]' 
                          : 'hover:border-gray-300'
                      }`}
                      onClick={() => setSelectedPack(packId as PackType)}
                    >
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start">
                          <div className="flex items-start gap-3">
                            <div className={`mt-1 ${
                              selectedPack === packId 
                                ? 'text-[#9b87f5]' 
                                : 'text-gray-400'
                            }`}>
                              {selectedPack === packId 
                                ? <CheckCircle className="h-5 w-5" /> 
                                : <div className="w-5 h-5 rounded-full border-2 border-gray-300"></div>
                              }
                            </div>
                            <div>
                              <h3 className="font-medium flex items-center mb-1">
                                {pack.icon}
                                <span className="ml-2">{pack.name}</span>
                              </h3>
                              <p className="text-sm text-gray-500">{pack.description}</p>
                              
                              <div className="mt-2">
                                <Badge className={packId === 'complete-pack' ? 'bg-[#9b87f5]' : ''}>
                                  ${packPrices[packId as PackType].toFixed(2)}
                                </Badge>
                                {pack.popular && (
                                  <Badge variant="outline" className="ml-2 bg-amber-50 text-amber-700 border-amber-200">
                                    Popular
                                  </Badge>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                
                {selectedPack && (
                  <div className="mt-6 bg-gray-50 p-4 rounded-lg">
                    <h4 className="font-medium mb-2">What's Included:</h4>
                    <ul className="space-y-1">
                      {packDetails[selectedPack].features.map((feature, idx) => (
                        <li key={idx} className="flex text-sm">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Step 2: Select Destination */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#9b87f5] text-white text-sm mr-2">
                    2
                  </span>
                  Select Destination
                </CardTitle>
                <CardDescription>Choose a destination to apply this safety pack</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {availableDestinations
                    .filter(d => !d.purchased)
                    .map(destination => (
                    <Card 
                      key={destination.id}
                      className={`cursor-pointer transition-all overflow-hidden ${
                        selectedDestination === destination.id 
                          ? 'border-[#9b87f5]' 
                          : 'hover:border-gray-300'
                      }`}
                      onClick={() => setSelectedDestination(destination.id)}
                    >
                      <div className="h-24 relative">
                        <img 
                          src={destination.image} 
                          alt={destination.name} 
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-2">
                          <div className="text-white">
                            <p className="font-medium text-sm">{destination.name}</p>
                            <p className="text-xs opacity-90">{destination.country}</p>
                          </div>
                        </div>
                        
                        {selectedDestination === destination.id && (
                          <div className="absolute top-2 right-2 bg-[#9b87f5] rounded-full p-1">
                            <CheckCircle className="h-4 w-4 text-white" />
                          </div>
                        )}
                      </div>
                    </Card>
                  ))}
                </div>
                
                <div className="mt-6">
                  <Button 
                    variant="outline"
                    className="w-full"
                    onClick={() => navigate('/search')}
                  >
                    Browse More Destinations
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Step 3: Access Period */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center text-lg">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#9b87f5] text-white text-sm mr-2">
                    3
                  </span>
                  Select Access Period
                </CardTitle>
                <CardDescription>Choose how long you need access to this safety data</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {accessPeriods.map((period) => (
                    <Card 
                      key={period.days}
                      className={`cursor-pointer transition-all ${
                        accessPeriod === period.days 
                          ? 'border-[#9b87f5]' 
                          : 'hover:border-gray-300'
                      }`}
                      onClick={() => setAccessPeriod(period.days)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                          <div className={`${
                            accessPeriod === period.days 
                              ? 'text-[#9b87f5]' 
                              : 'text-gray-400'
                          }`}>
                            {accessPeriod === period.days 
                              ? <CheckCircle className="h-5 w-5" /> 
                              : <div className="w-5 h-5 rounded-full border-2 border-gray-300"></div>
                            }
                          </div>
                          <div>
                            <h3 className="font-medium">{period.days} Days</h3>
                            {period.days > 45 && (
                              <Badge variant="outline" className="mt-1 bg-green-50 text-green-600 border-green-200">
                                {period.days === 90 ? '10%' : '20%'} savings
                              </Badge>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Summary and Continue Button */}
            <Card>
              <CardContent className="p-4">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-medium">Selected Options</h3>
                  <div className="text-lg font-bold text-[#9b87f5]">
                    ${totalPrice.toFixed(2)}
                  </div>
                </div>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Selected Pack</span>
                    <span>{selectedPack ? packDetails[selectedPack].name : 'None selected'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Destination</span>
                    <span>{selectedDestination ? availableDestinations.find(d => d.id === selectedDestination)?.name : 'None selected'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Access Period</span>
                    <span>{accessPeriod} days</span>
                  </div>
                </div>
                
                <Button 
                  className="w-full bg-[#9b87f5] hover:bg-[#8a2be2]"
                  onClick={handleContinue}
                  disabled={!selectedPack || !selectedDestination}
                >
                  Continue to Payment
                </Button>
              </CardContent>
            </Card>
          </>
        ) : (
          // Purchase confirmation view
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Confirm Your Purchase</CardTitle>
              <CardDescription>
                Review your selection before completing your purchase
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Selected Pack */}
                <div>
                  <h3 className="font-medium text-sm text-gray-500 mb-2">Selected Pack</h3>
                  <div className="flex items-start gap-4 bg-gray-50 p-4 rounded-lg">
                    {selectedPack && (
                      <>
                        <div className="bg-white p-2 rounded-lg">
                          {packDetails[selectedPack].icon}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold">{packDetails[selectedPack].name}</h4>
                          <p className="text-sm text-gray-600 mb-2">{packDetails[selectedPack].description}</p>
                          <Badge>{accessPeriod} days access</Badge>
                        </div>
                        <div className="text-[#9b87f5] font-semibold">
                          ${packPrices[selectedPack].toFixed(2)}
                        </div>
                      </>
                    )}
                  </div>
                </div>
                
                {/* Selected Destination */}
                <div>
                  <h3 className="font-medium text-sm text-gray-500 mb-2">Destination</h3>
                  {selectedDestination && (
                    <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-lg">
                      <div className="w-16 h-16 rounded-lg overflow-hidden">
                        <img 
                          src={availableDestinations.find(d => d.id === selectedDestination)?.image} 
                          alt={availableDestinations.find(d => d.id === selectedDestination)?.name} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold">{availableDestinations.find(d => d.id === selectedDestination)?.name}</h4>
                        <p className="text-sm text-gray-600">
                          {availableDestinations.find(d => d.id === selectedDestination)?.country}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Access Details */}
                <div>
                  <h3 className="font-medium text-sm text-gray-500 mb-2">Access Details</h3>
                  <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-700">Access Period</span>
                      <span className="font-medium">{accessPeriod} days</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Start Date</span>
                      <span className="font-medium">Immediate</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Expiration Date</span>
                      <span className="font-medium">
                        {new Date(Date.now() + accessPeriod * 24 * 60 * 60 * 1000).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Offline Access</span>
                      <span className="font-medium">Included</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Updates</span>
                      <span className="font-medium">Included for the entire period</span>
                    </div>
                  </div>
                </div>

                {/* Order Summary */}
                <div>
                  <h3 className="font-medium text-sm text-gray-500 mb-2">Order Summary</h3>
                  <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-700">Pack Price</span>
                      <span>${selectedPack ? packPrices[selectedPack].toFixed(2) : '0.00'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Access Period</span>
                      <span>{accessPeriods.find(p => p.days === accessPeriod)?.name}</span>
                    </div>
                    
                    {accessPeriod > 45 && (
                      <div className="flex justify-between text-green-600">
                        <span>Extended Period Savings</span>
                        <span>
                          {accessPeriod === 90 ? '10%' : '20%'} off
                        </span>
                      </div>
                    )}
                    
                    <Separator />
                    
                    <div className="flex justify-between font-bold">
                      <span>Total</span>
                      <span className="text-[#9b87f5]">${totalPrice.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex-col space-y-2">
              <Button 
                className="w-full bg-[#9b87f5] hover:bg-[#8a2be2]"
                onClick={handlePurchase}
              >
                <CreditCard className="h-4 w-4 mr-2" />
                Complete Purchase
              </Button>
              <Button 
                variant="ghost" 
                className="w-full"
                onClick={() => setShowConfirm(false)}
              >
                Review Selection
              </Button>
            </CardFooter>
          </Card>
        )}
      </div>
    </div>
  );
};

export default PackSelection;
