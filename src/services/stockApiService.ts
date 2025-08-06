import axios from 'axios';
import { Stock, StockData, HistoricalPrice, MarketIndicator } from '../types/stock';
import { fallbackStocks } from '../data/mockStocks';
import { searchStockDatabase, getStockInfo } from '../data/stockDatabase';

const API_KEY = import.meta.env.VITE_FINNHUB_API_KEY || 'demo';
const BASE_URL = 'https://finnhub.io/api/v1';

class StockApiService {
  private cache: Map<string, { data: any; timestamp: number }> = new Map();
  private readonly CACHE_DURATION = 60000; // דקה - למניעת rate limit

  private async makeRequest(endpoint: string, params: Record<string, string> = {}) {
    const url = `${BASE_URL}${endpoint}`;
    const cacheKey = `${url}?${new URLSearchParams(params).toString()}`;
    const cached = this.cache.get(cacheKey);
    
    if (cached && Date.now() - cached.timestamp < this.CACHE_DURATION) {
      return cached.data;
    }

    try {
      // אם אין API key או הוא demo, השתמש בנתונים מדומים
      if (!API_KEY || API_KEY === 'demo') {
        return this.getFallbackData(endpoint, params);
      }

      const response = await axios.get(url, { 
        params: {
          ...params,
          token: API_KEY
        }
      });
      
      const data = response.data;
      
      // בדיקה אם יש שגיאה מה-API
      if (data.error) {
        return this.getFallbackData(endpoint, params);
      }
      
      this.cache.set(cacheKey, { data, timestamp: Date.now() });
      return data;
    } catch (error) {
      console.error('Finnhub API Error:', error);
      
      // בכל מקרה של שגיאה, השתמש בנתונים מדומים
      return this.getFallbackData(endpoint, params);
    }
  }

  private getFallbackData(endpoint: string, params: Record<string, string>) {
    const symbol = params.symbol;
    
    if (endpoint === '/quote') {
      const fallback = fallbackStocks.find(s => s.symbol === symbol);
      if (fallback) {
        // הוסף רנדומיות למחירים לסימולציה של עדכונים בלייב
        const priceChange = (Math.random() - 0.5) * 0.01 * fallback.price;
        return {
          c: fallback.price + priceChange, // current price
          d: priceChange, // change
          dp: (priceChange / fallback.price) * 100, // change percent
          h: fallback.price * 1.02, // high
          l: fallback.price * 0.98, // low
          o: fallback.price, // open
          pc: fallback.price // previous close
        };
      }
    }
    
    if (endpoint === '/stock/profile2') {
      const fallback = fallbackStocks.find(s => s.symbol === symbol);
      if (fallback) {
        return {
          name: fallback.name,
          finnhubIndustry: fallback.sector === 'טכנולוגיה' ? 'Technology' : 'Consumer Cyclical',
          marketCapitalization: fallback.marketCap / 1000000 // Finnhub expects in millions
        };
      }
    }

    if (endpoint === '/search') {
      const query = params.q?.toLowerCase() || '';
      const results = fallbackStocks
        .filter(stock => 
          stock.symbol.toLowerCase().includes(query) ||
          stock.name.toLowerCase().includes(query)
        )
        .slice(0, 6)
        .map(stock => ({
          symbol: stock.symbol,
          description: stock.name,
          displaySymbol: stock.symbol,
          type: 'Common Stock'
        }));
      
      return { result: results };
    }

    if (endpoint === '/stock/candle') {
      // יצירת נתונים היסטוריים מדומים
      const symbol = params.symbol;
      const fallback = fallbackStocks.find(s => s.symbol === symbol);
      const basePrice = fallback?.price || 150;
      const days = 30;
      
      const timestamps: number[] = [];
      const opens: number[] = [];
      const highs: number[] = [];
      const lows: number[] = [];
      const closes: number[] = [];
      const volumes: number[] = [];
      
      for (let i = days - 1; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        timestamps.push(Math.floor(date.getTime() / 1000));
        
        const variation = (Math.random() - 0.5) * 0.1;
        const dayPrice = basePrice * (1 + variation);
        const dayVariation = dayPrice * 0.02;
        
        const open = dayPrice + (Math.random() - 0.5) * dayVariation;
        const close = dayPrice + (Math.random() - 0.5) * dayVariation;
        const high = Math.max(open, close) + Math.random() * dayVariation;
        const low = Math.min(open, close) - Math.random() * dayVariation;
        
        opens.push(open);
        highs.push(high);
        lows.push(low);
        closes.push(close);
        volumes.push(Math.floor(Math.random() * 10000000) + 1000000);
      }
      
      return {
        s: 'ok',
        t: timestamps,
        o: opens,
        h: highs,
        l: lows,
        c: closes,
        v: volumes
      };
    }
    
    return null;
  }

