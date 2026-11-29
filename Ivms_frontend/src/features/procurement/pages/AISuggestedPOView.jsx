import React, { useState, useEffect } from 'react';
import { 
  Lightbulb, 
  Search, 
  BrainCircuit, 
  CheckCircle2, 
  Info, 
  Sparkles,
  ArrowLeft,
  Users
} from 'lucide-react';

const AISuggestedPOView = ({ setViewMode, hideHeader = false }) => {
  const [sku, setSku] = useState('SKU-00899');
  const [loading, setLoading] = useState(false);
  const [aiData, setAiData] = useState(null);
  const [insights, setInsights] = useState([]);
  const [orderQty, setOrderQty] = useState(0);
  const [confidence, setConfidence] = useState(0);
  const [forecast, setForecast] = useState(0);
  const [explanation, setExplanation] = useState('');
  const [bestVendor, setBestVendor] = useState('');
  const [vendorScore, setVendorScore] = useState(0);

  const analyzeSKU = async () => {
    if (!sku.trim()) return;
    setLoading(true);
    // data is NOT cleared to keep UI stable during refresh

    try {
      const response = await fetch('http://localhost:8080/api/ai/suggest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sku: sku })
      });

      const data = await response.json();

      if (!response.ok || data.error) {
        alert( 'Item not found.Please ensure item is existing in inventory');
        setLoading(false);
        return;
      }

      setAiData(data);
      setInsights(data.insights || []);
      setOrderQty(data.order_qty || 0);
      setConfidence(data.confidence || 0);
      setForecast(data.forecast || 0);
      setExplanation(data.explanation || '');
      setBestVendor(data.best_vendor || 'N/A');
      setVendorScore(data.vendor_score || 0);
      setLoading(false);
    } catch (error) {
      console.error(error);
      alert('API Server not reachable. Please ensure the Java backend is running at http://localhost:8080');
      setLoading(false);
    }
  };

  useEffect(() => {
    analyzeSKU();
  }, []);

  const getStatusClasses = (status) => {
    switch (status) {
      case 'success': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      case 'warning': return 'bg-amber-50 text-amber-600 border-amber-100';
      case 'positive': return 'bg-blue-50 text-blue-600 border-blue-100';
      case 'danger': return 'bg-red-50 text-red-600 border-red-100';
      default: return 'bg-slate-50 text-slate-600 border-slate-100';
    }
  };

  return (
    <div className="app-ai-suggested-po min-h-screen bg-[#f8fafc] p-8 font-sans text-slate-900">
      <main className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <div className="flex items-center gap-4 mb-2">
               {!hideHeader && (
                <button 
                  onClick={() => setViewMode && setViewMode("manual")}
                  className="flex items-center gap-2 px-3 py-1.5 text-xs font-bold text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-all shadow-sm"
                >
                  <ArrowLeft size={14} /> Back to Manual
                </button>
              )}
              <div className="flex items-center gap-2">
                <div className="p-2 bg-purple-600 rounded-lg">
                    <Sparkles size={20} className="text-white" />
                </div>
                <h1 className="text-2xl font-bold tracking-tight text-slate-900">AI Command Center</h1>
              </div>
            </div>
            <p className="text-slate-500 text-sm ml-0 md:ml-32">Enterprise Supply Chain Intelligence & Predictive Analytics</p>
          </div>
          
          <div className="flex items-center gap-2 bg-white border border-slate-200 p-1.5 rounded-xl shadow-sm w-full md:w-96">
            <div className="pl-3 text-slate-400">
                <Search size={18} />
            </div>
            <input 
              type="text" 
              className="flex-1 bg-transparent border-none outline-none text-sm font-medium py-1.5 placeholder:text-slate-300"
              placeholder="Enter SKU Code (e.g. SKU-00899)" 
              value={sku}
              onChange={(e) => setSku(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && analyzeSKU()}
            />
            <button 
                onClick={analyzeSKU} 
                disabled={loading}
                className="bg-slate-900 text-white px-4 py-1.5 rounded-lg text-xs font-bold hover:bg-slate-800 disabled:opacity-50 transition-all"
            >
              {loading ? 'Analyzing...' : 'Analyze'}
            </button>
          </div>
        </div>

        {aiData ? (
          <div className="grid grid-cols-12 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Left Column: Core Recommendation */}
            <div className="col-span-12 lg:col-span-8 space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden relative">
                {loading && (
                  <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] z-10 flex items-center justify-center">
                    <div className="flex flex-col items-center gap-3">
                        <div className="w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
                        <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">Updating Insights...</span>
                    </div>
                  </div>
                )}
                
                <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-blue-900 rounded-md">
                        <Lightbulb size={16} className="text-white" />
                    </div>
                    <h3 className="text-sm font-bold text-slate-700">Recommendation Analysis</h3>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Confidence Level</span>
                        <span className="text-xs font-black text-blue-600">{confidence}%</span>
                    </div>
                    <div className="w-32 bg-slate-200 h-1.5 rounded-full overflow-hidden">
                        <div 
                            className="bg-blue-600 h-full transition-all duration-1000" 
                            style={{ width: `${confidence}%` }}
                        />
                    </div>
                  </div>
                </div>
                
                <div className="p-8">
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Suggested Purchase Quantity</p>
                      <h2 className="text-6xl font-black text-slate-900 leading-none">{orderQty}</h2>
                    </div>
                    <div className="bg-purple-50 border border-purple-100 rounded-xl p-4 max-w-md">
                        <p className="text-xs leading-relaxed text-purple-900 font-medium">
                            <span className="font-bold">AI Insight:</span> {explanation}
                        </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-slate-100 pt-8">
                    {insights.map((insight, index) => (
                      <div key={index} className="p-4 rounded-xl border border-slate-100 bg-slate-50/30 hover:shadow-md transition-all group">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] font-bold text-slate-400 uppercase">{insight.label}</span>
                          <Info size={14} className="text-slate-300 group-hover:text-slate-400 transition-colors" />
                        </div>
                        <div className={`text-xl font-bold mb-1 px-2 py-0.5 rounded-lg inline-block border ${getStatusClasses(insight.status)}`}>
                          {insight.value}
                        </div>
                        <p className="text-[10px] font-medium text-slate-500 mt-2 line-clamp-2">{insight.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Inventory Forecast Table Style */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                 <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 bg-emerald-600 rounded-md text-white">
                          <BrainCircuit size={16} />
                      </div>
                      <h3 className="text-sm font-bold text-slate-700">Predictive Modeling Logistics</h3>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${aiData?.details?.system_status === 'API Connected' ? 'bg-emerald-500 animate-pulse' : 'bg-amber-400'}`} />
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{aiData?.details?.system_status || 'System Offline'}</span>
                    </div>
                 </div>
                 <div className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-4">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Inventory Forecast (Next 7 Days)</p>
                            <div className="flex items-baseline gap-2">
                                <span className="text-4xl font-black text-slate-900">{forecast}</span>
                                <span className="text-sm font-bold text-slate-500 uppercase">Units</span>
                            </div>
                            {aiData?.details?.estimated_range && (
                                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-tight flex items-center gap-2">
                                    Range: <span className="text-slate-900">{aiData.details.estimated_range.lower} - {aiData.details.estimated_range.upper}</span>
                                    <span className="text-blue-600/60 font-black">|</span>
                                    Demand: <span className="text-emerald-600">{aiData.details.forecast_interpretation}</span>
                                </div>
                            )}
                            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                                <div className="bg-emerald-500 h-full w-[65%]" />
                            </div>
                            <p className="text-[10px] text-slate-400 italic font-medium">Projected demand based on historical seasonality (95% CI)</p>
                        </div>
                        <div className="bg-slate-50 rounded-xl p-5 border border-slate-100">
                            <p className="text-xs font-bold text-slate-700 mb-4">Reasoning Engine Modules</p>
                            <ul className="space-y-3">
                                {[
                                    "Multi-variate Linear Regression",
                                    "Historical Seasonality Adjusted",
                                    "Vendor Reliability Integration"
                                ].map((item, id) => (
                                    <li key={id} className="flex items-center gap-2 text-xs font-medium text-slate-600">
                                        <CheckCircle2 size={14} className="text-emerald-500" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                 </div>
              </div>
            </div>

            {/* Right Column: Summaries & Actions */}
            <div className="col-span-12 lg:col-span-4 space-y-6">
                {/* Vendor Analysis Card */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 overflow-hidden relative group">
                    <div className="flex items-center gap-2 mb-6">
                        <div className="p-1.5 bg-blue-100 rounded-md text-blue-600">
                            <Users size={16} />
                        </div>
                        <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Optimized Vendor selection</h4>
                    </div>

                    <div className="mb-6">
                        <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Recommended Partner</p>
                        <h3 className="text-xl font-black text-slate-900">{bestVendor}</h3>
                    </div>

                    <div className="space-y-3">
                        <div className="flex justify-between items-center">
                            <span className="text-xs font-bold text-slate-600">Reliability Score</span>
                            <span className="text-xs font-black text-emerald-600">{vendorScore}%</span>
                        </div>
                        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                            <div 
                                className="bg-emerald-500 h-full transition-all duration-1000" 
                                style={{ width: `${vendorScore}%` }}
                            />
                        </div>
                        <p className="text-[10px] text-slate-400 font-medium">Derived from historical lead time & fulfillment accuracy.</p>
                    </div>
                </div>

                <div className="bg-slate-900 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-purple-600/10 blur-3xl group-hover:bg-purple-600/20 transition-all duration-700" />
                    
                    <h3 className="text-xl font-bold mb-2">Generate Smart PO</h3>
                    <p className="text-slate-400 text-sm mb-8 leading-relaxed">Instantly convert this AI recommendation into a procurement order with current vendor terms.</p>
                    
                    <div className="space-y-4 mb-8">
                        <div className="flex justify-between items-center py-2 border-b border-white/10">
                            <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">Selected SKU</span>
                            <span className="text-sm font-bold">{sku}</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b border-white/10">
                            <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">AI Quantity</span>
                            <span className="text-sm font-bold text-purple-400">{orderQty} Units</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b border-white/10">
                            <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">Estimated Total</span>
                            <span className="text-sm font-bold text-emerald-400">$ {(orderQty * 12).toLocaleString()}</span>
                        </div>
                    </div>

                    <button 
                        onClick={() => alert(`PO Created for ${orderQty} units of ${sku}`)}
                        className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-4 rounded-xl font-black text-sm uppercase tracking-widest shadow-lg shadow-emerald-900/40 transition-all active:scale-95"
                    >
                        Accept & Deploy PO
                    </button>
                    
                    <p className="text-[10px] text-slate-500 text-center mt-4 italic">PO will be created with default vendor for {sku}</p>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                    <div className="flex items-center gap-2 mb-4">
                        <Info size={16} className="text-slate-400" />
                        <h4 className="text-xs font-bold text-slate-700 uppercase tracking-widest">About this analysis</h4>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">
                        Predictions are updated every 30 minutes based on real-time inventory levels, carrier tracking, and terminal throughput data.
                    </p>
                </div>
            </div>
          </div>
        ) : !loading && (
          <div className="flex flex-col items-center justify-center p-20 bg-white border border-slate-200 border-dashed rounded-3xl mt-12 shadow-sm">
            <div className="w-20 h-20 bg-slate-50 flex items-center justify-center rounded-2xl mb-6">
                <BrainCircuit size={40} className="text-slate-200" />
            </div>
            <h2 className="text-xl font-bold text-slate-700 mb-2">Initialize AI Analysis</h2>
            <p className="text-slate-400 text-sm max-w-xs text-center">Enter an SKU code above to generate predictive supply chain insights and purchase quantity recommendations.</p>
          </div>
        )}

        {loading && !aiData && (
           <div className="flex flex-col items-center justify-center p-32">
                <div className="relative w-20 h-20 mb-6">
                    <div className="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
                    <div className="absolute inset-0 flex items-center justify-center text-purple-600">
                        <Sparkles size={24} />
                    </div>
                </div>
                <div className="text-sm font-black text-slate-700 uppercase tracking-[0.2em] animate-pulse">Analyzing Supply Chain Data...</div>
                <p className="text-[10px] text-slate-400 mt-2 font-bold uppercase">Cross-referencing 24 months of historical logs</p>
           </div>
        )}
      </main>
    </div>
  );
};

export default AISuggestedPOView;
