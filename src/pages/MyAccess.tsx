
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Clock, MapPin, Shield, Lock, Package, CreditCard, Calendar, Bell, BookOpen, ChevronRight, Zap
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { toast } from '@/hooks/use-toast';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';

// Mock purchased destinations data
const purchasedDestinations = [
  {
    id: "tokyo",
    name: "Tokyo",
    country: "Japan",
    image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dG9reW98ZW58MHx8MHx8fDA%3D",
    purchaseDate: new Date(new Date().getTime() - 17 * 24 * 60 * 60 * 1000), // 17 days ago
    expiryDate: new Date(new Date().getTime() + 43 * 24 * 60 * 60 * 1000), // 43 days from now
    daysRemaining: 43,
    packs: ["complete-pack"] // has the complete city pack
  },
  {
    id: "lisbon",
    name: "Lisbon",
    country: "Portugal", 
    image: "https://images.unsplash.com/photo-1580323956656-43f19682f73f?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8bGlzYm9ufGVufDB8fDB8fHww",
    purchaseDate: new Date(new Date().getTime() - 32 * 24 * 60 * 60 * 1000), // 32 days ago
    expiryDate: new Date(new Date().getTime() + 28 * 24 * 60 * 60 * 1000), // 28 days from now
    daysRemaining: 28,
    packs: ["neighborhood-pack", "transportation-pack"] // has specific packs
  }
];

// Mock add-on packs data
const addOnPacks = [
  { 
    id: "neighborhood-pack",
    name: "Neighborhood Safety Pack",
    icon: <MapPin className="h-5 w-5" />,
    color: "bg-blue-100 text-blue-600"
  },
  {
    id: "transportation-pack",
    name: "Transportation Deep Dive",
    icon: <Shield className="h-5 w-5" />,
    color: "bg-green-100 text-green-600"
  },
  {
    id: "accommodation-pack",
    name: "Accommodation Safety Pack",
    icon: <BookOpen className="h-5 w-5" />,
    color: "bg-purple-100 text-purple-600"
  },
  {
    id: "complete-pack",
    name: "Complete City Experience",
    icon: <Package className="h-5 w-5" />,
    color: "bg-[#E5DEFF] text-[#9b87f5]"
  }
];

// Recommended destination packs
const recommendedPacks = [
  {
    id: "paris-neighborhood",
    destinationId: "paris",
    destinationName: "Paris",
    packId: "neighborhood-pack",
    packName: "Neighborhood Safety Pack",
    price: 7.99,
    discount: 0
  },
  {
    id: "barcelona-complete",
    destinationId: "barcelona",
    destinationName: "Barcelona",
    packId: "complete-pack",
    packName: "Complete City Experience",
    price: 19.99,
    discount: 15 // 15% discount
  },
  {
    id: "new-york-transportation",
    destinationId: "new-york",
    destinationName: "New York",
    packId: "transportation-pack",
    packName: "Transportation Deep Dive",
    price: 5.99,
    discount: 0
  }
];

// Bundle deals
const bundleDeals = [
  {
    id: "europe-bundle",
    name: "European Capitals Bundle",
    destinations: ["Paris", "Barcelona", "Lisbon", "Rome"],
    originalPrice: 79.96,
    bundlePrice: 59.99,
    discount: 25, // 25% discount
    validUntil: new Date(new Date().getTime() + 7 * 24 * 60 * 60 * 1000) // 7 days from now
  },
  {
    id: "asia-bundle",
    name: "Asian Cities Experience",
    destinations: ["Tokyo", "Seoul", "Hong Kong", "Singapore"],
    originalPrice: 89.96,
    bundlePrice: 64.99,
    discount: 28, // 28% discount
    validUntil: new Date(new Date().getTime() + 3 * 24 * 60 * 60 * 1000) // 3 days from now
  }
];

