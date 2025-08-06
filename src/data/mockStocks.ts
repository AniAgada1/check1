import { Stock, StockData, HistoricalPrice } from '../types/stock';

// רשימת המניות החמות ביותר (Top 10)
export const hotStocks = ['AAPL', 'MSFT', 'GOOGL', 'AMZN', 'TSLA', 'NVDA', 'META', 'NFLX', 'AMD', 'CRM'];

// נתונים מדומים כגיבוי למניות פופולריות
export const fallbackStocks: Stock[] = [
  {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    price: 175.43,
    change: 2.15,
    changePercent: 1.24,
    volume: 45234567,
    marketCap: 2750000000000,
    sector: 'טכנולוגיה'
  },
  {
    symbol: 'MSFT',
    name: 'Microsoft Corporation',
    price: 378.85,
    change: -1.23,
    changePercent: -0.32,
    volume: 23456789,
    marketCap: 2810000000000,
    sector: 'טכנולוגיה'
  },
  {
    symbol: 'GOOGL',
    name: 'Alphabet Inc.',
    price: 142.56,
    change: 3.45,
    changePercent: 2.48,
    volume: 34567890,
    marketCap: 1780000000000,
    sector: 'טכנולוגיה'
  },
  {
    symbol: 'AMZN',
    name: 'Amazon.com Inc.',
    price: 145.32,
    change: -0.87,
    changePercent: -0.59,
    volume: 28765432,
    marketCap: 1520000000000,
    sector: 'צריכה'
  },
  {
    symbol: 'TSLA',
    name: 'Tesla Inc.',
    price: 248.42,
    change: 12.34,
    changePercent: 5.23,
    volume: 67890123,
    marketCap: 790000000000,
    sector: 'רכב'
  },
  {
    symbol: 'NVDA',
    name: 'NVIDIA Corporation',
    price: 875.28,
    change: 15.67,
    changePercent: 1.82,
    volume: 45678901,
    marketCap: 2160000000000,
    sector: 'טכנולוגיה'
  },
  {
    symbol: 'META',
    name: 'Meta Platforms Inc.',
    price: 324.57,
    change: 4.23,
    changePercent: 1.32,
    volume: 18765432,
    marketCap: 820000000000,
    sector: 'טכנולוגיה'
  },
  {
    symbol: 'NFLX',
    name: 'Netflix Inc.',
    price: 445.67,
    change: -2.34,
    changePercent: -0.52,
    volume: 12345678,
    marketCap: 195000000000,
    sector: 'בידור'
  },
  {
    symbol: 'AMD',
    name: 'Advanced Micro Devices Inc.',
    price: 112.34,
    change: 5.67,
    changePercent: 5.31,
    volume: 56789012,
    marketCap: 180000000000,
    sector: 'טכנולוגיה'
  },
  {
    symbol: 'CRM',
    name: 'Salesforce Inc.',
    price: 267.89,
    change: 1.45,
    changePercent: 0.54,
    volume: 9876543,
    marketCap: 260000000000,
    sector: 'טכנולוגיה'
  }
];

// יצירת נתונים היסטוריים מדומים
const generateHistoricalData = (basePrice: number, days: number = 30): HistoricalPrice[] => {
  const data: HistoricalPrice[] = [];
  let currentPrice = basePrice;
  
  for (let i = days; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    
    const volatility = 0.02; // 2% תנודתיות יומית
    const change = (Math.random() - 0.5) * volatility * currentPrice;
    
    const open = currentPrice;
    const close = currentPrice + change;
    const high = Math.max(open, close) + Math.random() * 0.01 * currentPrice;
    const low = Math.min(open, close) - Math.random() * 0.01 * currentPrice;
    const volume = Math.floor(Math.random() * 50000000) + 10000000;
    
    data.push({
      date: date.toISOString().split('T')[0],
      open: Number(open.toFixed(2)),
      high: Number(high.toFixed(2)),
      low: Number(low.toFixed(2)),
      close: Number(close.toFixed(2)),
      volume
    });
    
    currentPrice = close;
  }
  
  return data;
};

export const getStockData = (symbol: string): StockData | null => {
  const stock = fallbackStocks.find(s => s.symbol === symbol);
  if (!stock) return null;
  
  return {
    ...stock,
    historicalData: generateHistoricalData(stock.price)
  };
};

export const searchStocks = (query: string): Stock[] => {
  if (!query.trim()) return fallbackStocks.slice(0, 6);
  
  const lowercaseQuery = query.toLowerCase();
  return fallbackStocks.filter(stock => 
    stock.symbol.toLowerCase().includes(lowercaseQuery) ||
    stock.name.toLowerCase().includes(lowercaseQuery)
  );
};