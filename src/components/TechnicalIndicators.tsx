import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Minus, Target, BarChart3, Activity } from 'lucide-react';
import { stockApiService } from '../services/stockApiService';
import { TechnicalIndicator } from '../types/stock';

interface TechnicalIndicatorsProps {
  symbol: string;
}

export const TechnicalIndicators: React.FC<TechnicalIndicatorsProps> = ({ symbol }) => {
  const [indicators, setIndicators] = useState<TechnicalIndicator[]>([]);

  useEffect(() => {
    const updateIndicators = async () => {
      try {
        const data = await stockApiService.getTechnicalIndicators(symbol);
        if (data) {
          const indicators: TechnicalIndicator[] = [];
          if (data.rsi) indicators.push(data.rsi);
          if (data.macd) indicators.push(data.macd);
          if (data.sma) indicators.push(data.sma);
          setIndicators(indicators);
        }
      } catch (error) {
        console.error('Error updating technical indicators:', error);
      }
    };

    updateIndicators();
    const interval = setInterval(updateIndicators, 60000); // עדכון כל דקה

    return () => clearInterval(interval);
  }, [symbol]);

  const getSignalIcon = (signal: string) => {
    switch (signal) {
      case 'buy':
        return <TrendingUp className="w-5 h-5 text-green-600" />;
      case 'sell':
        return <TrendingDown className="w-5 h-5 text-red-600" />;
      default:
        return <Minus className="w-5 h-5 text-yellow-600" />;
    }
  };

  const getSignalColor = (signal: string) => {
    switch (signal) {
      case 'buy':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'sell':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    }
  };

  const getSignalText = (signal: string) => {
    switch (signal) {
      case 'buy':
        return 'קנייה';
      case 'sell':
        return 'מכירה';
      default:
        return 'החזקה';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-reverse space-x-3">
          <BarChart3 className="w-6 h-6 text-blue-600" />
          <h3 className="text-xl font-bold text-gray-900">אינדיקטורים טכניים</h3>
        </div>
        <div className="flex items-center space-x-reverse space-x-2 text-sm text-gray-500">
          <Activity className="w-4 h-4" />
          <span>עדכון אוטומטי</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {indicators.map((indicator, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-semibold text-gray-900">{indicator.name}</h4>
              {getSignalIcon(indicator.signal)}
            </div>
            
            <div className="mb-3">
              <span className="text-2xl font-bold text-gray-900">
                {indicator.value}
              </span>
            </div>

            <div className="mb-3">
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getSignalColor(indicator.signal)}`}>
                <Target className="w-3 h-3 ml-1" />
                {getSignalText(indicator.signal)}
              </span>
            </div>

            <p className="text-sm text-gray-600 leading-relaxed">
              {indicator.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};