import React, { useState, useEffect } from 'react';
import { getKpis } from '../services/api';
import { motion } from 'framer-motion';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { Users, DollarSign, ShoppingCart, ArrowUpRight, TrendingUp, Calendar, Download } from 'lucide-react';

const KPICard = ({ title, value, icon: Icon, color, trend, delay }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.5, delay }}
    className="bg-white p-8 rounded-[2rem] shadow-premium border border-slate-100 hover:border-blue-100 transition-all group"
  >
    <div className="flex justify-between items-start mb-6">
      <div className={`${color} w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform`}>
        <Icon size={28} />
      </div>
      <div className="flex items-center gap-1 text-emerald-600 text-xs font-black bg-emerald-50 px-3 py-1.5 rounded-full">
        <ArrowUpRight size={14} />
        {trend}%
      </div>
    </div>
    <h3 className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">{title}</h3>
    <p className="text-3xl font-black text-slate-900 tabular-nums">{value}</p>
  </motion.div>
);

const Overview = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    getKpis()
      .then(res => setData(res.data))
      .catch(err => console.error(err));
  }, []);

  if (!data) return (
    <div className="h-[60vh] flex items-center justify-center">
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full"
      />
    </div>
  );

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-4xl font-black text-slate-900 tracking-tight"
          >
            Dashboard <span className="text-blue-600">Overview</span>
          </motion.h1>
          <p className="text-slate-500 font-medium mt-1">Global performance metrics and sales intelligence.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-white border border-slate-200 px-5 py-3 rounded-2xl text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all shadow-sm">
            <Calendar size={18} /> Last 30 Days
          </button>
          <button className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-2xl text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20">
            <Download size={18} /> Export Data
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <KPICard 
          title="Total Consumers" 
          value={data.total_users.toLocaleString()} 
          icon={Users} 
          color="bg-blue-600"
          trend="12.4"
          delay={0.1}
        />
        <KPICard 
          title="Gross Revenue" 
          value={`$${data.total_revenue.toLocaleString()}`} 
          icon={DollarSign} 
          color="bg-indigo-600"
          trend="8.1"
          delay={0.2}
        />
        <KPICard 
          title="Avg Order Ticket" 
          value={`$${data.avg_order_value.toFixed(2)}`} 
          icon={ShoppingCart} 
          color="bg-violet-600"
          trend="5.2"
          delay={0.3}
        />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white p-10 rounded-[2.5rem] shadow-premium border border-slate-100"
      >
        <div className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-2xl font-black text-slate-900">Revenue Velocity</h2>
            <p className="text-sm font-medium text-slate-400 mt-1">Growth trends based on purchase events</p>
          </div>
          <div className="flex items-center gap-2 text-sm font-black text-blue-600 bg-blue-50 px-5 py-2.5 rounded-2xl">
            <TrendingUp size={18} />
            +14% Intensity
          </div>
        </div>
        
        <div className="h-[450px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data.sales_trend}>
              <defs>
                <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563eb" stopOpacity={0.12}/>
                  <stop offset="100%" stopColor="#2563eb" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="5 5" vertical={false} stroke="#f1f5f9" />
              <XAxis 
                dataKey="date" 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 700}}
                dy={20}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 700}}
                tickFormatter={(value) => `$${(value/1000).toFixed(0)}k`}
              />
              <Tooltip 
                contentStyle={{ 
                  borderRadius: '24px', 
                  border: 'none', 
                  boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
                  padding: '20px'
                }}
                itemStyle={{ color: '#2563eb', fontWeight: '900', fontSize: '18px' }}
                labelStyle={{ color: '#94a3b8', marginBottom: '8px', fontWeight: 'bold' }}
              />
              <Area 
                type="monotone" 
                dataKey="price" 
                stroke="#2563eb" 
                strokeWidth={4}
                fillOpacity={1} 
                fill="url(#colorPrice)" 
                animationDuration={2000}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  );
};

export default Overview;
