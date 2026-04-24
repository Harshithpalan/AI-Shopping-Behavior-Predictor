import React, { useState } from 'react';
import { predictPurchase } from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell 
} from 'recharts';
import { Brain, ShieldAlert, ShieldCheck, Shield, Zap, Search, Activity, Cpu, Sparkles } from 'lucide-react';

const RiskBadge = ({ level }) => {
  const configs = {
    High: { color: 'bg-emerald-50 text-emerald-700 border-emerald-100', icon: ShieldCheck, text: 'HIGH CONVERSION PROBABILITY' },
    Medium: { color: 'bg-amber-50 text-amber-700 border-amber-100', icon: Shield, text: 'MODERATE PURCHASE RISK' },
    Low: { color: 'bg-rose-50 text-rose-700 border-rose-100', icon: ShieldAlert, text: 'LOW LIKELIHOOD OF SALE' }
  };
  const { color, icon: Icon, text } = configs[level] || configs.Medium;
  return (
    <motion.div 
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`${color} px-6 py-3 rounded-2xl flex items-center gap-3 font-black text-[10px] tracking-widest border shadow-sm`}
    >
      <Icon size={18} />
      {text}
    </motion.div>
  );
};

const Predictor = () => {
  const [userId, setUserId] = useState('');
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchPrediction = () => {
    if (!userId) return;
    setLoading(true);
    predictPurchase(userId)
      .then(res => {
        setPrediction(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  };

  return (
    <div className="space-y-12 max-w-[1200px] mx-auto pb-20">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row justify-between items-center bg-[#0f172a] p-10 rounded-[3rem] border border-slate-800 shadow-2xl relative overflow-hidden group"
      >
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full -mr-[250px] -mt-[250px] blur-[120px] group-hover:bg-blue-600/10 transition-all duration-1000"></div>
        <div className="relative z-10 space-y-3 text-center md:text-left mb-8 md:mb-0">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 text-blue-400 px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-blue-500/20">
            <Cpu size={14} className="animate-pulse" /> Neural Engine Active
          </div>
          <h1 className="text-4xl font-black text-white tracking-tight flex items-center justify-center md:justify-start gap-4">
            Predictive <span className="text-blue-500 decoration-blue-500/30 underline underline-offset-8">Analysis</span>
          </h1>
          <p className="text-slate-400 font-medium">Quantifying future purchase intent via Gradient Boosting.</p>
        </div>
        
        <div className="flex gap-4 bg-slate-800/30 p-3 rounded-[2rem] border border-slate-700/50 min-w-[380px] shadow-inner backdrop-blur-sm relative z-10 focus-within:border-blue-500 transition-all">
          <div className="flex-1 flex items-center px-4 bg-slate-900/50 rounded-2xl">
            <Search size={22} className="text-slate-500" />
            <input 
              type="number" 
              placeholder="System UID (1-500)..." 
              className="bg-transparent border-none outline-none p-4 w-full text-white font-black text-xl"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && fetchPrediction()}
            />
          </div>
          <button 
            onClick={fetchPrediction}
            className="bg-blue-600 text-white w-16 h-16 rounded-2xl flex items-center justify-center hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/40 transition-all active:scale-95 disabled:opacity-50"
            disabled={loading}
          >
            {loading ? <Activity size={24} className="animate-spin" /> : <Search size={28} />}
          </button>
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        {prediction && (
          <motion.div 
            key="prediction-grid"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-10"
          >
            {/* Probability Gauge */}
            <div className="bg-white p-12 rounded-[3rem] shadow-premium border border-slate-100 flex flex-col items-center justify-center text-center space-y-10 group relative overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-b from-blue-50/50 to-white opacity-0 group-hover:opacity-100 transition-opacity"></div>
               <div className="relative z-10 space-y-2">
                 <h2 className="text-2xl font-black text-slate-900">Conversion Velocity</h2>
                 <p className="text-sm font-medium text-slate-400 italic">User behavior correlation score</p>
               </div>
               
               <div className="relative w-72 h-72 flex items-center justify-center group/gauge">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="50%" cy="50%" r="42%"
                    className="stroke-slate-100 fill-none"
                    strokeWidth="28"
                  />
                  <motion.circle
                    initial={{ strokeDasharray: "0, 283" }}
                    animate={{ strokeDasharray: `${prediction.probability * 100 * 2.64}, 283` }}
                    transition={{ duration: 2, ease: "easeOut" }}
                    cx="50%" cy="50%" r="42%"
                    className="stroke-blue-600 fill-none"
                    strokeWidth="28"
                    strokeLinecap="round"
                    style={{ filter: "drop-shadow(0 4px 10px rgba(37, 99, 235, 0.4))" }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <motion.span 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-7xl font-black text-slate-900 tabular-nums"
                  >
                    {Math.round(prediction.probability * 100)}<span className="text-3xl text-slate-400">%</span>
                  </motion.span>
                </div>
              </div>
              <RiskBadge level={prediction.risk_level} />
            </div>

            {/* SHAP Chart */}
            <div className="bg-white p-12 rounded-[3rem] shadow-premium border border-slate-100 flex flex-col group relative overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-tr from-slate-50 to-white opacity-0 group-hover:opacity-100 transition-opacity"></div>
               <div className="relative z-10 flex justify-between items-start mb-12">
                <div>
                  <h2 className="text-2xl font-black text-slate-900">Feature Explainability</h2>
                  <p className="text-sm font-medium text-slate-400 mt-1 italic tracking-tight underline decoration-slate-200 underline-offset-4">XAI Attribution (SHAP values)</p>
                </div>
                <div className="w-14 h-14 bg-amber-50 rounded-2xl text-amber-600 flex items-center justify-center shadow-lg shadow-amber-600/10">
                  <Brain size={28} />
                </div>
              </div>

              <div className="flex-1 min-h-[350px] relative z-10">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={prediction.importances} layout="vertical" margin={{ left: 40, right: 20 }}>
                    <XAxis type="number" hide />
                    <YAxis 
                      dataKey="feature" 
                      type="category" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#64748b', fontSize: 13, fontWeight: '900', textTransform: 'uppercase' }}
                    />
                    <Tooltip 
                      cursor={{ fill: '#f8fafc', radius: 12 }} 
                      contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    />
                    <Bar dataKey="value" radius={[0, 16, 16, 0]}>
                      {prediction.importances.map((entry, index) => (
                        <Cell 
                          key={index} 
                          fill={index === 0 ? '#2563eb' : index === 1 ? '#3b82f6' : '#60a5fa'} 
                          fillOpacity={1 - (index * 0.2)}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </motion.div>
        )}

        {!prediction && !loading && (
          <motion.div 
            key="placeholder"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[3.5rem] p-24 text-center text-white relative overflow-hidden shadow-2xl shadow-blue-500/20 group"
          >
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/10 rounded-full -mr-[300px] -mt-[300px] blur-[150px] animate-pulse"></div>
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-black/10 rounded-full -ml-40 -mb-40 blur-3xl"></div>
            
            <div className="max-w-2xl mx-auto space-y-10 relative z-10">
              <div className="w-24 h-24 bg-white/10 backdrop-blur-xl rounded-[2.5rem] flex items-center justify-center mx-auto shadow-2xl border border-white/10 group-hover:scale-110 transition-transform duration-700">
                <Sparkles size={48} className="text-white" />
              </div>
              <div className="space-y-4">
                <h2 className="text-5xl font-black tracking-tight leading-tight italic">Intelligence <br/> Re-imagined.</h2>
                <p className="text-blue-100 text-xl font-medium leading-relaxed opacity-80">
                  Our algorithm processes thousands of data points per user to calculate sub-second conversion probabilities with extreme precision.
                </p>
              </div>
              <div className="flex items-center justify-center gap-2 text-xs font-black uppercase tracking-[0.3em] text-blue-300">
                 <div className="w-10 h-[1px] bg-blue-300/30"></div>
                 Proprietary XGBoost Matrix
                 <div className="w-10 h-[1px] bg-blue-300/30"></div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Predictor;
