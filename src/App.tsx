import React from 'react';
import { useState } from 'react';
import { Header } from './components/Header';
import { LiveStockCard } from './components/LiveStockCard';
import { StockDetails } from './components/StockDetails';
import { MarketStatusBar } from './components/MarketStatusBar';
import { MarketNews } from './components/MarketNews';
import { stockApiService } from './services/stockApiService';
import { Stock, StockData } from './types/stock';
import { hotStocks } from './data/mockStocks';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedStock, setSelectedStock] = useState<StockData | null>(null);

  // טעינת המניות החמות בהתחלה
  React.useEffect(() => {
    const loadHotStocks = async () => {
      setLoading(true);
      try {
        const hotStocksList = await stockApiService.getHotStocks();
        setStocks(hotStocksList);
      } catch (error) {
        console.error('Error loading hot stocks:', error);
      } finally {
        setLoading(false);
      }
    };

    loadHotStocks();

    // עדכון אוטומטי של המניות החמות כל דקה
    const interval = setInterval(() => {
      if (!searchQuery) {
        loadHotStocks();
      }
    }, 120000);

    return () => clearInterval(interval);
  }, []);

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    
    if (!query.trim()) {
      // אם אין חיפוש, חזור למניות החמות
      const hotStocksList = await stockApiService.getHotStocks();
      setStocks(hotStocksList);
      return;
    }

    setLoading(true);
    try {
      const results = await stockApiService.searchStocks(query);
      setStocks(results);
    } catch (error) {
      console.error('Error searching stocks:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStockClick = async (symbol: string) => {
    setLoading(true);
    try {
      const [quote, historicalData] = await Promise.all([
        stockApiService.getQuote(symbol),
        stockApiService.getHistoricalData(symbol)
      ]);

      if (quote) {
        const stockData: StockData = {
          ...quote,
          historicalData
        };
        setSelectedStock(stockData);
      }
    } catch (error) {
      console.error('Error loading stock details:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBackToList = () => {
    setSelectedStock(null);
  };

  if (selectedStock) {
    return (
      <div className="min-h-screen bg-gray-50">
        <MarketStatusBar />
        <Header onSearch={handleSearch} searchQuery={searchQuery} />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <StockDetails stock={selectedStock} onBack={handleBackToList} />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <MarketStatusBar />
      <Header onSearch={handleSearch} searchQuery={searchQuery} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* כותרת ראשית */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            מרכז הנתונים הישראלי למניות
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            עקוב אחר המניות החמות ביותר בבורסה האמריקאית עם נתונים בזמן אמת, 
            גרפים מתקדמים וניתוחים מעמיקים
          </p>
        </div>

        {/* המניות החמות */}
        {!searchQuery && !loading && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-900">🔥 10 המניות החמות</h3>
              <div className="flex items-center space-x-reverse space-x-2 text-sm text-gray-500">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <span>עדכון בזמן אמת</span>
              </div>
            </div>
            <p className="text-gray-600 mb-6">
              המניות הפופולריות והנסחרות ביותר ברגע זה
            </p>
          </div>
        )}

        {/* תוצאות חיפוש */}
        {searchQuery && (
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              תוצאות חיפוש עבור "{searchQuery}"
            </h3>
            <p className="text-gray-600 mb-6">
              נמצאו {stocks.length} תוצאות
            </p>
          </div>
        )}

        {/* אינדיקטור טעינה */}
        {loading && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <span className="mr-3 text-gray-600">טוען נתונים...</span>
          </div>
        )}

        {/* רשת המניות */}
        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {stocks.map((stock) => (
              <LiveStockCard 
                key={stock.symbol} 
                initialStock={stock} 
                onClick={handleStockClick}
              />
            ))}
          </div>
        )}

        {stocks.length === 0 && searchQuery && !loading && (
          <div className="text-center py-12">
            <p className="text-xl text-gray-500 mb-4">
              לא נמצאו תוצאות עבור "{searchQuery}"
            </p>
            <p className="text-gray-400">
              נסה לחפש עם מילות מפתח אחרות או סמלי מניות כמו AAPL, TSLA, MSFT
            </p>
          </div>
        )}

        {/* חדשות השוק */}
        {!searchQuery && (
          <div className="mt-12">
            <MarketNews />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;