  async getQuote(symbol: string): Promise<Stock | null> {
    try {
      // בדיקה אם המניה קיימת במסד הנתונים
      const stockInfo = getStockInfo(symbol);
      if (stockInfo) {
        return this.createMockStock(stockInfo.symbol, stockInfo.name, stockInfo.sector);
      }
      
      const [quoteData, profileData] = await Promise.all([
        this.makeRequest('/quote', { symbol }),
        this.makeRequest('/stock/profile2', { symbol })
      ]);

      if (!quoteData || quoteData.c === 0) {
        // אם לא נמצא ב-API, נסה ליצור מניה מדומה
        return this.createMockStock(symbol, `${symbol} Corporation`, 'כללי');
      }

      const price = quoteData.c;
      const change = quoteData.d;
      const changePercent = quoteData.dp;

      return {
        symbol: symbol,
        name: profileData?.name || `${symbol} Corporation`,
        price: Number(price.toFixed(2)),
        change: Number(change.toFixed(2)),
        changePercent: Number(changePercent.toFixed(2)),
        volume: Math.floor(Math.random() * 50000000) + 10000000, // Finnhub לא תמיד מחזיר volume
        marketCap: profileData?.marketCapitalization * 1000000 || 100000000000,
        sector: this.translateSector(profileData?.finnhubIndustry || 'Technology')
      };
    } catch (error) {
      console.error(`Error fetching quote for ${symbol}:`, error);
      // במקרה של שגיאה, נסה ליצור מניה מדומה
      const stockInfo = getStockInfo(symbol);
      if (stockInfo) {
        return this.createMockStock(stockInfo.symbol, stockInfo.name, stockInfo.sector);
      }
      return this.createMockStock(symbol, `${symbol} Corporation`, 'כללי');
    }
  }

  async getHistoricalData(symbol: string, hours: number = 720, resolution: string = 'D'): Promise<HistoricalPrice[]> {
    try {
      const to = Math.floor(Date.now() / 1000);
      let from: number;
      
      // חישוב זמן התחלה בשעות
      from = to - (hours * 60 * 60);
      
      // התאמה לשעות השוק - אם השוק סגור, קח נתונים מהשעה האחרונה בשוק
      const now = new Date();
      const currentHour = now.getHours();
      const currentDay = now.getDay(); // 0 = ראשון, 6 = שבת
      
      // בדיקה אם השוק סגור (מחוץ לשעות 9:30-16:00 ET, או סוף שבוע)
      const isWeekend = currentDay === 0 || currentDay === 6;
      const isAfterHours = currentHour < 9 || currentHour >= 16;
      
      if (isWeekend || isAfterHours) {
        // אם השוק סגור, קח נתונים עד השעה האחרונה שהשוק היה פתוח
        const lastMarketClose = new Date();
        if (isWeekend) {
          // אם זה סוף שבוע, קח עד יום שישי 16:00
          const daysToFriday = currentDay === 0 ? 2 : 1; // ראשון = 2 ימים אחורה, שבת = 1 יום
          lastMarketClose.setDate(now.getDate() - daysToFriday);
          lastMarketClose.setHours(16, 0, 0, 0);
        } else if (isAfterHours && currentHour >= 16) {
          // אחרי שעות היום - קח עד 16:00 היום
          lastMarketClose.setHours(16, 0, 0, 0);
        } else {
          // לפני שעות היום - קח עד 16:00 אתמול
          lastMarketClose.setDate(now.getDate() - 1);
          lastMarketClose.setHours(16, 0, 0, 0);
        }
        
        const adjustedTo = Math.floor(lastMarketClose.getTime() / 1000);
        from = adjustedTo - (hours * 60 * 60);
      }

      const data = await this.makeRequest('/stock/candle', {
        symbol,
        resolution,
        from: from.toString(),
        to: (isWeekend || isAfterHours ? Math.floor(lastMarketClose.getTime() / 1000) : to).toString()
      });

      if (!data || data.s !== 'ok' || !data.c) {
        // אם אין נתונים מה-API, צור נתונים מדומים
        return this.generateMockHistoricalData(symbol, hours, resolution);
      }

      const historicalData: HistoricalPrice[] = [];
      
      for (let i = 0; i < data.c.length; i++) {
        const date = new Date(data.t[i] * 1000);
        historicalData.push({
          date: resolution === '5' || resolution === '15' || resolution === '1' 
            ? date.toISOString() // כולל שעה לרזולוציות קצרות
            : date.toISOString().split('T')[0], // רק תאריך לרזולוציות ארוכות
          open: Number(data.o[i].toFixed(2)),
          high: Number(data.h[i].toFixed(2)),
          low: Number(data.l[i].toFixed(2)),
          close: Number(data.c[i].toFixed(2)),
          volume: data.v[i] || Math.floor(Math.random() * 10000000) + 1000000
        });
      }

      return historicalData.reverse();
    } catch (error) {
      console.error(`Error fetching historical data for ${symbol}:`, error);
      return this.generateMockHistoricalData(symbol, hours, resolution);
    }
  }

