/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable no-unused-vars */
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { ShoppingBagIcon, SparklesIcon } from '@heroicons/react/24/outline';

const ExploreStores = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    axios.get(`${import.meta.env.VITE_API_URL}/api/products/stores`)
      .then(res => {
        setStores(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-white pt-32 pb-20 px-6 max-w-7xl mx-auto">
      {/* Header Section */}
      <header className="mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-4">
          <SparklesIcon className="h-3 w-3" /> Community Hub
        </div>
        <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter mb-4 italic uppercase">
          Marketplace <span className="text-slate-200">Rooms.</span>
        </h1>
        <p className="text-slate-500 font-medium text-lg max-w-2xl">
          Discover unique tech boutiques and curated gear from our elite community of verified sellers.
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {loading ? (
          // Loading Skeleton State
          [...Array(6)].map((_, i) => (
            <div key={i} className="h-80 bg-slate-50 rounded-[3rem] animate-pulse border border-slate-100" />
          ))
        ) : stores.length > 0 ? (
          stores.map((store, index) => (
            <motion.div
              key={store}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl shadow-slate-200/40 relative overflow-hidden h-full flex flex-col justify-between"
            >
              <div className="relative z-10">
                <div className="h-16 w-16 bg-blue-600 rounded-3xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform shadow-lg shadow-blue-200">
                  <ShoppingBagIcon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-3xl font-black text-slate-900 mb-2 tracking-tight uppercase italic">{store}</h3>
                <p className="text-slate-400 font-bold text-[10px] uppercase tracking-[0.3em] mb-8">Verified Vendor</p>
                
                <Link 
                  to={`/store/${store}`} 
                  className="inline-block py-4 px-8 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest group-hover:bg-blue-600 transition-all hover:scale-105 active:scale-95 shadow-xl shadow-slate-900/10"
                >
                  Enter Room
                </Link>
              </div>

              {/* Background Decorative Accent */}
              <div className="absolute -right-4 -bottom-4 h-32 w-32 bg-slate-50 rounded-full group-hover:scale-[2] group-hover:bg-blue-50 transition-all duration-700 pointer-events-none" />
            </motion.div>
          ))
        ) : (
          // Empty State
          <div className="col-span-full py-20 text-center border-2 border-dashed border-slate-100 rounded-[3rem]">
            <p className="text-slate-300 font-black uppercase tracking-widest">No rooms found in the hub.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExploreStores;