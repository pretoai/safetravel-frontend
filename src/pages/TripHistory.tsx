
import React from "react";
import { TripTimeline } from "@/components/trip/TripTimeline";

const TripHistory = () => {
  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="text-3xl font-bold mb-6">Trip History</h1>
      <TripTimeline />
    </div>
  );
};

export default TripHistory;