  private generateMockHistoricalData(symbol: string, hours: number, resolution: string = 'D'): HistoricalPrice[] {
    const basePrice = 150 + Math.random() * 200;
    const historicalData: HistoricalPrice[] = [];
    
    // חישוב מספר נקודות נתונים לפי רזולוציה
    let dataPoints: number;
    let timeIncrement: number; // במילישניות
    
    switch (resolution) {
      case '5': // 5 דקות
        dataPoints = Math.floor(hours / 5 * 60); // כל 5 דקות
        timeIncrement = 5 * 60 * 1000; // 5 דקות
        break;
      case '15': // 15 דקות
        dataPoints = Math.floor(hours * 4); // כל 15 דקות
        timeIncrement = 15 * 60 * 1000; // 15 דקות
        break;
      case '1': // דקה (לא בשימוש כרגע)
        dataPoints = hours * 60; // דקות
        timeIncrement = 60 * 1000; // דקה
        break;
      case 'D': // יומי
        dataPoints = Math.floor(hours / 24); // ימים
        timeIncrement = 24 * 60 * 60 * 1000; // יום
        break;
      case 'W': // שבועי
        dataPoints = Math.ceil(hours / (7 * 24)); // שבועות
        timeIncrement = 7 * 24 * 60 * 60 * 1000; // שבוע
        break;
      default:
        dataPoints = Math.floor(hours / 24); // ימים
        timeIncrement = 24 * 60 * 60 * 1000; // יום
    }

    for (let i = dataPoints - 1; i >= 0; i--) {
      const date = new Date();
      date.setTime(date.getTime() - (i * timeIncrement));
      
      const variation = (Math.random() - 0.5) * 0.1;
      const dayPrice = basePrice * (1 + variation);
      const dayVariation = dayPrice * 0.02;
      
      const open = dayPrice + (Math.random() - 0.5) * dayVariation;
      const close = dayPrice + (Math.random() - 0.5) * dayVariation;
      const high = Math.max(open, close) + Math.random() * dayVariation;
      const low = Math.min(open, close) - Math.random() * dayVariation;
      
      historicalData.push({
        date: resolution === '5' || resolution === '15' || resolution === '1'
          ? date.toISOString() // כולל שעה לרזולוציות קצרות
          : date.toISOString().split('T')[0], // רק תאריך לרזולוציות ארוכות
        open: Number(open.toFixed(2)),
        high: Number(high.toFixed(2)),
        low: Number(low.toFixed(2)),
        close: Number(close.toFixed(2)),
        volume: Math.floor(Math.random() * 10000000) + 1000000
      });
    }
    
    return historicalData;
  }

  async searchStocks(query: string): Promise<Stock[]> {
    try {
      if (!query.trim()) {
        return await this.getHotStocks();
      }

      // חיפוש במסד הנתונים המקומי
      const searchResults = searchStockDatabase(query);
      
      // יצירת מניות עם נתונים מדומים
      const results: Stock[] = [];
      
      for (const stockInfo of searchResults) {
        const mockStock = this.createMockStock(stockInfo.symbol, stockInfo.name, stockInfo.sector);
        results.push(mockStock);
      }
      
      return results.slice(0, 10);
    } catch (error) {
      console.error('Error searching stocks:', error);
      return this.searchFallbackStocks(query);
    }
  }

