import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Wifi } from 'lucide-react';
import { Stock } from '../types/stock';
import { stockApiService } from '../services/stockApiService';

interface LiveStockCardProps {
  initialStock: Stock;
  onClick: (symbol: string) => void;
}

export const LiveStockCard: React.FC<LiveStockCardProps> = ({ initialStock, onClick }) => {
  const [stock, setStock] = useState<Stock>(initialStock);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    setIsConnected(true);
    
    const updateStock = async () => {
      try {
        const updatedStock = await stockApiService.getQuote(stock.symbol);
        if (updatedStock) {
          setStock(updatedStock);
          setIsConnected(true);
        } else {
          setIsConnected(false);
        }
      } catch (error) {
        console.error('Error updating stock:', error);
        setIsConnected(false);
      }
    };

    // עדכון ראשוני
    updateStock();

    // עדכון כל 30 שניות לעדכונים בלייב (למניעת rate limit)
    const interval = setInterval(updateStock, 30000);

    return () => {
      clearInterval(interval);
      setIsConnected(false);
    };
  }, [stock.symbol]);

  const isPositive = stock.change >= 0;
  
  const formatNumber = (num: number): string => {
    if (num >= 1e12) return `${(num / 1e12).toFixed(1)}T`;
    if (num >= 1e9) return `${(num / 1e9).toFixed(1)}B`;
    if (num >= 1e6) return `${(num / 1e6).toFixed(1)}M`;
    if (num >= 1e3) return `${(num / 1e3).toFixed(1)}K`;
    return num.toLocaleString();
  };

  return (
    <div 
      className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer border border-gray-100 hover:border-blue-200 relative overflow-hidden"
      onClick={() => onClick(stock.symbol)}
    >
      {/* אינדיקטור חיבור לייב */}
      <div className="absolute top-3 left-3">
        <div className={`flex items-center space-x-reverse space-x-1 px-2 py-1 rounded-full text-xs ${
          isConnected ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
        }`}>
          <Wifi className={`w-3 h-3 ${isConnected ? 'animate-pulse' : ''}`} />
          <span>{isConnected ? 'לייב' : 'לא מחובר'}</span>
        </div>
      </div>

      <div className="p-6 pt-12">
        {/* כותרת המניה */}
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">{stock.symbol}</h3>
            <p className="text-sm text-gray-600 line-clamp-2">{stock.name}</p>
          </div>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            {stock.sector}
          </span>
        </div>

        {/* מחיר ושינוי */}
        <div className="flex justify-between items-end mb-4">
          <div>
            <p className="text-2xl font-bold text-gray-900">
              ${stock.price.toFixed(2)}
            </p>
            <div className={`flex items-center mt-1 transition-colors duration-300 ${
              isPositive ? 'text-green-600' : 'text-red-600'
            }`}>
              {isPositive ? (
                <TrendingUp className="w-4 h-4 ml-1" />
              ) : (
                <TrendingDown className="w-4 h-4 ml-1" />
              )}
              <span className="text-sm font-medium">
                {isPositive ? '+' : ''}{stock.change.toFixed(2)} ({isPositive ? '+' : ''}{stock.changePercent.toFixed(2)}%)
              </span>
            </div>
          </div>
        </div>

        {/* נתונים נוספים */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
          <div>
            <p className="text-xs text-gray-500 mb-1">נפח מסחר</p>
            <p className="text-sm font-semibold text-gray-900">{formatNumber(stock.volume)}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">שווי שוק</p>
            <p className="text-sm font-semibold text-gray-900">${formatNumber(stock.marketCap)}</p>
          </div>
        </div>
      </div>
    </div>
  );
};