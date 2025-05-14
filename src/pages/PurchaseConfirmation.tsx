
import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { CheckCircle, Download, Calendar, Bell, ArrowRight, ChevronRight, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { toast } from '@/hooks/use-toast';

const PurchaseConfirmation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const purchaseData = location.state || {};

  const packTypes = {
    'neighborhood-pack': {
      name: 'Neighborhood Safety Pack',
      icon: <MapPin className="h-5 w-5 text-blue-500" />,
    },
    'transportation-pack': {
      name: 'Transportation Deep Dive',
      icon: <MapPin className="h-5 w-5 text-green-500" />,
    },
    'accommodation-pack': {
      name: 'Accommodation Safety Pack',
      icon: <MapPin className="h-5 w-5 text-purple-500" />,
    },
    'complete-pack': {
      name: 'Complete City Experience',
      icon: <MapPin className="h-5 w-5 text-[#9b87f5]" />,
    }
  };

  useEffect(() => {
    // Check if we have purchase data, if not redirect to search
    if (!purchaseData.packType) {
      navigate('/search');
    }
  }, [purchaseData, navigate]);

  const handleSetReminder = () => {
    toast({
      title: "Reminder Set",
      description: "We'll notify you before your access expires"
    });
  };

  const handleDownload = () => {
    toast({
      title: "Download Started",
      description: "Your offline access files are being prepared"
    });
  };

  const handleViewDestination = () => {
    navigate(`/destination/${purchaseData.destinationId}`);
  };

  if (!purchaseData.packType) {
    return null; // Will redirect in useEffect
  }

  const expirationDate = new Date(Date.now() + purchaseData.accessPeriod * 24 * 60 * 60 * 1000);
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-teal-50 flex flex-col items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardContent className="pt-6 text-center">
          <div className="mx-auto h-20 w-20 rounded-full bg-green-100 flex items-center justify-center mb-6">
            <CheckCircle className="h-10 w-10 text-green-600" />
          </div>
          
          <h1 className="text-2xl font-bold mb-2">Purchase Complete!</h1>
          <p className="text-gray-600 mb-6">
            Thank you for your purchase. Your access is now active.
          </p>
          
          <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                {packTypes[purchaseData.packType]?.icon}
                <span className="font-medium ml-2">{packTypes[purchaseData.packType]?.name}</span>
              </div>
              <Badge>{purchaseData.accessPeriod} days</Badge>
            </div>
            
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Amount Paid</span>
                <span className="font-medium">${purchaseData.totalPrice?.toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-500">Purchase Date</span>
                <span className="font-medium">{new Date().toLocaleDateString()}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-500">Expiration Date</span>
                <span className="font-medium">{expirationDate.toLocaleDateString()}</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-3 mb-6">
            <Button 
              variant="outline"
              className="w-full flex justify-between items-center"
              onClick={handleSetReminder}
            >
              <div className="flex items-center">
                <Bell className="h-4 w-4 mr-2" />
                <span>Set Expiration Reminder</span>
              </div>
              <ChevronRight className="h-4 w-4" />
            </Button>
            
            <Button 
              variant="outline"
              className="w-full flex justify-between items-center"
              onClick={handleDownload}
            >
              <div className="flex items-center">
                <Download className="h-4 w-4 mr-2" />
                <span>Download for Offline Use</span>
              </div>
              <ChevronRight className="h-4 w-4" />
            </Button>
            
            <Button 
              variant="outline"
              className="w-full flex justify-between items-center"
              onClick={() => navigate('/my-access')}
            >
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-2" />
                <span>Manage My Access</span>
              </div>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
        <CardFooter>
          <Button 
            className="w-full bg-[#9b87f5] hover:bg-[#8a2be2]"
            onClick={handleViewDestination}
          >
            View Destination
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default PurchaseConfirmation;
