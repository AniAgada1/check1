import React, { useEffect, useRef } from 'react';

interface TradingViewChartProps {
  symbol: string;
}

declare global {
  interface Window {
    TradingView: any;
  }
}

export const TradingViewChart: React.FC<TradingViewChartProps> = ({ symbol }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetRef = useRef<any>(null);

  useEffect(() => {
    // טעינת סקריפט TradingView
    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js';
    script.type = 'text/javascript';
    script.async = true;
    
    script.innerHTML = JSON.stringify({
      autosize: true,
      symbol: `NASDAQ:${symbol}`,
      interval: "D",
      timezone: "Etc/UTC",
      theme: "light",
      style: "1",
      locale: "en",
      enable_publishing: false,
      allow_symbol_change: true,
      calendar: false,
      support_host: "https://www.tradingview.com",
      container_id: "tradingview_chart",
      studies: [
        "Volume@tv-basicstudies",
        "MACD@tv-basicstudies",
        "RSI@tv-basicstudies"
      ],
      show_popup_button: true,
      popup_width: "1000",
      popup_height: "650",
      hide_top_toolbar: false,
      hide_legend: false,
      save_image: false,
      backgroundColor: "rgba(255, 255, 255, 1)",
      gridColor: "rgba(240, 243, 250, 1)",
      hide_volume: false,
      studies_overrides: {},
      overrides: {
        "paneProperties.background": "#ffffff",
        "paneProperties.vertGridProperties.color": "#f0f3fa",
        "paneProperties.horzGridProperties.color": "#f0f3fa",
        "symbolWatermarkProperties.transparency": 90,
        "scalesProperties.textColor": "#666666",
        "mainSeriesProperties.candleStyle.upColor": "#10b981",
        "mainSeriesProperties.candleStyle.downColor": "#ef4444",
        "mainSeriesProperties.candleStyle.drawWick": true,
        "mainSeriesProperties.candleStyle.drawBorder": true,
        "mainSeriesProperties.candleStyle.borderColor": "#378658",
        "mainSeriesProperties.candleStyle.borderUpColor": "#10b981",
        "mainSeriesProperties.candleStyle.borderDownColor": "#ef4444",
        "mainSeriesProperties.candleStyle.wickUpColor": "#10b981",
        "mainSeriesProperties.candleStyle.wickDownColor": "#ef4444"
      }
    });

    if (containerRef.current) {
      containerRef.current.appendChild(script);
    }

    return () => {
      // ניקוי הווידג'ט
      if (widgetRef.current) {
        widgetRef.current = null;
      }
    };
  }, [symbol]);

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="mb-4">
        <h3 className="text-xl font-bold text-gray-900 mb-2">TradingView Chart - {symbol}</h3>
        <p className="text-gray-600">גרף מתקדם עם אינדיקטורים טכניים</p>
      </div>
      
      <div className="h-96 relative">
        <div 
          ref={containerRef}
          id="tradingview_chart"
          className="w-full h-full rounded-lg overflow-hidden"
        >
          <div className="flex items-center justify-center h-full bg-gray-50">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">טוען TradingView Chart...</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-4 text-center">
        <p className="text-xs text-gray-500">
          מופעל על ידי{' '}
          <a 
            href="https://www.tradingview.com/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800"
          >
            TradingView
          </a>
        </p>
      </div>
    </div>
  );
};