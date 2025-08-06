import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { HistoricalPrice } from '../types/stock';
import { TrendingUp, TrendingDown, Calendar, Clock } from 'lucide-react';
import { stockApiService } from '../services/stockApiService';

interface StockChartProps {
  data: HistoricalPrice[];
  symbol: string;
}

type TimeFrame = '1D' | '1H' | '1W' | '1M' | '3M' | '1Y';

interface TimeFrameOption {
  key: TimeFrame;
  label: string;
  hours: number; // שינוי ליחידות שעות לדיוק טוב יותר
  resolution: string;
}

const timeFrameOptions: TimeFrameOption[] = [
  { key: '1H', label: 'שעה', hours: 1, resolution: '5' },
  { key: '1D', label: 'יום', hours: 24, resolution: '15' },
  { key: '1W', label: 'שבוע', hours: 168, resolution: 'D' }, // 7 ימים
  { key: '1M', label: 'חודש', hours: 720, resolution: 'D' }, // 30 ימים
  { key: '3M', label: '3 חודשים', hours: 2160, resolution: 'D' }, // 90 ימים
  { key: '1Y', label: 'שנה', hours: 8760, resolution: 'W' } // 365 ימים
];

export const StockChart: React.FC<StockChartProps> = ({ data: initialData, symbol }) => {
  const [selectedTimeFrame, setSelectedTimeFrame] = useState<TimeFrame>('1M'); // ברירת מחדל: חודש
  const [chartData, setChartData] = useState<HistoricalPrice[]>(initialData);
  const [loading, setLoading] = useState(false);
  const [returnPercentage, setReturnPercentage] = useState<number>(0);

  useEffect(() => {
    loadChartData(selectedTimeFrame);
  }, [selectedTimeFrame, symbol]);

  const loadChartData = async (timeFrame: TimeFrame) => {
    setLoading(true);
    try {
      const option = timeFrameOptions.find(opt => opt.key === timeFrame);
      if (!option) return;

      const newData = await stockApiService.getHistoricalData(symbol, option.hours, option.resolution);
      setChartData(newData);
      
      // חישוב אחוז תשואה
      if (newData.length > 1) {
        const firstPrice = newData[0].close;
        const lastPrice = newData[newData.length - 1].close;
        const returnPct = ((lastPrice - firstPrice) / firstPrice) * 100;
        setReturnPercentage(returnPct);
      }
    } catch (error) {
      console.error('Error loading chart data:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    if (selectedTimeFrame === '1H') {
      return date.toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' });
    } else if (selectedTimeFrame === '1D') {
      return date.toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' });
    }
    return date.toLocaleDateString('he-IL', { month: 'short', day: 'numeric' });
  };

  const formatXAxisLabel = (dateStr: string) => {
    const date = new Date(dateStr);
    switch (selectedTimeFrame) {
      case '1H':
        return date.toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' });
      case '1D':
        return date.toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' });
      case '1W':
        return date.toLocaleDateString('he-IL', { weekday: 'short' });
      case '1M':
      case '3M':
        return date.toLocaleDateString('he-IL', { month: 'short', day: 'numeric' });
      case '1Y':
        return date.toLocaleDateString('he-IL', { month: 'short' });
      default:
        return date.toLocaleDateString('he-IL', { month: 'short', day: 'numeric' });
    }
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-4 border border-gray-200 rounded-lg shadow-lg">
          <p className="text-sm text-gray-600 mb-2">{formatDate(label)}</p>
          <div className="space-y-1">
            <p className="text-sm"><span className="font-medium">פתיחה:</span> ${data.open.toFixed(2)}</p>
            <p className="text-sm"><span className="font-medium">סגירה:</span> ${data.close.toFixed(2)}</p>
            <p className="text-sm"><span className="font-medium">גבוה:</span> ${data.high.toFixed(2)}</p>
            <p className="text-sm"><span className="font-medium">נמוך:</span> ${data.low.toFixed(2)}</p>
            <p className="text-sm"><span className="font-medium">נפח:</span> {data.volume.toLocaleString()}</p>
          </div>
        </div>
      );
    }
    return null;
  };

  const isPositiveReturn = returnPercentage >= 0;

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      {/* כותרת וסטטיסטיקות */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">גרף מחירים - {symbol}</h3>
          <div className="flex items-center space-x-reverse space-x-4">
            <div className={`flex items-center space-x-reverse space-x-2 ${
              isPositiveReturn ? 'text-green-600' : 'text-red-600'
            }`}>
              {isPositiveReturn ? (
                <TrendingUp className="w-5 h-5" />
              ) : (
                <TrendingDown className="w-5 h-5" />
              )}
              <span className="font-bold text-lg">
                {isPositiveReturn ? '+' : ''}{returnPercentage.toFixed(2)}%
              </span>
            </div>
            <span className="text-gray-500 text-sm">
              תשואה ל{timeFrameOptions.find(opt => opt.key === selectedTimeFrame)?.label}
            </span>
          </div>
        </div>
        
        {loading && (
          <div className="flex items-center space-x-reverse space-x-2 text-blue-600">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
            <span className="text-sm">טוען...</span>
          </div>
        )}
      </div>

      {/* בחירת טיימפריים */}
      <div className="flex flex-wrap gap-2 mb-6 p-3 bg-gray-50 rounded-lg">
        <div className="flex items-center space-x-reverse space-x-2 text-gray-600 ml-4">
          <Clock className="w-4 h-4" />
          <span className="text-sm font-medium">טיימפריים:</span>
        </div>
        {timeFrameOptions.map((option) => (
          <button
            key={option.key}
            onClick={() => setSelectedTimeFrame(option.key)}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
              selectedTimeFrame === option.key
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
      
      {/* הגרף */}
      <div className="h-96 relative">
        {loading && (
          <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center z-10">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        )}
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="date" 
              tickFormatter={formatXAxisLabel}
              stroke="#666"
              fontSize={12}
              interval="preserveStartEnd"
            />
            <YAxis 
              stroke="#666"
              fontSize={12}
              tickFormatter={(value) => `$${value.toFixed(0)}`}
              domain={['dataMin - 1', 'dataMax + 1']}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line 
              type="monotone" 
              dataKey="close" 
              stroke={isPositiveReturn ? "#10b981" : "#ef4444"}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 6, fill: isPositiveReturn ? "#10b981" : "#ef4444" }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* מידע נוסף */}
      <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-gray-100">
        <div className="text-center">
          <p className="text-xs text-gray-500 mb-1">נקודות נתונים</p>
          <p className="font-semibold text-gray-900">{chartData.length}</p>
        </div>
        <div className="text-center">
          <p className="text-xs text-gray-500 mb-1">מחיר נוכחי</p>
          <p className="font-semibold text-gray-900">
            ${chartData.length > 0 ? chartData[chartData.length - 1].close.toFixed(2) : '0.00'}
          </p>
        </div>
        <div className="text-center">
          <p className="text-xs text-gray-500 mb-1">גבוה בתקופה</p>
          <p className="font-semibold text-green-600">
            ${Math.max(...chartData.map(d => d.high)).toFixed(2)}
          </p>
        </div>
        <div className="text-center">
          <p className="text-xs text-gray-500 mb-1">נמוך בתקופה</p>
          <p className="font-semibold text-red-600">
            ${Math.min(...chartData.map(d => d.low)).toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  );
};