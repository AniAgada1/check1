import React, { useState, useEffect } from 'react';
import { Newspaper, Clock, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { liveDataService } from '../services/liveDataService';
import { MarketNews as MarketNewsType } from '../types/stock';
import { formatDistanceToNow } from 'date-fns';
import { he } from 'date-fns/locale';

export const MarketNews: React.FC = () => {
  const [news, setNews] = useState<MarketNewsType[]>([]);

  useEffect(() => {
    const updateNews = () => {
      setNews(liveDataService.getMarketNews());
    };

    updateNews();
    const interval = setInterval(updateNews, 30000); // עדכון כל 30 שניות

    return () => clearInterval(interval);
  }, []);

  const getImpactIcon = (impact: string) => {
    switch (impact) {
      case 'positive':
        return <TrendingUp className="w-4 h-4 text-green-600" />;
      case 'negative':
        return <TrendingDown className="w-4 h-4 text-red-600" />;
      default:
        return <Minus className="w-4 h-4 text-gray-600" />;
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'positive':
        return 'border-r-green-500';
      case 'negative':
        return 'border-r-red-500';
      default:
        return 'border-r-gray-500';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center space-x-reverse space-x-3 mb-6">
        <Newspaper className="w-6 h-6 text-blue-600" />
        <h3 className="text-xl font-bold text-gray-900">חדשות השוק</h3>
      </div>

      <div className="space-y-4">
        {news.map((item) => (
          <div 
            key={item.id} 
            className={`border-r-4 ${getImpactColor(item.impact)} bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer`}
          >
            <div className="flex items-start justify-between mb-2">
              <h4 className="font-semibold text-gray-900 text-right flex-1 ml-3">
                {item.title}
              </h4>
              {getImpactIcon(item.impact)}
            </div>
            
            <p className="text-gray-700 text-sm mb-3 leading-relaxed text-right">
              {item.summary}
            </p>
            
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span className="font-medium">{item.source}</span>
              <div className="flex items-center space-x-reverse space-x-1">
                <Clock className="w-3 h-3" />
                <span>
                  {formatDistanceToNow(new Date(item.timestamp), { 
                    addSuffix: true, 
                    locale: he 
                  })}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};