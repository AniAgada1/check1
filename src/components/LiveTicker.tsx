import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Activity } from 'lucide-react';
import { stockApiService } from '../services/stockApiService';
import { MarketIndicator } from '../types/stock';

export const LiveTicker: React.FC = () => {
  const [indicators, setIndicators] = useState<MarketIndicator[]>([]);
  const [isLive, setIsLive] = useState(true);

  useEffect(() => {
    const updateIndicators = async () => {
      try {
        const data = await stockApiService.getMarketIndicators();
        setIndicators(data);
      } catch (error) {
        console.error('Error updating market indicators:', error);
      }
    };

    // עדכון ראשוני
    updateIndicators();

    // עדכון כל 30 שניות (כדי לא לחרוג מהמגבלה של API)
    const interval = setInterval(() => {
      if (isLive) {
        updateIndicators();
      }
    }, 30000);

    return () => clearInterval(interval);
  }, [isLive]);

  return (
    <div className="bg-gray-900 text-white py-3 overflow-hidden">
      <div className="flex items-center space-x-reverse space-x-8 animate-pulse">
        <div className="flex items-center space-x-reverse space-x-2 px-4">
          <Activity className="w-4 h-4 text-green-400" />
          <span className="text-sm font-medium">בלייב</span>
        </div>
        
        <div className="flex space-x-reverse space-x-8 animate-marquee">
          {indicators.map((indicator, index) => (
            <div key={index} className="flex items-center space-x-reverse space-x-4 whitespace-nowrap">
              <span className="font-medium">{indicator.name}</span>
              <span className="text-lg font-bold">{indicator.value.toLocaleString()}</span>
              <div className={`flex items-center space-x-reverse space-x-1 ${
                indicator.change >= 0 ? 'text-green-400' : 'text-red-400'
              }`}>
                {indicator.change >= 0 ? (
                  <TrendingUp className="w-4 h-4" />
                ) : (
                  <TrendingDown className="w-4 h-4" />
                )}
                <span className="text-sm">
                  {indicator.change >= 0 ? '+' : ''}{indicator.change.toFixed(2)} 
                  ({indicator.changePercent >= 0 ? '+' : ''}{indicator.changePercent.toFixed(2)}%)
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};