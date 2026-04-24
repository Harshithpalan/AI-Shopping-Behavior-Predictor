import React, { useState, useEffect } from 'react';
import { getTransactions } from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, Download, ChevronLeft, ChevronRight, Hash, Search, ArrowUpDown, Calendar } from 'lucide-react';

const Explorer = () => {
  const [data, setData] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [category, setCategory] = useState('');
  const [cluster, setCluster] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchData();
  }, [page, category, cluster]);

  const fetchData = () => {
    setLoading(true);
    const params = { page };
    if (category) params.category = category;
    if (cluster) params.cluster = cluster;

    getTransactions(params)
      .then(res => {
        setData(res.data.data);
        setTotal(res.data.total);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  };

  return (
    <div className="space-y-10 pb-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Data <span className="text-blue-600">Explorer</span></h1>
          <p className="text-slate-500 font-medium mt-1">Direct access to the transaction layer with AI segmentation metadata.</p>
        </div>
        <div className="flex gap-3">
           <button className="flex items-center gap-2 bg-white border border-slate-200 px-6 py-3 rounded-2xl text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all shadow-sm">
            <Filter size={18} /> Filters
          </button>
          <button className="flex items-center gap-2 bg-slate-900 text-white px-8 py-3 rounded-2xl text-sm font-black hover:bg-black transition-all shadow-lg shadow-slate-900/10 active:scale-95">
            <Download size={18} /> EXPORT CSV
          </button>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-[2.5rem] border border-slate-100 shadow-premium overflow-hidden"
      >
        <div className="p-8 border-b border-slate-50 flex flex-wrap gap-4 items-center justify-between">
          <div className="flex gap-4">
            <div className="flex items-center gap-3 bg-slate-50 px-5 py-3 rounded-2xl border border-slate-100 focus-within:bg-white focus-within:shadow-md transition-all">
              <Filter size={18} className="text-slate-400" />
              <select 
                className="bg-transparent outline-none text-sm font-black text-slate-700 min-w-[160px] cursor-pointer"
                value={category}
                onChange={(e) => { setCategory(e.target.value); setPage(1); }}
              >
                <option value="">ALL CATEGORIES</option>
                <option value="Electronics">ELECTRONICS</option>
                <option value="Fashion">FASHION</option>
                <option value="Home & Kitchen">HOME & KITCHEN</option>
                <option value="Books">BOOKS</option>
                <option value="Beauty">BEAUTY</option>
              </select>
            </div>

            <div className="flex items-center gap-3 bg-slate-50 px-5 py-3 rounded-2xl border border-slate-100 focus-within:bg-white focus-within:shadow-md transition-all">
              <Hash size={18} className="text-slate-400" />
              <select 
                className="bg-transparent outline-none text-sm font-black text-slate-700 min-w-[160px] cursor-pointer"
                value={cluster}
                onChange={(e) => { setCluster(e.target.value); setPage(1); }}
              >
                <option value="">ALL CLUSTERS</option>
                <option value="0">SEGMENT 0</option>
                <option value="1">SEGMENT 1</option>
                <option value="2">SEGMENT 2</option>
                <option value="3">SEGMENT 3</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs font-black text-slate-400 bg-slate-50 px-6 py-3 rounded-2xl uppercase tracking-widest border border-slate-100">
             <Calendar size={14} /> Total Rows: <span className="text-blue-600 ml-1">{total.toLocaleString()}</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-[#f8fafc] text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] border-b border-slate-100">
              <tr>
                <th className="px-8 py-5">
                  <div className="flex items-center gap-2">UID <ArrowUpDown size={12}/></div>
                </th>
                <th className="px-8 py-5">CLUSTER</th>
                <th className="px-8 py-5">SYSTEM PRODUCT</th>
                <th className="px-8 py-5">CATEGORY</th>
                <th className="px-8 py-5">INTENT TYPE</th>
                <th className="px-8 py-5">NET VALUE</th>
                <th className="px-8 py-5 text-right">EVENT LOG</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              <AnimatePresence mode="popLayout">
                {loading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <tr key={`skel-${i}`}>
                      <td colSpan="7" className="px-8 py-6">
                        <div className="h-6 w-full bg-slate-50 animate-pulse rounded-xl"></div>
                      </td>
                    </tr>
                  ))
                ) : data.map((tx, i) => (
                  <motion.tr 
                    key={i}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="hover:bg-blue-50/30 transition-all group"
                  >
                    <td className="px-8 py-6 font-black text-slate-900 tabular-nums">#{tx.user_id}</td>
                    <td className="px-8 py-6">
                      <motion.span 
                        whileHover={{ scale: 1.1 }}
                        className={`px-3 py-1.5 rounded-xl text-[10px] font-black shadow-sm flex items-center justify-center w-max ${
                          tx.cluster === 0 ? 'bg-blue-100 text-blue-600 border border-blue-200' :
                          tx.cluster === 1 ? 'bg-indigo-100 text-indigo-600 border border-indigo-200' :
                          tx.cluster === 2 ? 'bg-rose-100 text-rose-600 border border-rose-200' : 'bg-amber-100 text-amber-600 border border-amber-200'
                        }`}
                      >
                        S-{tx.cluster}
                      </motion.span>
                    </td>
                    <td className="px-8 py-6">
                       <span className="font-bold text-slate-700 text-sm">Product {tx.product_id}</span>
                    </td>
                    <td className="px-8 py-6">
                      <span className="text-xs font-black text-slate-400 tracking-wider uppercase bg-slate-50 px-3 py-1 rounded-lg">{tx.category}</span>
                    </td>
                    <td className="px-8 py-6">
                      <span className={`flex items-center gap-2 capitalize font-black text-xs ${
                        tx.action === 'purchase' ? 'text-emerald-500' :
                        tx.action === 'add_to_cart' ? 'text-amber-500' : 'text-blue-400'
                      }`}>
                        <div className={`w-2 h-2 rounded-full ${
                          tx.action === 'purchase' ? 'bg-emerald-500' :
                          tx.action === 'add_to_cart' ? 'bg-amber-500' : 'bg-blue-400'
                        } shadow-[0_0_8px_rgba(0,0,0,0.1)]`}></div>
                        {tx.action}
                      </span>
                    </td>
                    <td className="px-8 py-6 font-black text-slate-900 tabular-nums">${tx.price.toFixed(2)}</td>
                    <td className="px-8 py-6 text-right">
                       <div className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">
                         {new Date(tx.timestamp).toLocaleDateString()}
                       </div>
                       <div className="text-[10px] font-medium text-slate-300">
                         {new Date(tx.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                       </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>

        <div className="p-8 bg-[#f8fafc] border-t border-slate-100 flex items-center justify-between">
          <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
            Records <span className="text-slate-900">{(page-1)*20 + 1}</span> — <span className="text-slate-900">{Math.min(page*20, total)}</span> <span className="mx-2 opacity-50">/</span> Range <span className="text-slate-900">{total}</span>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => setPage(p => Math.max(1, p-1))}
              disabled={page === 1}
              className="w-12 h-12 flex items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-400 hover:text-blue-600 hover:border-blue-200 hover:shadow-lg transition-all disabled:opacity-20 active:scale-90"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={() => setPage(p => p + 1)}
              disabled={page * 20 >= total}
              className="w-12 h-12 flex items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-400 hover:text-blue-600 hover:border-blue-200 hover:shadow-lg transition-all disabled:opacity-20 active:scale-90"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Explorer;
