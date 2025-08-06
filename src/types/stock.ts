export interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  marketCap: number;
  sector: string;
}

export interface StockData {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  marketCap: number;
  sector: string;
  historicalData: HistoricalPrice[];
}

export interface HistoricalPrice {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface SearchResult {
  symbol: string;
  name: string;
  sector: string;
  marketCap: number;
}

export interface MarketIndicator {
  name: string;
  value: number;
  change: number;
  changePercent: number;
}

export interface TechnicalIndicator {
  name: string;
  value: number;
  signal: 'buy' | 'sell' | 'hold';
  description: string;
}

export interface MarketNews {
  id: string;
  title: string;
  summary: string;
  timestamp: string;
  source: string;
  impact: 'positive' | 'negative' | 'neutral';
}

export interface MarketStatus {
  name: string;
  isOpen: boolean;
  nextEvent: 'open' | 'close';
  timeUntilEvent: string;
  timezone: string;
  currentTime: string;
}