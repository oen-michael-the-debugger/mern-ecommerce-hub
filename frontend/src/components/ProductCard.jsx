/* eslint-disable no-unused-vars */
import { Link } from 'react-router-dom';
import { useCartStore } from '../store/useCartStore';
import { ShoppingBagIcon, PlusIcon, BoltIcon } from '@heroicons/react/24/outline'; // Added BoltIcon
import { motion } from 'framer-motion';

const ProductCard = ({ product }) => {
  const { addToCart } = useCartStore();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      className="bg-white rounded-[2rem] p-3 border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-slate-200 transition-all duration-500 group"
    >
      {/* IMAGE CONTAINER - Tightened padding (p-4) and shorter margin (mb-4) */}
      <div className="relative aspect-square mb-4 overflow-hidden rounded-[1.5rem] bg-slate-50 flex items-center justify-center p-4">
        <Link to={`/product/${product._id}`} className="w-full h-full">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-700" 
          />
        </Link>

        {/* STOCK BADGE - New critical detail at first glance */}
        <div className={`absolute top-3 right-3 px-2 py-1 rounded-lg flex items-center gap-1 backdrop-blur-md border ${
          product.stock > 10 
            ? 'bg-emerald-50/80 border-emerald-100 text-emerald-600' 
            : product.stock > 0 
              ? 'bg-amber-50/80 border-amber-100 text-amber-600' 
              : 'bg-red-50/80 border-red-100 text-red-600'
        }`}>
          <BoltIcon className="h-3 w-3" />
          <span className="text-[9px] font-black uppercase tracking-tighter">
            {product.stock > 0 ? `${product.stock} IN SYNC` : 'OUT OF STOCK'}
          </span>
        </div>
        
        {/* QUICK ADD BUTTON */}
        <button 
          onClick={() => addToCart(product)}
          className="absolute bottom-3 right-3 bg-slate-900 text-white p-3.5 rounded-xl shadow-xl opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-blue-600 active:scale-90"
        >
          <PlusIcon className="h-5 w-5 stroke-[3]" />
        </button>
      </div>

      {/* TEXT CONTENT - Reduced internal padding for higher density */}
      <div className="px-1">
        <div className="flex justify-between items-start mb-2">
          <span className="text-[9px] font-black uppercase tracking-widest text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">
            {product.category}
          </span>
          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter truncate max-w-[80px]">
            {product.storeName}
          </span>
        </div>

        <Link to={`/product/${product._id}`}>
          <h3 className="font-black text-slate-900 uppercase text-[11px] tracking-widest mb-1 group-hover:text-blue-600 transition-colors line-clamp-1 italic">
            {product.name}
          </h3>
        </Link>

        <div className="flex justify-between items-end mt-3 pt-2 border-t border-slate-50">
          <div>
            <p className="text-[8px] font-black text-slate-300 uppercase tracking-[0.2em] leading-none mb-1">Price Unit</p>
            <p className="text-xl font-black text-slate-900 tracking-tighter italic">${product.price}</p>
          </div>
          
          <div className="flex items-center gap-1 text-yellow-500 mb-1">
             <span className="text-[10px] font-black text-slate-900">{product.rating || "5.0"}</span>
             <svg className="h-3 w-3 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;