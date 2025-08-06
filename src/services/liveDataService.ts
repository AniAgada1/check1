import { Stock, MarketIndicator, TechnicalIndicator, MarketNews } from '../types/stock';

// שירות סימולציה לנתונים בלייב
class LiveDataService {
  private subscribers: Map<string, ((data: Stock) => void)[]> = new Map();
  private intervals: Map<string, NodeJS.Timeout> = new Map();

  // הרשמה לעדכונים של מניה ספציפית
  subscribe(symbol: string, callback: (data: Stock) => void) {
    if (!this.subscribers.has(symbol)) {
      this.subscribers.set(symbol, []);
    }
    this.subscribers.get(symbol)!.push(callback);

    // התחלת עדכונים אוטומטיים
    if (!this.intervals.has(symbol)) {
      this.startLiveUpdates(symbol);
    }
  }

  // ביטול הרשמה
  unsubscribe(symbol: string, callback: (data: Stock) => void) {
    const subs = this.subscribers.get(symbol);
    if (subs) {
      const index = subs.indexOf(callback);
      if (index > -1) {
        subs.splice(index, 1);
      }
      
      // אם אין יותר מנויים, עצור עדכונים
      if (subs.length === 0) {
        this.stopLiveUpdates(symbol);
      }
    }
  }

  private startLiveUpdates(symbol: string) {
    const interval = setInterval(() => {
      const updatedStock = this.generateLiveUpdate(symbol);
      const callbacks = this.subscribers.get(symbol) || [];
      callbacks.forEach(callback => callback(updatedStock));
    }, 3000); // עדכון כל 3 שניות

    this.intervals.set(symbol, interval);
  }

  private stopLiveUpdates(symbol: string) {
    const interval = this.intervals.get(symbol);
    if (interval) {
      clearInterval(interval);
      this.intervals.delete(symbol);
    }
    this.subscribers.delete(symbol);
  }

  private generateLiveUpdate(symbol: string): Stock {
    // סימולציה של שינויי מחיר אקראיים
    const baseStocks: Record<string, Omit<Stock, 'price' | 'change' | 'changePercent'>> = {
      'AAPL': {
        symbol: 'AAPL',
        name: 'Apple Inc.',
        volume: Math.floor(Math.random() * 20000000) + 40000000,
        marketCap: 2750000000000,
        sector: 'טכנולוגיה'
      },
      'MSFT': {
        symbol: 'MSFT',
        name: 'Microsoft Corporation',
        volume: Math.floor(Math.random() * 15000000) + 20000000,
        marketCap: 2810000000000,
        sector: 'טכנולוגיה'
      },
      'GOOGL': {
        symbol: 'GOOGL',
        name: 'Alphabet Inc.',
        volume: Math.floor(Math.random() * 20000000) + 30000000,
        marketCap: 1780000000000,
        sector: 'טכנולוגיה'
      }
    };

    const baseStock = baseStocks[symbol] || baseStocks['AAPL'];
    const basePrices: Record<string, number> = {
      'AAPL': 175.43,
      'MSFT': 378.85,
      'GOOGL': 142.56,
      'AMZN': 145.32,
      'TSLA': 248.42,
      'NVDA': 875.28
    };

    const basePrice = basePrices[symbol] || 100;
    const volatility = 0.005; // 0.5% תנודתיות
    const change = (Math.random() - 0.5) * volatility * basePrice * 2;
    const newPrice = basePrice + change;
    const changePercent = (change / basePrice) * 100;

    return {
      ...baseStock,
      price: Number(newPrice.toFixed(2)),
      change: Number(change.toFixed(2)),
      changePercent: Number(changePercent.toFixed(2))
    };
  }

  // קבלת אינדיקטורי שוק
  getMarketIndicators(): MarketIndicator[] {
    return [
      {
        name: 'S&P 500',
        value: 4567.89,
        change: Math.random() * 40 - 20,
        changePercent: (Math.random() - 0.5) * 2
      },
      {
        name: 'NASDAQ',
        value: 14234.56,
        change: Math.random() * 100 - 50,
        changePercent: (Math.random() - 0.5) * 3
      },
      {
        name: 'DOW JONES',
        value: 34567.12,
        change: Math.random() * 200 - 100,
        changePercent: (Math.random() - 0.5) * 1.5
      }
    ];
  }

  // קבלת אינדיקטורים טכניים
  getTechnicalIndicators(symbol: string): TechnicalIndicator[] {
    const signals: ('buy' | 'sell' | 'hold')[] = ['buy', 'sell', 'hold'];
    
    return [
      {
        name: 'RSI (14)',
        value: Math.floor(Math.random() * 100),
        signal: signals[Math.floor(Math.random() * signals.length)],
        description: 'אינדיקטור כוח יחסי - מודד קנייה/מכירה יתר'
      },
      {
        name: 'MACD',
        value: Number((Math.random() * 10 - 5).toFixed(2)),
        signal: signals[Math.floor(Math.random() * signals.length)],
        description: 'התכנסות/התבדרות ממוצעים נעים'
      },
      {
        name: 'MA (50)',
        value: Number((Math.random() * 200 + 100).toFixed(2)),
        signal: signals[Math.floor(Math.random() * signals.length)],
        description: 'ממוצע נע של 50 ימים'
      }
    ];
  }

  // קבלת חדשות שוק
  getMarketNews(): MarketNews[] {
    const newsItems = [
      {
        title: 'עליית מחירי הטכנולוגיה ממשיכה',
        summary: 'מניות הטכנולוגיה רושמות עליות חדות בעקבות תוצאות רבעוניות חזקות',
        source: 'רויטרס',
        impact: 'positive' as const
      },
      {
        title: 'הפד שוקל העלאת ריבית נוספת',
        summary: 'בנק הפדרל האמריקני רומז על העלאת ריבית אפשרית בישיבה הבאה',
        source: 'בלומברג',
        impact: 'negative' as const
      },
      {
        title: 'תוצאות רבעוניות מעורבות',
        summary: 'חברות הטכנולוגיה מציגות תוצאות מעורבות לרבעון השלישי',
        source: 'CNBC',
        impact: 'neutral' as const
      }
    ];

    return newsItems.map((item, index) => ({
      id: `news-${index}`,
      ...item,
      timestamp: new Date(Date.now() - Math.random() * 3600000).toISOString()
    }));
  }
}

export const liveDataService = new LiveDataService();