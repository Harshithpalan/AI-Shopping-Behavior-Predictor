import React, { useState, useEffect } from 'react';
import { getClusters } from '../services/api';
import { motion } from 'framer-motion';
import { 
  ScatterChart, Scatter, XAxis, YAxis, ZAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell 
} from 'recharts';
import { Layers, Info, Filter, MoreHorizontal } from 'lucide-react';

const COLORS = ['#2563eb', '#8b5cf6', '#ec4899', '#f59e0b'];

const UserSegments = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    getClusters()
      .then(res => setData(res.data))
      .catch(err => console.error(err));
  }, []);

  if (!data) return (
    <div className="h-[60vh] flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="space-y-10">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">User <span className="text-blue-600">Segments</span></h1>
          <p className="text-slate-500 font-medium mt-1">N-dimensional behavioral clustering via K-Means (k=4).</p>
        </div>
        <div className="flex gap-3">
          <button className="p-3 bg-white border border-slate-200 rounded-2xl text-slate-400 hover:text-slate-600 transition-all shadow-sm">
            <Filter size={20} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 bg-white p-10 rounded-[2.5rem] shadow-premium border border-slate-100"
        >
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-black flex items-center gap-3">
              <Layers size={24} className="text-blue-600" />
              Intelligence Map
            </h2>
            <button className="text-slate-300 hover:text-slate-500 transition-all">
              <MoreHorizontal size={20} />
            </button>
          </div>
          
          <div className="h-[550px]">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 20, right: 30, bottom: 40, left: 0 }}>
                <CartesianGrid strokeDasharray="6 6" stroke="#f1f5f9" vertical={false} />
                <XAxis type="number" dataKey="pca_x" name="PCA 1" hide />
                <YAxis type="number" dataKey="pca_y" name="PCA 2" hide />
                <ZAxis type="number" range={[100, 300]} />
                <Tooltip 
                  cursor={{ strokeDasharray: '4 4' }} 
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const item = payload[0].payload;
                      return (
                        <div className="bg-slate-900 text-white p-5 rounded-2xl shadow-2xl border border-slate-800 backdrop-blur-md bg-opacity-90">
                          <p className="font-black text-blue-400 mb-1">User #{item.user_id}</p>
                          <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest mb-3">Cluster Segment {item.cluster}</p>
                          <div className="space-y-1 border-t border-slate-800 pt-3">
                            <p className="text-xs flex justify-between gap-8"><span className="text-slate-400">Net Spend:</span> <b>${item.monetary.toFixed(2)}</b></p>
                            <p className="text-xs flex justify-between gap-8"><span className="text-slate-400">Frequency:</span> <b>{item.frequency} tx</b></p>
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Scatter name="Users" data={data.data} animationBegin={500} animationDuration={1500}>
                  {data.data.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={COLORS[entry.cluster % COLORS.length]} 
                      className="drop-shadow-lg hover:scale-125 transition-transform duration-300"
                    />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-8"
        >
          <div className="bg-blue-600 p-10 rounded-[2.5rem] text-white shadow-2xl shadow-blue-600/30 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
            <h3 className="text-2xl font-black mb-4 relative z-10">Cluster Profiles</h3>
            <p className="text-blue-100 text-sm font-medium leading-relaxed mb-8 relative z-10">
              Our AI has identified 4 distinct behavioral patterns within your user base.
            </p>
            <div className="space-y-4 relative z-10">
              {data.summaries.map((s, i) => (
                <motion.div 
                  key={i} 
                  whileHover={{ scale: 1.02 }}
                  className="flex justify-between items-center bg-white/10 p-5 rounded-2xl border border-white/5 backdrop-blur-md"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-4 h-4 rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)]" style={{ backgroundColor: COLORS[i % COLORS.length] }}></div>
                    <span className="font-bold text-sm tracking-tight text-white/90">Segment {s.cluster}</span>
                  </div>
                  <span className="text-[10px] font-black bg-white text-blue-600 px-3 py-1.5 rounded-full uppercase">
                    {s.user_id} Leads
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-premium">
            <h4 className="font-black text-slate-900 mb-6 flex items-center gap-3">
              <Info size={18} className="text-blue-600" />
              Model Insights
            </h4>
            <div className="space-y-6">
              {[
                { title: 'Champions', desc: 'Cluster 0: High value & frequency.', sub: 'Loyalty index 9.8' },
                { title: 'Loyalists', desc: 'Cluster 1: Consistent repeat buyers.', sub: 'Retention rate 82%' },
                { title: 'At Risk', desc: 'Cluster 2: Decreasing activity levels.', sub: 'High churn probability' },
                { title: 'New Leads', desc: 'Cluster 3: Recent acquisition, low spend.', sub: 'Upsell potential 65%' },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="w-1.5 h-auto rounded-full" style={{ backgroundColor: COLORS[idx] }}></div>
                  <div>
                    <p className="text-sm font-black text-slate-800">{item.title}</p>
                    <p className="text-xs font-medium text-slate-400 mt-0.5">{item.desc}</p>
                    <p className="text-[10px] font-black text-blue-500 mt-2 uppercase tracking-widest">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default UserSegments;
