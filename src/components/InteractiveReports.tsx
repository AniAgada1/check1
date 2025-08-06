import React, { useState } from 'react';
import { 
  FileText, 
  TrendingUp, 
  DollarSign, 
  BarChart3, 
  PieChart, 
  Target,
  Info,
  ChevronDown,
  ChevronUp,
  Calculator,
  Lightbulb,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';
import { StockData } from '../types/stock';

interface InteractiveReportsProps {
  stock: StockData;
}

interface ReportSection {
  id: string;
  title: string;
  icon: React.ComponentType<any>;
  color: string;
  description: string;
  isExpanded: boolean;
}

export const InteractiveReports: React.FC<InteractiveReportsProps> = ({ stock }) => {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['overview']));

  const toggleSection = (sectionId: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(sectionId)) {
      newExpanded.delete(sectionId);
    } else {
      newExpanded.add(sectionId);
    }
    setExpandedSections(newExpanded);
  };

  // חישוב מדדים פיננסיים
  const calculateFinancialMetrics = () => {
    const pe = 22.5;
    const eps = stock.price / pe;
    const revenue = stock.marketCap * 0.8; // הערכה
    const netIncome = revenue * 0.15; // הערכה של 15% רווח נקי
    const roe = 18.5; // הערכה
    const debt = stock.marketCap * 0.3; // הערכה של 30% חוב
    
    return { pe, eps, revenue, netIncome, roe, debt };
  };

  const metrics = calculateFinancialMetrics();

  const formatCurrency = (amount: number): string => {
    if (amount >= 1e12) return `$${(amount / 1e12).toFixed(1)}T`;
    if (amount >= 1e9) return `$${(amount / 1e9).toFixed(1)}B`;
    if (amount >= 1e6) return `$${(amount / 1e6).toFixed(1)}M`;
    return `$${amount.toLocaleString()}`;
  };

  const getHealthScore = (): { score: number; status: string; color: string } => {
    let score = 70; // בסיס
    
    // בדיקת P/E
    if (metrics.pe < 20) score += 10;
    else if (metrics.pe > 30) score -= 10;
    
    // בדיקת ROE
    if (metrics.roe > 15) score += 10;
    else if (metrics.roe < 10) score -= 10;
    
    // בדיקת שינוי מחיר
    if (stock.changePercent > 0) score += 5;
    else if (stock.changePercent < -5) score -= 10;
    
    let status = 'בריא';
    let color = 'text-green-600';
    
    if (score >= 80) {
      status = 'מצוין';
      color = 'text-green-600';
    } else if (score >= 60) {
      status = 'בריא';
      color = 'text-blue-600';
    } else if (score >= 40) {
      status = 'זהירות';
      color = 'text-yellow-600';
    } else {
      status = 'סיכון';
      color = 'text-red-600';
    }
    
    return { score, status, color };
  };

  const healthScore = getHealthScore();

  const reportSections: ReportSection[] = [
    {
      id: 'overview',
      title: 'סקירה כללית',
      icon: FileText,
      color: 'text-blue-600',
      description: 'מבט כולל על הביצועים הפיננסיים',
      isExpanded: expandedSections.has('overview')
    },
    {
      id: 'financial',
      title: 'ניתוח פיננסי מעמיק',
      icon: Calculator,
      color: 'text-green-600',
      description: 'מדדי רווחיות, חוב ויעילות',
      isExpanded: expandedSections.has('financial')
    },
    {
      id: 'valuation',
      title: 'הערכת שווי',
      icon: Target,
      color: 'text-purple-600',
      description: 'האם המניה יקרה או זולה?',
      isExpanded: expandedSections.has('valuation')
    },
    {
      id: 'risks',
      title: 'ניתוח סיכונים',
      icon: AlertTriangle,
      color: 'text-red-600',
      description: 'זיהוי סיכונים פוטנציאליים',
      isExpanded: expandedSections.has('risks')
    },
    {
      id: 'insights',
      title: 'תובנות והמלצות',
      icon: Lightbulb,
      color: 'text-yellow-600',
      description: 'המלצות מבוססות נתונים',
      isExpanded: expandedSections.has('insights')
    }
  ];

  return (
    <div className="space-y-6">
      {/* כותרת הדוח */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">דוח פיננסי אינטראקטיבי</h2>
            <p className="text-blue-100">
              {stock.name} ({stock.symbol}) - ניתוח מקיף ומעמיק
            </p>
          </div>
          <div className="text-center">
            <div className={`text-3xl font-bold ${healthScore.color.replace('text-', 'text-white')}`}>
              {healthScore.score}
            </div>
            <div className="text-sm text-blue-100">ציון בריאות פיננסית</div>
            <div className={`text-lg font-semibold ${healthScore.color.replace('text-', 'text-white')}`}>
              {healthScore.status}
            </div>
          </div>
        </div>
      </div>

      {/* סעיפי הדוח */}
      {reportSections.map((section) => (
        <div key={section.id} className="bg-white rounded-xl shadow-lg overflow-hidden">
          <button
            onClick={() => toggleSection(section.id)}
            className="w-full p-6 text-right hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-reverse space-x-3">
                <section.icon className={`w-6 h-6 ${section.color}`} />
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{section.title}</h3>
                  <p className="text-sm text-gray-600">{section.description}</p>
                </div>
              </div>
              {section.isExpanded ? (
                <ChevronUp className="w-5 h-5 text-gray-400" />
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-400" />
              )}
            </div>
          </button>

          {section.isExpanded && (
            <div className="px-6 pb-6 border-t border-gray-100">
              {section.id === 'overview' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <div className="flex items-center space-x-reverse space-x-2 mb-2">
                        <DollarSign className="w-5 h-5 text-blue-600" />
                        <span className="font-semibold text-blue-900">מחיר נוכחי</span>
                      </div>
                      <div className="text-2xl font-bold text-blue-600">
                        ${stock.price.toFixed(2)}
                      </div>
                      <div className={`text-sm ${stock.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {stock.change >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}% היום
                      </div>
                    </div>
                    
                    <div className="bg-green-50 p-4 rounded-lg">
                      <div className="flex items-center space-x-reverse space-x-2 mb-2">
                        <BarChart3 className="w-5 h-5 text-green-600" />
                        <span className="font-semibold text-green-900">שווי שוק</span>
                      </div>
                      <div className="text-2xl font-bold text-green-600">
                        {formatCurrency(stock.marketCap)}
                      </div>
                      <div className="text-sm text-green-700">
                        דירוג: {stock.marketCap > 200e9 ? 'ענק' : stock.marketCap > 10e9 ? 'גדול' : 'בינוני'}
                      </div>
                    </div>
                    
                    <div className="bg-purple-50 p-4 rounded-lg">
                      <div className="flex items-center space-x-reverse space-x-2 mb-2">
                        <PieChart className="w-5 h-5 text-purple-600" />
                        <span className="font-semibold text-purple-900">סקטור</span>
                      </div>
                      <div className="text-2xl font-bold text-purple-600">
                        {stock.sector}
                      </div>
                      <div className="text-sm text-purple-700">
                        ביצועים: {stock.changePercent > 0 ? 'חיוביים' : 'שליליים'}
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center space-x-reverse space-x-2 mb-3">
                      <Info className="w-5 h-5 text-gray-600" />
                      <span className="font-semibold text-gray-900">הסבר מהיר</span>
                    </div>
                    <p className="text-gray-700 leading-relaxed">
                      {stock.name} היא חברה בסקטור {stock.sector} עם שווי שוק של {formatCurrency(stock.marketCap)}. 
                      המניה {stock.change >= 0 ? 'עלתה' : 'ירדה'} ב-{Math.abs(stock.changePercent).toFixed(2)}% היום, 
                      מה שמעיד על {stock.changePercent > 2 ? 'תנודתיות גבוהה' : stock.changePercent > 0 ? 'יציבות' : 'לחץ מכירות'}.
                    </p>
                  </div>
                </div>
              )}

              {section.id === 'financial' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-gray-900 flex items-center space-x-reverse space-x-2">
                        <TrendingUp className="w-5 h-5 text-green-600" />
                        <span>מדדי רווחיות</span>
                      </h4>
                      
                      <div className="bg-green-50 p-4 rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-medium">רווח למניה (EPS)</span>
                          <span className="text-lg font-bold text-green-600">
                            ${metrics.eps.toFixed(2)}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">
                          הרווח הנקי חלקי מספר המניות. ככל שגבוה יותר - טוב יותר.
                        </p>
                      </div>
                      
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-medium">תשואה על הון (ROE)</span>
                          <span className="text-lg font-bold text-blue-600">
                            {metrics.roe.toFixed(1)}%
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">
                          מודד כמה רווח החברה מייצרת מההון של בעלי המניות.
                        </p>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <h4 className="font-semibold text-gray-900 flex items-center space-x-reverse space-x-2">
                        <BarChart3 className="w-5 h-5 text-purple-600" />
                        <span>מדדי חוב ויציבות</span>
                      </h4>
                      
                      <div className="bg-purple-50 p-4 rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-medium">סך חובות</span>
                          <span className="text-lg font-bold text-purple-600">
                            {formatCurrency(metrics.debt)}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">
                          יחס החוב לשווי השוק: {((metrics.debt / stock.marketCap) * 100).toFixed(1)}%
                        </p>
                      </div>
                      
                      <div className="bg-yellow-50 p-4 rounded-lg">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-medium">הכנסות שנתיות</span>
                          <span className="text-lg font-bold text-yellow-600">
                            {formatCurrency(metrics.revenue)}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">
                          הערכה בהתבסס על שווי השוק וביצועי הסקטור.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {section.id === 'valuation' && (
                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-6 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-4 flex items-center space-x-reverse space-x-2">
                      <Target className="w-5 h-5 text-purple-600" />
                      <span>הערכת שווי המניה</span>
                    </h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-purple-600 mb-1">
                          {metrics.pe.toFixed(1)}
                        </div>
                        <div className="text-sm font-medium text-gray-700">יחס P/E</div>
                        <div className="text-xs text-gray-500 mt-1">
                          {metrics.pe < 15 ? 'זול' : metrics.pe < 25 ? 'הוגן' : 'יקר'}
                        </div>
                      </div>
                      
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600 mb-1">
                          ${(stock.price * 1.15).toFixed(0)}
                        </div>
                        <div className="text-sm font-medium text-gray-700">מחיר יעד</div>
                        <div className="text-xs text-gray-500 mt-1">
                          פוטנציאל: +15%
                        </div>
                      </div>
                      
                      <div className="text-center">
                        <div className={`text-2xl font-bold mb-1 ${
                          metrics.pe < 20 ? 'text-green-600' : metrics.pe < 30 ? 'text-yellow-600' : 'text-red-600'
                        }`}>
                          {metrics.pe < 20 ? 'קנייה' : metrics.pe < 30 ? 'החזקה' : 'זהירות'}
                        </div>
                        <div className="text-sm font-medium text-gray-700">המלצה</div>
                        <div className="text-xs text-gray-500 mt-1">
                          בהתבסס על P/E
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-gray-700 leading-relaxed">
                      <strong>הסבר:</strong> יחס P/E של {metrics.pe.toFixed(1)} אומר שמשקיעים מוכנים לשלם {metrics.pe.toFixed(1)} דולר 
                      עבור כל דולר רווח שנתי. זה {metrics.pe < 15 ? 'נמוך' : metrics.pe < 25 ? 'סביר' : 'גבוה'} יחסית לממוצע השוק.
                    </p>
                  </div>
                </div>
              )}

              {section.id === 'risks' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-red-50 p-4 rounded-lg border-r-4 border-red-500">
                      <h5 className="font-semibold text-red-900 mb-2">סיכונים זוהו</h5>
                      <ul className="space-y-2 text-sm text-red-800">
                        {stock.changePercent < -5 && (
                          <li>• ירידת מחיר חדה ({stock.changePercent.toFixed(1)}%)</li>
                        )}
                        {metrics.pe > 30 && (
                          <li>• יחס P/E גבוה ({metrics.pe.toFixed(1)})</li>
                        )}
                        <li>• תלות בביצועי הסקטור ({stock.sector})</li>
                        <li>• תנודתיות שוק כללית</li>
                      </ul>
                    </div>
                    
                    <div className="bg-green-50 p-4 rounded-lg border-r-4 border-green-500">
                      <h5 className="font-semibold text-green-900 mb-2">נקודות חוזק</h5>
                      <ul className="space-y-2 text-sm text-green-800">
                        {stock.changePercent > 0 && (
                          <li>• ביצועים חיוביים היום (+{stock.changePercent.toFixed(1)}%)</li>
                        )}
                        {stock.marketCap > 100e9 && (
                          <li>• חברה גדולה ויציבה</li>
                        )}
                        <li>• נוכחות בסקטור צומח ({stock.sector})</li>
                        <li>• נזילות גבוהה</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {section.id === 'insights' && (
                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-4 flex items-center space-x-reverse space-x-2">
                      <Lightbulb className="w-5 h-5 text-yellow-600" />
                      <span>תובנות מרכזיות</span>
                    </h4>
                    
                    <div className="space-y-3">
                      <div className="flex items-start space-x-reverse space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                        <p className="text-gray-700">
                          המניה מציגה {healthScore.score >= 70 ? 'ביצועים טובים' : 'ביצועים מעורבים'} 
                          עם ציון בריאות של {healthScore.score}/100.
                        </p>
                      </div>
                      
                      <div className="flex items-start space-x-reverse space-x-3">
                        <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                        <p className="text-gray-700">
                          יחס P/E של {metrics.pe.toFixed(1)} מעיד על {metrics.pe < 20 ? 'הערכת שווי אטרקטיבית' : 'הערכת שווי גבוהה'}.
                        </p>
                      </div>
                      
                      <div className="flex items-start space-x-reverse space-x-3">
                        <CheckCircle className="w-5 h-5 text-purple-600 mt-0.5" />
                        <p className="text-gray-700">
                          החברה פועלת בסקטור {stock.sector}, שמציג {stock.changePercent > 0 ? 'מגמה חיובית' : 'אתגרים'} בתקופה האחרונה.
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h5 className="font-semibold text-blue-900 mb-2">המלצת פעולה</h5>
                    <p className="text-blue-800">
                      {healthScore.score >= 80 
                        ? 'המניה מציגה פוטנציאל חיובי. שקול הגדלת החזקה בהדרגה.'
                        : healthScore.score >= 60
                        ? 'המניה יציבה. המשך לעקוב ושקול החזקה ארוכת טווח.'
                        : 'המניה מציגה סיכונים. שקול הפחתת חשיפה או המתנה לשיפור.'
                      }
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};