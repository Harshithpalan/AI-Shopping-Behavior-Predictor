import React, { useState } from 'react';
import { getRecommendations } from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingBag, ArrowRight, Zap, Target, Star, MoreHorizontal } from 'lucide-react';

const ProductCard = ({ product, index }) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    className="bg-white rounded-[2.5rem] p-6 border border-slate-100 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-500/10 transition-all group relative h-full flex flex-col"
  >
    <div className="w-full bg-slate-50 aspect-square rounded-[2rem] mb-6 flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-tr from-slate-100/50 to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      <ShoppingBag size={56} className="text-slate-200 group-hover:scale-110 group-hover:text-blue-500/20 transition-all duration-700" />
      
      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-2xl text-[10px] font-black text-blue-600 shadow-sm border border-slate-100">
        {Math.round(product.score * 100)}% RELEVANCE
      </div>

      <div className="absolute bottom-4 left-4 bg-slate-900/90 backdrop-blur-md px-4 py-2 rounded-2xl flex items-center gap-2 transform translate-y-12 group-hover:translate-y-0 transition-transform duration-500 shadow-xl">
        <Star size={12} className="text-amber-400 fill-amber-400" />
        <span className="text-[10px] font-black text-white uppercase tracking-widest">Premium Pick</span>
      </div>
    </div>

    <div className="flex-1">
      <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] mb-2">{product.category}</p>
      <h3 className="text-lg font-black text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">{product.name}</h3>
      <p className="text-xs text-slate-400 mt-2 font-medium">Model confidence: {(product.score * 10).toFixed(1)}/10.0</p>
    </div>

    <div className="flex justify-between items-center mt-6 pt-6 border-t border-slate-50">
      <span className="text-2xl font-black text-slate-900">${product.price}</span>
      <button className="bg-slate-900 text-white w-12 h-12 rounded-2xl flex items-center justify-center hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-600/30 transition-all group/btn">
        <ArrowRight size={20} className="group-hover/btn:translate-x-1 transition-transform" />
      </button>
    </div>
  </motion.div>
);

const Recommendations = () => {
  const [userId, setUserId] = useState('');
  const [recs, setRecs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const fetchRecs = () => {
    if (!userId) return;
    setLoading(true);
    setHasSearched(true);
    getRecommendations(userId)
      .then(res => {
        setRecs(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  };

  return (
    <div className="space-y-12">
      <div className="max-w-3xl mx-auto text-center space-y-6 mb-16 px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-blue-100"
        >
          <Target size={14} /> Intelligence Engine
        </motion.div>
        <h1 className="text-5xl font-black text-slate-900 tracking-tight leading-tight">
          Targeted <span className="text-blue-600 underline decoration-blue-200 underline-offset-8">Product</span> Recommendations
        </h1>
        <p className="text-slate-500 text-lg font-medium">
          Our Collaborative Filtering engine analyzes similar buyer journeys to discover untapped purchase potential.
        </p>
        
        <div className="flex gap-4 p-3 bg-white rounded-[2rem] shadow-2xl shadow-slate-200 mt-12 border border-slate-100 group focus-within:ring-4 ring-blue-50 transition-all max-w-xl mx-auto">
          <div className="flex-1 flex items-center px-6 bg-slate-50 rounded-2xl border border-slate-100 transition-all group-hover:bg-white group-hover:shadow-inner">
            <Search size={22} className="text-slate-400" />
            <input 
              type="number" 
              placeholder="Enter User ID (1-500)..." 
              className="bg-transparent border-none outline-none p-4 w-full text-slate-900 font-black text-lg"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && fetchRecs()}
            />
          </div>
          <button 
            onClick={fetchRecs}
            className="bg-blue-600 text-white px-10 py-5 rounded-2xl font-black hover:bg-blue-700 transition shadow-xl shadow-blue-600/30 active:scale-95 disabled:opacity-50"
            disabled={loading}
          >
            {loading ? 'AI AGENT WORKING...' : 'GENERATE'}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {recs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {recs.map((prod, i) => (
              <ProductCard key={i} index={i} product={prod} />
            ))}
          </div>
        ) : hasSearched && !loading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-32 text-center"
          >
            <div className="bg-slate-100 w-32 h-32 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 shadow-inner">
              <Zap size={48} className="text-slate-300" />
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-2">No matching patterns found</h3>
            <p className="text-slate-400 font-medium">Try another user ID to refresh the similarity matrix.</p>
          </motion.div>
        )}
      </AnimatePresence>

      {!hasSearched && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mt-20 opacity-40">
           {[
             { title: 'Semantic Matching', icon: Search },
             { title: 'Pattern Recognition', icon: Zap },
             { title: 'Confidence Logic', icon: Target }
           ].map((step, i) => (
             <div key={i} className="bg-white/50 border border-slate-100 border-dashed rounded-[2rem] p-8 text-center">
                <div className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mx-auto mb-4 text-slate-300">
                  <step.icon size={24} />
                </div>
                <h4 className="text-xs font-black uppercase text-slate-400 tracking-widest">{step.title}</h4>
             </div>
           ))}
        </div>
      )}
    </div>
  );
};

export default Recommendations;
