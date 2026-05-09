/* eslint-disable no-unused-vars */
import { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { useAuthStore } from '../store/useAuthStore';
import { 
  ShoppingBagIcon, 
  ClockIcon, 
  CheckBadgeIcon, 
  ArrowRightIcon, 
  CubeIcon 
} from '@heroicons/react/24/outline';

const Dashboard = () => {
  const { user, token } = useAuthStore();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${token}` } };
        const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/api/orders/myorders`, config);
        setOrders(data);
      } catch (err) {
        console.error("Error fetching orders", err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [token]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] pt-32 pb-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <header className="mb-16">
          <motion.div 
            initial={{ opacity: 0, x: -20 }} 
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3 mb-4"
          >
            <span className="h-px w-8 bg-blue-600"></span>
            <span className="text-blue-600 font-black uppercase text-[10px] tracking-[0.3em]">Customer Portal</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter leading-none"
          >
            Account <span className="italic text-slate-300">History.</span>
          </motion.h1>
        </header>

        {loading ? (
          <div className="space-y-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-40 w-full bg-white rounded-[3rem] animate-pulse border border-slate-100" />
            ))}
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-32 bg-white rounded-[4rem] border border-slate-100 shadow-sm">
            <ShoppingBagIcon className="h-20 w-20 text-slate-200 mx-auto mb-6" />
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">No gear yet.</h3>
            <p className="text-slate-400 mt-2 font-medium">Your purchase history will appear here.</p>
          </div>
        ) : (
          <div className="grid gap-8">
            {orders.map((order, idx) => (
              <motion.div 
                key={order._id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white border border-slate-100 rounded-[3rem] p-8 md:p-12 hover:shadow-2xl hover:shadow-blue-500/5 transition-all group relative overflow-hidden"
              >
                {/* Decorative background element */}
                <div className="absolute -right-20 -top-20 h-64 w-64 bg-slate-50 rounded-full group-hover:bg-blue-50 transition-colors duration-500" />
                
                <div className="relative z-10 flex flex-col lg:flex-row gap-12 justify-between">
                  {/* Left: Info */}
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-6">
                      <span className="px-4 py-1.5 bg-green-100 text-green-700 text-[10px] font-black uppercase tracking-widest rounded-full flex items-center gap-2">
                        <CheckBadgeIcon className="h-4 w-4" /> Paid & Secured
                      </span>
                      <span className="text-slate-300 font-bold text-[10px] uppercase tracking-widest">
                        ID: {order._id.slice(-8)}
                      </span>
                    </div>

                    <div className="flex items-end gap-2 mb-8">
                      <span className="text-4xl font-black text-slate-900 tracking-tighter">
                        ${order.totalPrice.toLocaleString()}
                      </span>
                      <span className="text-slate-400 font-bold text-sm mb-1 uppercase tracking-widest">USD Total</span>
                    </div>

                    <div className="flex items-center gap-6 text-slate-500 font-bold text-xs uppercase tracking-widest">
                      <div className="flex items-center gap-2">
                        <ClockIcon className="h-4 w-4" />
                        {new Date(order.createdAt).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-2">
                        <CubeIcon className="h-4 w-4" />
                        {order.orderItems.length} Products
                      </div>
                    </div>
                  </div>

                  {/* Right: Product Reel */}
                  <div className="flex-1">
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
                      {order.orderItems.map((item, i) => (
                        <div key={i} className="aspect-square bg-slate-50 rounded-2xl overflow-hidden border border-slate-100 relative group/item">
                          <img src={item.image} alt="" className="w-full h-full object-cover grayscale group-hover/item:grayscale-0 transition-all duration-500" />
                          <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover/item:opacity-100 transition-opacity flex items-center justify-center">
                            <span className="text-white font-black text-[10px]">x{item.qty}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;