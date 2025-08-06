// מסד נתונים מורחב של מניות פופולריות
export interface StockInfo {
  symbol: string;
  name: string;
  sector: string;
  exchange: string;
  marketCap?: number;
}

// מסד נתונים מורחב של מניות
export const stockDatabase: StockInfo[] = [
  // טכנולוגיה - FAANG + עוד
  { symbol: 'AAPL', name: 'Apple Inc.', sector: 'טכנולוגיה', exchange: 'NASDAQ' },
  { symbol: 'MSFT', name: 'Microsoft Corporation', sector: 'טכנולוגיה', exchange: 'NASDAQ' },
  { symbol: 'GOOGL', name: 'Alphabet Inc. Class A', sector: 'טכנולוגיה', exchange: 'NASDAQ' },
  { symbol: 'GOOG', name: 'Alphabet Inc. Class C', sector: 'טכנולוגיה', exchange: 'NASDAQ' },
  { symbol: 'AMZN', name: 'Amazon.com Inc.', sector: 'צריכה', exchange: 'NASDAQ' },
  { symbol: 'META', name: 'Meta Platforms Inc.', sector: 'טכנולוגיה', exchange: 'NASDAQ' },
  { symbol: 'NFLX', name: 'Netflix Inc.', sector: 'בידור', exchange: 'NASDAQ' },
  
  // טכנולוגיה נוספת
  { symbol: 'NVDA', name: 'NVIDIA Corporation', sector: 'טכנולוגיה', exchange: 'NASDAQ' },
  { symbol: 'AMD', name: 'Advanced Micro Devices Inc.', sector: 'טכנולוגיה', exchange: 'NASDAQ' },
  { symbol: 'INTC', name: 'Intel Corporation', sector: 'טכנולוגיה', exchange: 'NASDAQ' },
  { symbol: 'CRM', name: 'Salesforce Inc.', sector: 'טכנולוגיה', exchange: 'NYSE' },
  { symbol: 'ORCL', name: 'Oracle Corporation', sector: 'טכנולוגיה', exchange: 'NYSE' },
  { symbol: 'ADBE', name: 'Adobe Inc.', sector: 'טכנולוגיה', exchange: 'NASDAQ' },
  { symbol: 'NOW', name: 'ServiceNow Inc.', sector: 'טכנולוגיה', exchange: 'NYSE' },
  { symbol: 'INTU', name: 'Intuit Inc.', sector: 'טכנולוגיה', exchange: 'NASDAQ' },
  { symbol: 'IBM', name: 'International Business Machines Corporation', sector: 'טכנולוגיה', exchange: 'NYSE' },
  { symbol: 'CSCO', name: 'Cisco Systems Inc.', sector: 'טכנולוגיה', exchange: 'NASDAQ' },
  { symbol: 'QCOM', name: 'QUALCOMM Incorporated', sector: 'טכנולוגיה', exchange: 'NASDAQ' },
  { symbol: 'AVGO', name: 'Broadcom Inc.', sector: 'טכנולוגיה', exchange: 'NASDAQ' },
  { symbol: 'TXN', name: 'Texas Instruments Incorporated', sector: 'טכנולוגיה', exchange: 'NASDAQ' },
  
  // רכב וחשמל
  { symbol: 'TSLA', name: 'Tesla Inc.', sector: 'רכב', exchange: 'NASDAQ' },
  { symbol: 'F', name: 'Ford Motor Company', sector: 'רכב', exchange: 'NYSE' },
  { symbol: 'GM', name: 'General Motors Company', sector: 'רכב', exchange: 'NYSE' },
  { symbol: 'RIVN', name: 'Rivian Automotive Inc.', sector: 'רכב', exchange: 'NASDAQ' },
  { symbol: 'LCID', name: 'Lucid Group Inc.', sector: 'רכב', exchange: 'NASDAQ' },
  { symbol: 'NIO', name: 'NIO Inc.', sector: 'רכב', exchange: 'NYSE' },
  
  // פיננסים
  { symbol: 'JPM', name: 'JPMorgan Chase & Co.', sector: 'פיננסים', exchange: 'NYSE' },
  { symbol: 'BAC', name: 'Bank of America Corporation', sector: 'פיננסים', exchange: 'NYSE' },
  { symbol: 'WFC', name: 'Wells Fargo & Company', sector: 'פיננסים', exchange: 'NYSE' },
  { symbol: 'GS', name: 'The Goldman Sachs Group Inc.', sector: 'פיננסים', exchange: 'NYSE' },
  { symbol: 'MS', name: 'Morgan Stanley', sector: 'פיננסים', exchange: 'NYSE' },
  { symbol: 'C', name: 'Citigroup Inc.', sector: 'פיננסים', exchange: 'NYSE' },
  { symbol: 'BRK.A', name: 'Berkshire Hathaway Inc. Class A', sector: 'פיננסים', exchange: 'NYSE' },
  { symbol: 'BRK.B', name: 'Berkshire Hathaway Inc. Class B', sector: 'פיננסים', exchange: 'NYSE' },
  { symbol: 'V', name: 'Visa Inc.', sector: 'פיננסים', exchange: 'NYSE' },
  { symbol: 'MA', name: 'Mastercard Incorporated', sector: 'פיננסים', exchange: 'NYSE' },
  { symbol: 'PYPL', name: 'PayPal Holdings Inc.', sector: 'פיננסים', exchange: 'NASDAQ' },
  
  // בריאות ותרופות
  { symbol: 'JNJ', name: 'Johnson & Johnson', sector: 'בריאות', exchange: 'NYSE' },
  { symbol: 'PFE', name: 'Pfizer Inc.', sector: 'בריאות', exchange: 'NYSE' },
  { symbol: 'UNH', name: 'UnitedHealth Group Incorporated', sector: 'בריאות', exchange: 'NYSE' },
  { symbol: 'MRNA', name: 'Moderna Inc.', sector: 'בריאות', exchange: 'NASDAQ' },
  { symbol: 'ABBV', name: 'AbbVie Inc.', sector: 'בריאות', exchange: 'NYSE' },
  { symbol: 'TMO', name: 'Thermo Fisher Scientific Inc.', sector: 'בריאות', exchange: 'NYSE' },
  { symbol: 'ABT', name: 'Abbott Laboratories', sector: 'בריאות', exchange: 'NYSE' },
  { symbol: 'LLY', name: 'Eli Lilly and Company', sector: 'בריאות', exchange: 'NYSE' },
  { symbol: 'BMY', name: 'Bristol-Myers Squibb Company', sector: 'בריאות', exchange: 'NYSE' },
  { symbol: 'MRK', name: 'Merck & Co. Inc.', sector: 'בריאות', exchange: 'NYSE' },
  
  // צריכה וקמעונאות
  { symbol: 'WMT', name: 'Walmart Inc.', sector: 'צריכה', exchange: 'NYSE' },
  { symbol: 'HD', name: 'The Home Depot Inc.', sector: 'צריכה', exchange: 'NYSE' },
  { symbol: 'PG', name: 'The Procter & Gamble Company', sector: 'צריכה', exchange: 'NYSE' },
  { symbol: 'KO', name: 'The Coca-Cola Company', sector: 'צריכה', exchange: 'NYSE' },
  { symbol: 'PEP', name: 'PepsiCo Inc.', sector: 'צריכה', exchange: 'NASDAQ' },
  { symbol: 'COST', name: 'Costco Wholesale Corporation', sector: 'צריכה', exchange: 'NASDAQ' },
  { symbol: 'NKE', name: 'NIKE Inc.', sector: 'צריכה', exchange: 'NYSE' },
  { symbol: 'MCD', name: 'McDonald\'s Corporation', sector: 'צריכה', exchange: 'NYSE' },
  { symbol: 'SBUX', name: 'Starbucks Corporation', sector: 'צריכה', exchange: 'NASDAQ' },
  { symbol: 'TGT', name: 'Target Corporation', sector: 'צריכה', exchange: 'NYSE' },
  
  // אנרגיה
  { symbol: 'XOM', name: 'Exxon Mobil Corporation', sector: 'אנרגיה', exchange: 'NYSE' },
  { symbol: 'CVX', name: 'Chevron Corporation', sector: 'אנרגיה', exchange: 'NYSE' },
  { symbol: 'COP', name: 'ConocoPhillips', sector: 'אנרגיה', exchange: 'NYSE' },
  { symbol: 'SLB', name: 'Schlumberger Limited', sector: 'אנרגיה', exchange: 'NYSE' },
  { symbol: 'EOG', name: 'EOG Resources Inc.', sector: 'אנרגיה', exchange: 'NYSE' },
  
  // תקשורת ומדיה
  { symbol: 'DIS', name: 'The Walt Disney Company', sector: 'בידור', exchange: 'NYSE' },
  { symbol: 'CMCSA', name: 'Comcast Corporation', sector: 'תקשורת', exchange: 'NASDAQ' },
  { symbol: 'VZ', name: 'Verizon Communications Inc.', sector: 'תקשורת', exchange: 'NYSE' },
  { symbol: 'T', name: 'AT&T Inc.', sector: 'תקשורת', exchange: 'NYSE' },
  { symbol: 'TMUS', name: 'T-Mobile US Inc.', sector: 'תקשורת', exchange: 'NASDAQ' },
  
  // תעופה ותחבורה
  { symbol: 'BA', name: 'The Boeing Company', sector: 'תעופה', exchange: 'NYSE' },
  { symbol: 'AAL', name: 'American Airlines Group Inc.', sector: 'תעופה', exchange: 'NASDAQ' },
  { symbol: 'DAL', name: 'Delta Air Lines Inc.', sector: 'תעופה', exchange: 'NYSE' },
  { symbol: 'UAL', name: 'United Airlines Holdings Inc.', sector: 'תעופה', exchange: 'NASDAQ' },
  { symbol: 'LUV', name: 'Southwest Airlines Co.', sector: 'תעופה', exchange: 'NYSE' },
  { symbol: 'UPS', name: 'United Parcel Service Inc.', sector: 'תחבורה', exchange: 'NYSE' },
  { symbol: 'FDX', name: 'FedEx Corporation', sector: 'תחבורה', exchange: 'NYSE' },
  
  // נדל"ן
  { symbol: 'AMT', name: 'American Tower Corporation', sector: 'נדל"ן', exchange: 'NYSE' },
  { symbol: 'PLD', name: 'Prologis Inc.', sector: 'נדל"ן', exchange: 'NYSE' },
  { symbol: 'CCI', name: 'Crown Castle Inc.', sector: 'נדל"ן', exchange: 'NYSE' },
  { symbol: 'EQIX', name: 'Equinix Inc.', sector: 'נדל"ן', exchange: 'NASDAQ' },
  
  // שירותים
  { symbol: 'NEE', name: 'NextEra Energy Inc.', sector: 'שירותים', exchange: 'NYSE' },
  { symbol: 'DUK', name: 'Duke Energy Corporation', sector: 'שירותים', exchange: 'NYSE' },
  { symbol: 'SO', name: 'The Southern Company', sector: 'שירותים', exchange: 'NYSE' },
  { symbol: 'D', name: 'Dominion Energy Inc.', sector: 'שירותים', exchange: 'NYSE' },
  
  // ETFs פופולריים
  { symbol: 'SPY', name: 'SPDR S&P 500 ETF Trust', sector: 'ETF', exchange: 'NYSE' },
  { symbol: 'QQQ', name: 'Invesco QQQ Trust', sector: 'ETF', exchange: 'NASDAQ' },
  { symbol: 'IWM', name: 'iShares Russell 2000 ETF', sector: 'ETF', exchange: 'NYSE' },
  { symbol: 'VTI', name: 'Vanguard Total Stock Market ETF', sector: 'ETF', exchange: 'NYSE' },
  { symbol: 'VOO', name: 'Vanguard S&P 500 ETF', sector: 'ETF', exchange: 'NYSE' },
  
  // קריפטו מניות
  { symbol: 'COIN', name: 'Coinbase Global Inc.', sector: 'פיננסים', exchange: 'NASDAQ' },
  { symbol: 'MSTR', name: 'MicroStrategy Incorporated', sector: 'טכנולוגיה', exchange: 'NASDAQ' },
  { symbol: 'SQ', name: 'Block Inc.', sector: 'פיננסים', exchange: 'NYSE' },
  
  // מניות מעניינות נוספות
  { symbol: 'SHOP', name: 'Shopify Inc.', sector: 'טכנולוגיה', exchange: 'NYSE' },
  { symbol: 'ROKU', name: 'Roku Inc.', sector: 'בידור', exchange: 'NASDAQ' },
  { symbol: 'ZOOM', name: 'Zoom Video Communications Inc.', sector: 'טכנולוגיה', exchange: 'NASDAQ' },
  { symbol: 'UBER', name: 'Uber Technologies Inc.', sector: 'תחבורה', exchange: 'NYSE' },
  { symbol: 'LYFT', name: 'Lyft Inc.', sector: 'תחבורה', exchange: 'NASDAQ' },
  { symbol: 'ABNB', name: 'Airbnb Inc.', sector: 'צריכה', exchange: 'NASDAQ' },
  { symbol: 'TWTR', name: 'Twitter Inc.', sector: 'טכנולוגיה', exchange: 'NYSE' },
  { symbol: 'SNAP', name: 'Snap Inc.', sector: 'טכנולוגיה', exchange: 'NYSE' },
  { symbol: 'PINS', name: 'Pinterest Inc.', sector: 'טכנולוגיה', exchange: 'NYSE' },
  { symbol: 'SPOT', name: 'Spotify Technology S.A.', sector: 'בידור', exchange: 'NYSE' },
];

// פונקציה לחיפוש מניות
export const searchStockDatabase = (query: string): StockInfo[] => {
  if (!query.trim()) return [];
  
  const lowercaseQuery = query.toLowerCase();
  
  return stockDatabase.filter(stock => 
    stock.symbol.toLowerCase().includes(lowercaseQuery) ||
    stock.name.toLowerCase().includes(lowercaseQuery) ||
    stock.sector.toLowerCase().includes(lowercaseQuery)
  ).slice(0, 20); // מגביל ל-20 תוצאות
};

// פונקציה לקבלת מידע על מניה לפי סמל
export const getStockInfo = (symbol: string): StockInfo | null => {
  return stockDatabase.find(stock => 
    stock.symbol.toLowerCase() === symbol.toLowerCase()
  ) || null;
};