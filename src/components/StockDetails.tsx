import React, { useState } from 'react';
import { ArrowRight, TrendingUp, TrendingDown, BarChart3, DollarSign } from 'lucide-react';
import { StockData } from '../types/stock';
import { StockChart } from './StockChart';
import { TradingViewChart } from './TradingViewChart';
import { TechnicalIndicators } from './TechnicalIndicators';
import { AdvancedMetrics } from './AdvancedMetrics';
import { InteractiveReports } from './InteractiveReports';

interface StockDetailsProps {
  stock: StockData;
  onBack: () => void;
}

export const StockDetails: React.FC<StockDetailsProps> = ({ stock, onBack }) => {
  const [chartType, setChartType] = useState<'custom' | 'tradingview'>('custom');
  const [activeTab, setActiveTab] = useState<'analysis' | 'reports'>('analysis');
  const isPositive = stock.change >= 0;
  
  const formatNumber = (num: number): string => {
    if (num >= 1e12) return `${(num / 1e12).toFixed(2)}T`;
    if (num >= 1e9) return `${(num / 1e9).toFixed(2)}B`;
    if (num >= 1e6) return `${(num / 1e6).toFixed(2)}M`;
    if (num >= 1e3) return `${(num / 1e3).toFixed(1)}K`;
    return num.toLocaleString();
  };

  const stats = [
    {
      label: 'מחיר נוכחי',
      value: `$${stock.price.toFixed(2)}`,
      icon: DollarSign,
      color: 'text-blue-600'
    },
    {
      label: 'שינוי יומי',
      value: `${isPositive ? '+' : ''}${stock.change.toFixed(2)} (${isPositive ? '+' : ''}${stock.changePercent.toFixed(2)}%)`,
      icon: isPositive ? TrendingUp : TrendingDown,
      color: isPositive ? 'text-green-600' : 'text-red-600'
    },
    {
      label: 'נפח מסחר',
      value: formatNumber(stock.volume),
      icon: BarChart3,
      color: 'text-purple-600'
    },
    {
      label: 'שווי שוק',
      value: `$${formatNumber(stock.marketCap)}`,
      icon: TrendingUp,
      color: 'text-orange-600'
    }
  ];

  return (
    <div className="space-y-6">
      {/* כפתור חזרה וכותרת */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center space-x-reverse space-x-2 text-blue-600 hover:text-blue-800 transition-colors"
        >
          <ArrowRight className="w-5 h-5" />
          <span>חזרה לרשימת המניות</span>
        </button>
      </div>

      {/* כותרת המניה */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{stock.symbol}</h1>
            <p className="text-lg text-gray-600 mb-2">{stock.name}</p>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
              {stock.sector}
            </span>
          </div>
          <div className="text-left">
            <p className="text-3xl font-bold text-gray-900 mb-1">
              ${stock.price.toFixed(2)}
            </p>
            <div className={`flex items-center ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
              {isPositive ? (
                <TrendingUp className="w-5 h-5 ml-1" />
              ) : (
                <TrendingDown className="w-5 h-5 ml-1" />
              )}
              <span className="font-medium">
                {isPositive ? '+' : ''}{stock.change.toFixed(2)} ({isPositive ? '+' : ''}{stock.changePercent.toFixed(2)}%)
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* טאבים */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex border-b border-gray-200 mb-6">
          <button
            onClick={() => setActiveTab('analysis')}
            className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'analysis'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            📊 ניתוח גרפי
          </button>
          <button
            onClick={() => setActiveTab('reports')}
            className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'reports'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            📈 דוחות אינטראקטיביים
          </button>
        </div>

        <div className="text-gray-600">
          {activeTab === 'analysis' 
            ? 'ניתוח גרפי מתקדם עם טיימפריימים שונים ואינדיקטורים טכניים'
            : 'דוחות פיננסיים אינטראקטיביים עם הסברים מפורטים ותובנות'
          }
        </div>
      </div>
      {/* סטטיסטיקות */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-3">
              <stat.icon className={`w-8 h-8 ${stat.color}`} />
            </div>
            <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
            <p className={`text-xl font-bold ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* גרף */}
      {activeTab === 'analysis' && (
        <div className="space-y-6">
        {/* בחירת סוג גרף */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-gray-900">ניתוח גרפי</h3>
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setChartType('custom')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  chartType === 'custom'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                גרף מותאם
              </button>
              <button
                onClick={() => setChartType('tradingview')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  chartType === 'tradingview'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                TradingView
              </button>
            </div>
          </div>
          
          <p className="text-gray-600">
            {chartType === 'custom' 
              ? 'גרף מותאם עם טיימפריימים שונים ואחוזי תשואה'
              : 'גרף מתקדם של TradingView עם אינדיקטורים טכניים'
            }
          </p>
        </div>

        {/* הגרף הנבחר */}
        {chartType === 'custom' ? (
          <StockChart data={stock.historicalData} symbol={stock.symbol} />
        ) : (
          <TradingViewChart symbol={stock.symbol} />
        )}
        </div>
      )}

      {/* דוחות אינטראקטיביים */}
      {activeTab === 'reports' && (
        <InteractiveReports stock={stock} />
      )}
      {/* אינדיקטורים טכניים */}
      {activeTab === 'analysis' && (
      <TechnicalIndicators symbol={stock.symbol} />
      )}

      {/* מדדים פיננסיים מתקדמים */}
      {activeTab === 'analysis' && (
      <AdvancedMetrics stock={stock} />
      )}
    </div>
  );
};