  private createMockStock(symbol: string, name: string, sector: string): Stock {
    // יצירת מחיר בסיס אקראי
    const basePrice = Math.random() * 500 + 50; // בין 50 ל-550
    const change = (Math.random() - 0.5) * 0.05 * basePrice; // עד 5% שינוי
    const changePercent = (change / basePrice) * 100;
    
    return {
      symbol,
      name,
      price: Number(basePrice.toFixed(2)),
      change: Number(change.toFixed(2)),
      changePercent: Number(changePercent.toFixed(2)),
      volume: Math.floor(Math.random() * 50000000) + 1000000,
      marketCap: Math.floor(Math.random() * 1000000000000) + 10000000000, // בין 10B ל-1T
      sector
    };
  }
  private searchFallbackStocks(query: string): Stock[] {
    if (!query.trim()) return fallbackStocks.slice(0, 10);
    
    const lowercaseQuery = query.toLowerCase();
    const results = fallbackStocks.filter(stock => 
      stock.symbol.toLowerCase().includes(lowercaseQuery) ||
      stock.name.toLowerCase().includes(lowercaseQuery)
    );
    
    return results.map(stock => {
      const priceChange = (Math.random() - 0.5) * 0.02 * stock.price;
      return {
        ...stock,
        price: Number((stock.price + priceChange).toFixed(2)),
        change: Number(priceChange.toFixed(2)),
        changePercent: Number(((priceChange / stock.price) * 100).toFixed(2))
      };
    });
  }

  async getHotStocks(): Promise<Stock[]> {
    const hotSymbols = ['AAPL', 'MSFT', 'GOOGL', 'AMZN', 'TSLA', 'NVDA', 'META', 'NFLX', 'AMD', 'CRM'];
    const promises = hotSymbols.map(symbol => this.getQuote(symbol));
    const results = await Promise.all(promises);
    return results.filter(stock => stock !== null) as Stock[];
  }

  async getMarketIndicators(): Promise<MarketIndicator[]> {
    try {
      const [spyData, qqqData, diaData] = await Promise.all([
        this.getQuote('SPY'),
        this.getQuote('QQQ'), 
        this.getQuote('DIA')
      ]);

      const indicators: MarketIndicator[] = [];

      if (spyData) {
        indicators.push({
          name: 'S&P 500',
          value: spyData.price * 10, // המרה לאינדקס
          change: spyData.change * 10,
          changePercent: spyData.changePercent
        });
      }

      if (qqqData) {
        indicators.push({
          name: 'NASDAQ',
          value: qqqData.price * 40, // המרה לאינדקס
          change: qqqData.change * 40,
          changePercent: qqqData.changePercent
        });
      }

      if (diaData) {
        indicators.push({
          name: 'DOW JONES',
          value: diaData.price * 100, // המרה לאינדקס
          change: diaData.change * 100,
          changePercent: diaData.changePercent
        });
      }

      return indicators;
    } catch (error) {
      console.error('Error fetching market indicators:', error);
      return [];
    }
  }

  async getTechnicalIndicators(symbol: string) {
    // Finnhub לא מספק אינדיקטורים טכניים בחינם
    // נחזיר נתונים מדומים
    const signals: ('buy' | 'sell' | 'hold')[] = ['buy', 'sell', 'hold'];
    
    return {
      rsi: {
        name: 'RSI (14)',
        value: Math.floor(Math.random() * 100),
        signal: signals[Math.floor(Math.random() * signals.length)],
        description: 'אינדיקטור כוח יחסי - מודד קנייה/מכירה יתר'
      },
      macd: {
        name: 'MACD',
        value: Number((Math.random() * 10 - 5).toFixed(2)),
        signal: signals[Math.floor(Math.random() * signals.length)],
        description: 'התכנסות/התבדרות ממוצעים נעים'
      },
      sma: {
        name: 'MA (50)',
        value: Number((Math.random() * 200 + 100).toFixed(2)),
        signal: signals[Math.floor(Math.random() * signals.length)],
        description: 'ממוצע נע של 50 ימים'
      }
    };
  }

  private translateSector(sector: string): string {
    const sectorMap: Record<string, string> = {
      'Technology': 'טכנולוגיה',
      'Consumer Cyclical': 'צריכה',
      'Automotive': 'רכב',
      'Entertainment': 'בידור',
      'Financial Services': 'פיננסים',
      'Healthcare': 'בריאות',
      'Energy': 'אנרגיה',
      'Real Estate': 'נדל"ן',
      'Utilities': 'שירותים',
      'Materials': 'חומרים'
    };
    
    return sectorMap[sector] || 'כללי';
  }
}

export const stockApiService = new StockApiService();