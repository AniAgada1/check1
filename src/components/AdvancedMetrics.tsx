import React from 'react';
import { TrendingUp, DollarSign, BarChart3, PieChart, Target, Zap } from 'lucide-react';
import { Stock } from '../types/stock';

interface AdvancedMetricsProps {
  stock: Stock;
}

interface MetricCard {
  title: string;
  value: string;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon: React.ComponentType<any>;
  description: string;
  color: string;
}

export const AdvancedMetrics: React.FC<AdvancedMetricsProps> = ({ stock }) => {
  // חישוב מדדים מתקדמים
  const calculatePE = (): string => {
    // הערכה בסיסית של P/E לפי סקטור
    const sectorPE: Record<string, number> = {
      'טכנולוגיה': 25,
      'צריכה': 18,
      'רכב': 15,
      'בידור': 22
    };
    const pe = sectorPE[stock.sector] || 20;
    return pe.toFixed(1);
  };

  const calculateEPS = (): string => {
    // הערכת EPS בסיסית
    const eps = stock.price / parseFloat(calculatePE());
    return eps.toFixed(2);
  };

  const calculateDividendYield = (): string => {
    // הערכת דיבידנד בסיסית
    const dividendYields: Record<string, number> = {
      'AAPL': 0.5,
      'MSFT': 0.7,
      'GOOGL': 0,
      'AMZN': 0,
      'TSLA': 0,
      'NVDA': 0.1
    };
    return (dividendYields[stock.symbol] || 0).toFixed(1);
  };

  const calculateBeta = (): string => {
    // הערכת בטא בסיסית
    const betas: Record<string, number> = {
      'AAPL': 1.2,
      'MSFT': 0.9,
      'GOOGL': 1.1,
      'AMZN': 1.3,
      'TSLA': 2.0,
      'NVDA': 1.8
    };
    return (betas[stock.symbol] || 1.0).toFixed(2);
  };

  const calculate52WeekRange = (): { low: string; high: string } => {
    // הערכה של טווח 52 שבועות
    const volatility = 0.3; // 30% תנודתיות שנתית
    const low = stock.price * (1 - volatility);
    const high = stock.price * (1 + volatility);
    return {
      low: low.toFixed(2),
      high: high.toFixed(2)
    };
  };

  const weekRange = calculate52WeekRange();

  const metrics: MetricCard[] = [
    {
      title: 'יחס מחיר לרווח (P/E)',
      value: calculatePE(),
      icon: Target,
      description: 'יחס המחיר לרווח למניה - מודד יקרות המניה',
      color: 'text-blue-600',
      changeType: parseFloat(calculatePE()) < 20 ? 'positive' : 'negative'
    },
    {
      title: 'רווח למניה (EPS)',
      value: `$${calculateEPS()}`,
      icon: DollarSign,
      description: 'רווח נקי חלקי מספר המניות הקיימות',
      color: 'text-green-600'
    },
    {
      title: 'תשואת דיבידנד',
      value: `${calculateDividendYield()}%`,
      icon: PieChart,
      description: 'אחוז הדיבידנד השנתי ביחס למחיר המניה',
      color: 'text-purple-600',
      changeType: parseFloat(calculateDividendYield()) > 2 ? 'positive' : 'neutral'
    },
    {
      title: 'בטא (Beta)',
      value: calculateBeta(),
      icon: BarChart3,
      description: 'מדד התנודתיות ביחס לשוק הכללי',
      color: 'text-orange-600',
      changeType: parseFloat(calculateBeta()) < 1.5 ? 'positive' : 'negative'
    },
    {
      title: 'טווח 52 שבועות - נמוך',
      value: `$${weekRange.low}`,
      icon: TrendingUp,
      description: 'המחיר הנמוך ביותר ב-52 השבועות האחרונים',
      color: 'text-red-600'
    },
    {
      title: 'טווח 52 שבועות - גבוה',
      value: `$${weekRange.high}`,
      icon: TrendingUp,
      description: 'המחיר הגבוה ביותר ב-52 השבועות האחרונים',
      color: 'text-green-600'
    }
  ];

  const getChangeColor = (changeType?: string) => {
    switch (changeType) {
      case 'positive':
        return 'text-green-600 bg-green-50';
      case 'negative':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center space-x-reverse space-x-3 mb-6">
        <Zap className="w-6 h-6 text-yellow-600" />
        <h3 className="text-xl font-bold text-gray-900">מדדים פיננסיים מתקדמים</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {metrics.map((metric, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <metric.icon className={`w-6 h-6 ${metric.color}`} />
              {metric.changeType && (
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getChangeColor(metric.changeType)}`}>
                  {metric.changeType === 'positive' ? 'טוב' : metric.changeType === 'negative' ? 'זהירות' : 'נייטרלי'}
                </span>
              )}
            </div>
            
            <h4 className="font-semibold text-gray-900 mb-2 text-sm">{metric.title}</h4>
            
            <div className="mb-3">
              <span className={`text-2xl font-bold ${metric.color}`}>
                {metric.value}
              </span>
            </div>

            <p className="text-xs text-gray-600 leading-relaxed">
              {metric.description}
            </p>
          </div>
        ))}
      </div>

      {/* סיכום מהיר */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h4 className="font-semibold text-blue-900 mb-2">סיכום מהיר</h4>
        <p className="text-sm text-blue-800">
          המניה נסחרת ב-P/E של {calculatePE()}, עם בטא של {calculateBeta()}. 
          {parseFloat(calculateDividendYield()) > 0 
            ? ` משלמת דיבידנד של ${calculateDividendYield()}%.`
            : ' לא משלמת דיבידנד.'
          }
        </p>
      </div>
    </div>
  );
};