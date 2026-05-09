/* eslint-disable no-unused-vars */
import { motion, AnimatePresence } from 'framer-motion';
import { XMarkIcon, TrashIcon, PlusIcon, MinusIcon, ShoppingBagIcon } from '@heroicons/react/24/outline';
import { useCartStore } from '../store/useCartStore';
import { useAuthStore } from '../store/useAuthStore';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const CartDrawer = () => {
  const navigate = useNavigate();
  const { cartItems, isCartOpen, toggleCart, removeFromCart, updateQuantity, getTotal, clearCart } = useCartStore();
  const { token, user } = useAuthStore();

  const handleCheckout = async () => {
    if (!user) return alert("Please login to checkout");
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const orderData = {
        orderItems: cartItems.map(item => ({
          name: item.name, qty: item.quantity, image: item.image, price: item.price, _id: item._id, user: item.user
        })),
        totalPrice: getTotal(),
      };
    await axios.post(`${import.meta.env.VITE_API_URL}/orders`, orderData, config);
      alert("Success! Your tech is on the way.");
      clearCart(); toggleCart(); navigate('/dashboard');
    } catch (err) { alert("Checkout Error"); }
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={toggleCart} className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100]" />
          <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-[101] flex flex-col">
            <div className="p-6 border-b flex justify-between items-center">
              <h2 className="text-xl font-black text-slate-900 flex items-center gap-2"><ShoppingBagIcon className="h-6 w-6 text-blue-600" /> Your Bag</h2>
              <button onClick={toggleCart} className="p-2 rounded-full"><XMarkIcon className="h-6 w-6 text-slate-400" /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cartItems.map((item) => (
                <div key={item._id} className="flex gap-4">
                  <img src={item.image} className="h-24 w-24 object-cover rounded-2xl bg-slate-50" />
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-900 text-sm">{item.name}</h3>
                    <p className="text-blue-600 font-black text-xs mb-3">${item.price}</p>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center bg-slate-50 rounded-lg p-1">
                        <button onClick={() => updateQuantity(item._id, item.quantity - 1)}><MinusIcon className="h-3 w-3" /></button>
                        <span className="w-8 text-center text-xs font-black">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item._id, item.quantity + 1)}><PlusIcon className="h-3 w-3" /></button>
                      </div>
                      <button onClick={() => removeFromCart(item._id)} className="text-slate-300 hover:text-red-500"><TrashIcon className="h-4 w-4" /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {cartItems.length > 0 && (
              <div className="p-8 border-t bg-slate-50/50">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">Subtotal</span>
                  <span className="text-2xl font-black text-slate-900">${getTotal().toLocaleString()}</span>
                </div>
                <button onClick={handleCheckout} className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-blue-600 transition-all shadow-xl shadow-blue-200">Confirm & Pay Now</button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
export default CartDrawer;