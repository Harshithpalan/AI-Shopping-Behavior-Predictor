import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Users, 
  ShoppingBag, 
  TrendingUp, 
  Database,
  Search,
  Bell,
  Menu,
  ChevronRight,
  LogOut,
  Sparkles
} from 'lucide-react';

import Overview from './pages/Overview';
import UserSegments from './pages/UserSegments';
import Recommendations from './pages/Recommendations';
import Predictor from './pages/Predictor';
import Explorer from './pages/Explorer';

const SidebarItem = ({ item, isActive }) => {
  const Icon = item.icon;
  return (
    <Link to={item.path} className="relative group block py-1 px-4">
      <motion.div
        className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 relative z-10 ${
          isActive 
            ? 'bg-blue-600/10 text-blue-400 font-semibold' 
            : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
        }`}
        whileHover={{ x: 5 }}
        whileTap={{ scale: 0.98 }}
      >
        <Icon size={20} className={isActive ? 'text-blue-400' : 'group-hover:text-white transition-colors'} />
        <span>{item.name}</span>
        {isActive && (
          <motion.div 
            layoutId="active-pill"
            className="absolute left-[-16px] w-[4px] h-[24px] bg-blue-500 rounded-r-full"
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />
        )}
      </motion.div>
    </Link>
  );
};

const Sidebar = () => {
  const location = useLocation();
  
  const menuItems = [
    { path: '/', name: 'Overview', icon: LayoutDashboard },
    { path: '/segments', name: 'User Segments', icon: Users },
    { path: '/recommendations', name: 'Recommendations', icon: ShoppingBag },
    { path: '/predictor', name: 'Purchase Predictor', icon: TrendingUp },
    { path: '/explorer', name: 'Data Explorer', icon: Database },
  ];

  return (
    <div className="w-[280px] h-screen bg-[#0f172a] flex flex-col fixed left-0 top-0 z-50 border-r border-slate-800/50">
      <div className="p-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Sparkles size={22} className="text-white" />
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight text-white block leading-tight">ShopPredict</span>
            <span className="text-[10px] text-blue-400/70 font-black uppercase tracking-[0.2em]">Enterprise AI</span>
          </div>
        </div>
      </div>
      
      <nav className="flex-1 mt-4 space-y-1">
        <p className="px-10 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">Main Menu</p>
        {menuItems.map((item) => (
          <SidebarItem 
            key={item.path} 
            item={item} 
            isActive={location.pathname === item.path} 
          />
        ))}
      </nav>
      
      <div className="p-6">
        <div className="bg-slate-800/30 border border-slate-700/50 rounded-3xl p-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-full -mr-12 -mt-12 blur-2xl group-hover:bg-blue-500/20 transition-colors"></div>
          <div className="relative z-10">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-lg mb-4">
              AD
            </div>
            <p className="text-sm font-bold text-white">Admin Dashboard</p>
            <p className="text-[10px] text-slate-500 mb-4 font-medium italic">Version 2.4.0</p>
            <button className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-white transition-colors">
              <LogOut size={14} /> Log out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const Header = () => (
  <header className="h-[80px] bg-white/70 backdrop-blur-xl border-b border-slate-100 flex items-center justify-between px-10 ml-[280px] sticky top-0 z-40">
    <div className="flex items-center bg-slate-100/50 px-5 py-2.5 rounded-2xl w-[400px] border border-slate-200/20 focus-within:bg-white focus-within:shadow-lg focus-within:border-blue-200 transition-all">
      <Search size={18} className="text-slate-400" />
      <input 
        type="text" 
        placeholder="Global command search..." 
        className="bg-transparent border-none outline-none ml-3 w-full text-sm font-medium text-slate-600 placeholder:text-slate-400"
      />
    </div>
    
    <div className="flex items-center gap-4">
      <button className="w-10 h-10 rounded-2xl flex items-center justify-center text-slate-400 hover:bg-slate-50 hover:text-blue-600 transition-all border border-transparent hover:border-slate-100 relative">
        <Bell size={20} />
        <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
      </button>
      <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>
      <button className="bg-slate-900 text-white px-5 py-2.5 rounded-2xl text-xs font-bold hover:bg-black transition-all shadow-lg shadow-slate-900/10 flex items-center gap-2">
        Admin Mode <ChevronRight size={14} />
      </button>
    </div>
  </header>
);

const AnimatedPage = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -15 }}
    transition={{ duration: 0.4, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

const App = () => {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#f8fafc] flex selection:bg-blue-100 selection:text-blue-900">
      <Sidebar />
      <div className="flex-1">
        <Header />
        <main className="p-10 ml-[280px]">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<AnimatedPage><Overview /></AnimatedPage>} />
              <Route path="/segments" element={<AnimatedPage><UserSegments /></AnimatedPage>} />
              <Route path="/recommendations" element={<AnimatedPage><Recommendations /></AnimatedPage>} />
              <Route path="/predictor" element={<AnimatedPage><Predictor /></AnimatedPage>} />
              <Route path="/explorer" element={<AnimatedPage><Explorer /></AnimatedPage>} />
            </Routes>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

export default function AppWrapper() {
  return (
    <Router>
      <App />
    </Router>
  );
}
