
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Shield, CheckCircle } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { Link } from 'react-router-dom';

const SafetyCheckInWidget = () => {
  const [checkInStatus, setCheckInStatus] = useState('pending'); // 'pending', 'checked-in', 'overdue'
  
  const handleCheckIn = () => {
    setCheckInStatus('checked-in');
    toast({
      title: "Check-in successful",
      description: "Your emergency contacts have been notified that you're safe.",
    });
    
    // In a real app, this would reset after a certain period
    setTimeout(() => {
      setCheckInStatus('pending');
    }, 60000); // Reset after 1 minute for demo purposes
  };
  
  return (
    <Card className={`
      p-4 flex flex-col items-center justify-center space-y-3
      ${checkInStatus === 'overdue' ? 'bg-red-50 border-red-200' : 
        checkInStatus === 'checked-in' ? 'bg-green-50 border-green-200' : 
        'bg-white'}
    `}>
      <h3 className="font-medium text-center">Safety Check-In</h3>
      
      {checkInStatus === 'checked-in' ? (
        <>
          <div className="bg-green-100 p-2 rounded-full">
            <CheckCircle className="h-6 w-6 text-green-600" />
          </div>
          <p className="text-sm text-gray-700 text-center">You're checked in and safe!</p>
          <p className="text-xs text-gray-500">Next check-in scheduled in 60 minutes</p>
          <Link to="/trip-planning">
            <Button variant="outline" size="sm" className="w-full mt-2">
              Plan Your Next Trip
            </Button>
          </Link>
        </>
      ) : checkInStatus === 'overdue' ? (
        <>
          <div className="bg-red-100 p-2 rounded-full animate-pulse">
            <Shield className="h-6 w-6 text-red-600" />
          </div>
          <p className="text-sm text-red-700 font-medium text-center">Check-in overdue!</p>
          <Button onClick={handleCheckIn} className="w-full bg-red-600 hover:bg-red-700 text-white">
            Check In Now
          </Button>
        </>
      ) : (
        <>
          <div className="bg-primary/10 p-2 rounded-full">
            <Shield className="h-6 w-6 text-primary" />
          </div>
          <p className="text-sm text-gray-700 text-center">Let your safety network know you're safe</p>
          <Button onClick={handleCheckIn} className="w-full">
            Check In Now
          </Button>
          <Link to="/trip-planning" className="w-full">
            <Button variant="outline" size="sm" className="w-full">
              Plan Your Next Trip
            </Button>
          </Link>
        </>
      )}
    </Card>
  );
};

export default SafetyCheckInWidget;