const MyAccess = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = React.useState('destinations');

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    }).format(date);
  };

  const handleExtendAccess = (destinationId: string) => {
    toast({
      title: "Extend Access",
      description: `Starting process to extend your access to ${purchasedDestinations.find(d => d.id === destinationId)?.name}`
    });
  };

  const handlePurchasePack = (packId: string, destinationId: string) => {
    toast({
      title: "Purchase Pack",
      description: `Starting purchase flow for ${packId} for ${destinationId}`
    });
  };

  const handlePurchaseBundle = (bundleId: string) => {
    toast({
      title: "Purchase Bundle",
      description: `Starting purchase flow for ${bundleId}`
    });
  };

  const handleSetReminder = (destinationId: string) => {
    toast({
      title: "Reminder Set",
      description: `You'll receive a notification before your access to ${purchasedDestinations.find(d => d.id === destinationId)?.name} expires`
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-teal-50">
      {/* Header */}
      <div className="bg-white py-4 px-5 flex justify-between items-center shadow-sm sticky top-0 z-10">
        <div className="flex items-center">
          <Button 
            variant="ghost"
            size="icon"
            onClick={() => navigate(-1)}
            className="mr-2"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-semibold">My Access</h1>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate('/settings')}
        >
          <Bell className="h-5 w-5" />
        </Button>
      </div>

      {/* Main content */}
      <div className="container max-w-4xl mx-auto px-4 py-6">
        {/* Dashboard Summary */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold mb-1">Your Access Dashboard</h2>
                <p className="text-gray-500">Manage your purchased destinations and add-on packs</p>
              </div>
              <Button 
                onClick={() => navigate('/search')}
                className="bg-[#9b87f5] hover:bg-[#8a2be2]"
              >
                <Package className="mr-2 h-4 w-4" />
                Browse More Destinations
              </Button>
            </div>
            
            {/* Quick stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              <div className="bg-blue-50 rounded-lg p-3 text-center">
                <p className="text-2xl font-bold text-blue-700">{purchasedDestinations.length}</p>
                <p className="text-xs text-blue-600">Active Destinations</p>
              </div>
              
              <div className="bg-green-50 rounded-lg p-3 text-center">
                <p className="text-2xl font-bold text-green-700">
                  {purchasedDestinations.reduce((acc, dest) => acc + dest.packs.length, 0)}
                </p>
                <p className="text-xs text-green-600">Purchased Packs</p>
              </div>
              
              <div className="bg-[#E5DEFF] rounded-lg p-3 text-center">
                <p className="text-2xl font-bold text-[#9b87f5]">
                  {purchasedDestinations.some(d => d.packs.includes('complete-pack')) ? 1 : 0}
                </p>
                <p className="text-xs text-[#9b87f5]">Complete Packages</p>
              </div>
              
              <div className="bg-amber-50 rounded-lg p-3 text-center">
                <p className="text-2xl font-bold text-amber-700">
                  {Math.min(...purchasedDestinations.map(d => d.daysRemaining))}
                </p>
                <p className="text-xs text-amber-600">Days Until Next Expiry</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs for different sections */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
          <TabsList className="grid grid-cols-3 mb-6">
            <TabsTrigger value="destinations">
              My Destinations
            </TabsTrigger>
            <TabsTrigger value="packs">
              Add-On Packs
            </TabsTrigger>
            <TabsTrigger value="deals">
              Special Deals
            </TabsTrigger>
          </TabsList>
          
          {/* Destinations Tab */}
          <TabsContent value="destinations">
            <h2 className="text-lg font-semibold mb-3">Your Purchased Destinations</h2>
            {purchasedDestinations.length > 0 ? (
              <div className="space-y-4">
                {purchasedDestinations.map(destination => (
                  <Card key={destination.id} className="overflow-hidden">
                    <div className="flex flex-col sm:flex-row">
                      <div className="sm:w-1/3 h-40 sm:h-auto relative">
                        <img 
                          src={destination.image} 
                          alt={destination.name} 
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-3">
                          <div>
                            <h3 className="text-white font-medium">{destination.name}</h3>
                            <p className="text-white/80 text-sm">{destination.country}</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-4 flex-1">
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-3">
                          <div>
                            <p className="text-sm text-gray-500 flex items-center">
                              <Calendar className="h-4 w-4 mr-1" />
                              Purchased on {formatDate(destination.purchaseDate)}
                            </p>
                          </div>
                          <Badge variant="outline" className={`mt-2 sm:mt-0 ${
                            destination.daysRemaining > 30 
                              ? 'bg-green-50 text-green-700 border-green-200'
                              : destination.daysRemaining > 14
                              ? 'bg-amber-50 text-amber-700 border-amber-200'
                              : 'bg-red-50 text-red-700 border-red-200'
                          }`}>
                            {destination.daysRemaining} days remaining
                          </Badge>
                        </div>
                        
                        <div className="mb-3">
                          <div className="flex justify-between text-sm mb-1">
                            <span>Access Period</span>
                            <span>Expires {formatDate(destination.expiryDate)}</span>
                          </div>
                          <Progress 
                            value={(1 - destination.daysRemaining / 60) * 100}
                            className="h-2"
                          />
                        </div>
                        
                        <div className="mb-4">
                          <p className="text-sm font-medium mb-2">Purchased Packs:</p>
                          <div className="flex flex-wrap gap-2">
                            {destination.packs.map(packId => {
                              const pack = addOnPacks.find(p => p.id === packId);
                              return pack ? (
                                <div 
                                  key={packId} 
                                  className={`${pack.color} px-3 py-1 rounded-full text-xs flex items-center`}
                                >
                                  {pack.icon}
                                  <span className="ml-1">{pack.name}</span>
                                </div>
                              ) : null;
                            })}
                          </div>
                        </div>
                        
                        <div className="flex flex-wrap gap-2">
                          <Button 
                            onClick={() => navigate(`/destination/${destination.id}`)}
                          >
                            View Details
                          </Button>
                          <Button 
                            variant="outline" 
                            onClick={() => handleExtendAccess(destination.id)}
                          >
                            Extend Access
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="ml-auto"
                            onClick={() => handleSetReminder(destination.id)}
                          >
                            <Bell className="h-4 w-4 mr-1" />
                            Set Reminder
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="text-center p-10">
                <Lock className="h-12 w-12 mx-auto text-gray-300 mb-3" />
                <h3 className="text-lg font-medium mb-2">No Purchased Destinations</h3>
                <p className="text-gray-500 max-w-sm mx-auto mb-4">
                  You haven't purchased access to any destinations yet. Unlock premium safety data and insights.
                </p>
                <Button 
                  onClick={() => navigate('/search')}
                  className="bg-[#9b87f5] hover:bg-[#8a2be2]"
                >
                  Browse Destinations
                </Button>
              </Card>
            )}

            {/* Recommended destination packs */}
            <div className="mt-8">
              <h2 className="text-lg font-semibold mb-3">Recommended For You</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {recommendedPacks.map(pack => (
                  <Card key={pack.id}>
                    <CardHeader className="pb-2">
                      <div className="flex justify-between">
                        <CardTitle className="text-base">{pack.destinationName}</CardTitle>
                        {pack.discount > 0 && (
                          <Badge className="bg-red-100 text-red-700 border-red-200">
                            {pack.discount}% OFF
                          </Badge>
                        )}
                      </div>
                      <CardDescription>{pack.packName}</CardDescription>
                    </CardHeader>
                    <CardContent className="pb-2">
                      <div className="flex items-center text-sm text-gray-500 mb-2">
                        <MapPin className="h-4 w-4 mr-1" />
                        <span>Based on your browsing history</span>
                      </div>
                      {pack.discount > 0 ? (
                        <div className="flex items-center">
                          <span className="line-through text-gray-400 mr-2">${pack.price.toFixed(2)}</span>
                          <span className="text-lg font-medium text-[#9b87f5]">
                            ${(pack.price * (1 - pack.discount / 100)).toFixed(2)}
                          </span>
                        </div>
                      ) : (
                        <div className="text-lg font-medium text-[#9b87f5]">${pack.price.toFixed(2)}</div>
                      )}
                    </CardContent>
                    <CardFooter>
                      <Button 
                        className="w-full"
                        onClick={() => handlePurchasePack(pack.packId, pack.destinationId)}
                      >
                        Add to Destination
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>
          
          {/* Add-On Packs Tab */}
          <TabsContent value="packs">
            <div className="mb-6">
              <h2 className="text-lg font-semibold mb-3">Your Add-On Packs</h2>
              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    {purchasedDestinations.map(destination => (
                      <div key={destination.id}>
                        <h3 className="font-medium mb-2">{destination.name}</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {destination.packs.map(packId => {
                            const pack = addOnPacks.find(p => p.id === packId);
                            return pack ? (
                              <Card key={packId} className="bg-gray-50">
                                <CardContent className="p-3">
                                  <div className="flex items-center">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${pack.color.replace('text-', 'bg-').replace('bg-', '')}`}>
                                      {pack.icon}
                                    </div>
                                    <div>
                                      <p className="font-medium text-sm">{pack.name}</p>
                                      <p className="text-xs text-gray-500">
                                        Expires in {destination.daysRemaining} days
                                      </p>
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>
                            ) : null;
                          })}
                        </div>
                        <Separator className="my-4" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div>
              <h2 className="text-lg font-semibold mb-3">Available Add-On Options</h2>
              <div className="grid grid-cols-1 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base flex items-center">
                      <MapPin className="h-5 w-5 mr-2 text-blue-500" />
                      Neighborhood Safety Pack
                    </CardTitle>
                    <CardDescription>
                      Detailed safety insights for all neighborhoods with insider tips
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <Badge className="mb-2">$7.99 per destination</Badge>
                    <p className="text-sm text-gray-600 mb-2">Includes:</p>
                    <ul className="text-sm space-y-1 mb-4">
                      <li className="flex items-start">
                        <span className="text-[#9b87f5] mr-2">•</span>
                        <span>Complete neighborhood safety analysis</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-[#9b87f5] mr-2">•</span>
                        <span>Time-based safety scores (day/night)</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-[#9b87f5] mr-2">•</span>
                        <span>Local insider tips and routes</span>
                      </li>
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button 
                      className="w-full"
                      onClick={() => navigate('/pack-selection?type=neighborhood-pack')}
                    >
                      Add to a Destination
                    </Button>
                  </CardFooter>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base flex items-center">
                      <Shield className="h-5 w-5 mr-2 text-green-500" />
                      Transportation Deep Dive
                    </CardTitle>
                    <CardDescription>
                      Comprehensive transportation options with safety ratings
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <Badge className="mb-2">$5.99 per destination</Badge>
                    <p className="text-sm text-gray-600 mb-2">Includes:</p>
                    <ul className="text-sm space-y-1 mb-4">
                      <li className="flex items-start">
                        <span className="text-[#9b87f5] mr-2">•</span>
                        <span>All transportation options analyzed</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-[#9b87f5] mr-2">•</span>
                        <span>Night transportation safety guide</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-[#9b87f5] mr-2">•</span>
                        <span>Recommended routes between areas</span>
                      </li>
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button 
                      className="w-full"
                      onClick={() => navigate('/pack-selection?type=transportation-pack')}
                    >
                      Add to a Destination
                    </Button>
                  </CardFooter>
                </Card>

                <Card className="border-[#9b87f5]">
                  <div className="bg-[#9b87f5] text-white text-xs font-medium px-3 py-1 text-center">
                    Best Value
                  </div>
                  <CardHeader>
                    <CardTitle className="text-base flex items-center">
                      <Package className="h-5 w-5 mr-2 text-[#9b87f5]" />
                      Complete City Experience
                    </CardTitle>
                    <CardDescription>
                      All premium content for a destination in one package
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <Badge className="mb-2 bg-[#9b87f5]">$19.99 per destination</Badge>
                    <div className="flex items-center mb-2 text-sm">
                      <span className="line-through text-gray-400 mr-2">$23.97</span>
                      <Badge variant="outline" className="text-green-600 bg-green-50 border-green-200">Save 16%</Badge>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">Includes:</p>
                    <ul className="text-sm space-y-1 mb-4">
                      <li className="flex items-start">
                        <span className="text-[#9b87f5] mr-2">•</span>
                        <span>All neighborhood insights</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-[#9b87f5] mr-2">•</span>
                        <span>Complete transportation guide</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-[#9b87f5] mr-2">•</span>
                        <span>Premium accommodation recommendations</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-[#9b87f5] mr-2">•</span>
                        <span>45-day access to all updates</span>
                      </li>
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button 
                      className="w-full bg-[#9b87f5] hover:bg-[#8a2be2]"
                      onClick={() => navigate('/pack-selection?type=complete-pack')}
                    >
                      Add to a Destination
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            </div>
          </TabsContent>
          
          {/* Special Deals Tab */}
          <TabsContent value="deals">
            <h2 className="text-lg font-semibold mb-3">Limited Time Bundle Deals</h2>
            <div className="space-y-4">
              {bundleDeals.map(bundle => (
                <Card key={bundle.id} className="border-[#9b87f5] overflow-hidden">
                  <div className="bg-gradient-to-r from-[#9b87f5] to-[#8a2be2] text-white p-3">
                    <div className="flex justify-between items-center">
                      <h3 className="font-semibold">{bundle.name}</h3>
                      <Badge className="bg-white text-[#9b87f5]">
                        {bundle.discount}% OFF
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="pt-4">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <div className="flex items-center mb-1">
                          <span className="line-through text-gray-400 mr-2">${bundle.originalPrice.toFixed(2)}</span>
                          <span className="font-bold text-xl text-[#9b87f5]">${bundle.bundlePrice.toFixed(2)}</span>
                        </div>
                        <p className="text-sm text-gray-500">
                          Deal expires in {Math.ceil((bundle.validUntil.getTime() - Date.now()) / (1000 * 60 * 60 * 24))} days
                        </p>
                      </div>
                      <div>
                        <Badge variant="outline" className="flex items-center">
                          <Clock className="h-3 w-3 mr-1" />
                          45-day access
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <p className="text-sm font-medium mb-2">Included Destinations:</p>
                      <div className="flex flex-wrap gap-2">
                        {bundle.destinations.map((dest, i) => (
                          <Badge key={i} variant="outline">
                            {dest}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <p className="text-sm font-medium mb-2">What You Get:</p>
                      <ul className="text-sm space-y-1">
                        <li className="flex items-start">
                          <span className="text-[#9b87f5] mr-2">•</span>
                          <span>Complete safety data for all destinations</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-[#9b87f5] mr-2">•</span>
                          <span>All premium add-on packs included</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-[#9b87f5] mr-2">•</span>
                          <span>Priority support and offline downloads</span>
                        </li>
                      </ul>
                    </div>
                    
                    <Button 
                      className="w-full bg-[#9b87f5] hover:bg-[#8a2be2]"
                      onClick={() => handlePurchaseBundle(bundle.id)}
                    >
                      <Zap className="h-4 w-4 mr-2" />
                      Get This Bundle Deal
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-8">
              <h2 className="text-lg font-semibold mb-3">Customize Your Bundle</h2>
              <Card>
                <CardContent className="pt-6 text-center">
                  <Package className="h-16 w-16 mx-auto text-[#9b87f5] mb-3" />
                  <h3 className="text-lg font-medium mb-2">Create Your Own Travel Bundle</h3>
                  <p className="text-gray-600 mb-6 max-w-md mx-auto">
                    Select multiple destinations and save up to 30% compared to purchasing them individually.
                  </p>
                  <Button 
                    className="bg-[#9b87f5] hover:bg-[#8a2be2]"
                    onClick={() => navigate('/custom-bundle')}
                  >
                    Create Custom Bundle
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default MyAccess;
