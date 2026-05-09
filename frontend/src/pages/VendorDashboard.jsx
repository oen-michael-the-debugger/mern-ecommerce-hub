/* eslint-disable no-unused-vars */
import { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { useAuthStore } from '../store/useAuthStore';
import { 
  CurrencyDollarIcon, 
  ArrowUpRightIcon, 
  ChartBarIcon, 
  BoltIcon,
  Squares2X2Icon 
} from '@heroicons/react/24/solid';

const VendorDashboard = () => {
  const { token, user } = useAuthStore();
  const [stats, setStats] = useState({ totalRevenue: 0, totalSalesCount: 0, recentSales: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${token}` } };
        const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/api/orders/seller-stats`, config);
        setStats(data);
      } catch (err) {
        console.error("Vendor fetch error", err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, [token]);

  return (
    <div className="min-h-screen bg-[#0F172A] pt-32 pb-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-1 w-1 bg-blue-500 rounded-full animate-pulse"></span>
              <span className="text-blue-500 font-black uppercase text-[10px] tracking-[0.3em]">Live Marketplace Feed</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-none">
              Store <span className="text-slate-700 italic">Insights.</span>
            </h1>
          </div>
          <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 p-6 rounded-[2rem] flex items-center gap-6">
             <div className="h-12 w-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
               <BoltIcon className="h-6 w-6" />
             </div>
             <div>
               <p className="text-slate-400 font-black text-[10px] uppercase tracking-widest">Active Vendor</p>
               <h3 className="text-white font-bold">{user?.name}</h3>
             </div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-10 rounded-[3.5rem] text-white shadow-2xl shadow-blue-500/10">
            <CurrencyDollarIcon className="h-10 w-10 mb-6 opacity-50" />
            <p className="font-black uppercase text-[10px] tracking-widest opacity-80">Gross Revenue</p>
            <h2 className="text-5xl font-black mt-2 tracking-tighter">${stats.totalRevenue.toLocaleString()}</h2>
            <div className="mt-8 flex items-center gap-2 text-xs font-bold bg-white/10 w-fit px-3 py-1 rounded-full">
              <ArrowUpRightIcon className="h-3 w-3" /> +14.2% this month
            </div>
          </div>

          <div className="bg-slate-800 border border-slate-700 p-10 rounded-[3.5rem] text-white">
            <ChartBarIcon className="h-10 w-10 mb-6 text-blue-500" />
            <p className="text-slate-400 font-black uppercase text-[10px] tracking-widest">Total Units Sold</p>
            <h2 className="text-5xl font-black mt-2 tracking-tighter">{stats.totalSalesCount}</h2>
          </div>

          <div className="bg-slate-800 border border-slate-700 p-10 rounded-[3.5rem] text-white">
            <Squares2X2Icon className="h-10 w-10 mb-6 text-purple-500" />
            <p className="text-slate-400 font-black uppercase text-[10px] tracking-widest">Store Efficiency</p>
            <h2 className="text-5xl font-black mt-2 tracking-tighter">98<span className="text-2xl text-slate-600">%</span></h2>
          </div>
        </div>

        {/* Transaction Table */}
        <div className="bg-white rounded-[4rem] p-8 md:p-16 overflow-hidden">
          <div className="flex justify-between items-center mb-12">
            <h3 className="text-3xl font-black text-slate-900 tracking-tighter italic">Recent Transactions</h3>
            <span className="bg-slate-100 px-4 py-2 rounded-full text-xs font-black text-slate-500 uppercase tracking-widest">
              Live updates
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 font-black text-[10px] uppercase tracking-[0.2em]">
                  <th className="pb-6 px-4">Item Name</th>
                  <th className="pb-6 px-4">Timestamp</th>
                  <th className="pb-6 px-4 text-right">Settlement</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {stats.recentSales.map((sale, i) => (
                  <motion.tr 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}
                    key={i} 
                    className="group"
                  >
                    <td className="py-8 px-4">
                      <p className="font-black text-slate-900 group-hover:text-blue-600 transition-colors">{sale.product}</p>
                    </td>
                    <td className="py-8 px-4">
                      <span className="text-slate-400 font-bold text-xs">{new Date(sale.date).toLocaleDateString()}</span>
                    </td>
                    <td className="py-8 px-4 text-right">
                      <span className="text-lg font-black text-slate-900">+${sale.amount}</span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorDashboard;