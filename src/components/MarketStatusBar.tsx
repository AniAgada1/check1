import React, { useState, useEffect } from 'react';
import { Clock, Globe, TrendingUp, Calendar } from 'lucide-react';
import { marketStatusService } from '../services/marketStatusService';
import { MarketStatus } from '../types/stock';

export const MarketStatusBar: React.FC = () => {
  const [marketStatuses, setMarketStatuses] = useState<MarketStatus[]>([]);

  useEffect(() => {
    const updateStatuses = () => {
      setMarketStatuses(marketStatusService.getMarketStatuses());
    };

    // עדכון ראשוני
    updateStatuses();

    // עדכון כל שנייה לטיימר מדויק
    const interval = setInterval(updateStatuses, 1000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (isOpen: boolean) => {
    return isOpen ? 'text-green-400' : 'text-red-400';
  };

  const getStatusText = (status: MarketStatus) => {
    if (status.isOpen) {
      return `פתוח - נסגר בעוד ${status.timeUntilEvent}`;
    } else {
      return `סגור - נפתח בעוד ${status.timeUntilEvent}`;
    }
  };

  const getStatusIcon = (isOpen: boolean) => {
    return isOpen ? (
      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
    ) : (
      <div className="w-2 h-2 bg-red-400 rounded-full"></div>
    );
  };

  return (
    <div className="bg-gray-900 text-white py-3 border-b border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* כותרת */}
          <div className="flex items-center space-x-reverse space-x-3">
            <Globe className="w-5 h-5 text-blue-400" />
            <span className="font-semibold text-lg">מצב השווקים</span>
          </div>

          {/* סטטוס השווקים */}
          <div className="flex items-center space-x-reverse space-x-8">
            {marketStatuses.map((status, index) => (
              <div key={index} className="flex items-center space-x-reverse space-x-4">
                {/* שם הבורסה */}
                <div className="flex items-center space-x-reverse space-x-2">
                  {getStatusIcon(status.isOpen)}
                  <span className="font-medium">{status.name}</span>
                </div>

                {/* זמן נוכחי */}
                <div className="flex items-center space-x-reverse space-x-1 text-gray-300">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm">{status.currentTime} {status.timezone}</span>
                </div>

                {/* סטטוס ומונה זמן */}
                <div className={`flex items-center space-x-reverse space-x-2 ${getStatusColor(status.isOpen)}`}>
                  {status.isOpen ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <Calendar className="w-4 h-4" />
                  )}
                  <span className="text-sm font-medium">
                    {getStatusText(status)}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* אינדיקטור לייב */}
          <div className="flex items-center space-x-reverse space-x-2">
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-300">עדכון בזמן אמת</span>
          </div>
        </div>
      </div>
    </div>
  );
};