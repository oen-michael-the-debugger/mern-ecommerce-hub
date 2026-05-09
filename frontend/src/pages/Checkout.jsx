import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCartStore } from '../store/useCartStore';
import { useAuthStore } from '../store/useAuthStore';
import { 
  CreditCardIcon, 
  TruckIcon, 
  ShieldCheckIcon, 
  CheckCircleIcon,
  ChevronLeftIcon 
} from '@heroicons/react/24/outline';

const Checkout = () => {
  const navigate = useNavigate();
  const { cartItems, getTotal, clearCart } = useCartStore();
  const { user, token } = useAuthStore();
  
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    address: '',
    city: '',
    state: '',
    zip: ''
  });

  const subtotal = getTotal();
  const shipping = subtotal > 1000 ? 0 : 25;
  const total = subtotal + shipping;

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCompleteOrder = async () => {
    if (!token) return alert("Session expired. Please login again.");
    
    setLoading(true);
    const orderData = {
      orderItems: cartItems.map(item => ({
        name: item.name,
        quantity: item.quantity,
        image: item.image,
        price: item.price,
        product: item.id // This maps to MongoDB _id
      })),
      shippingAddress: formData,
      itemsPrice: subtotal,
      shippingPrice: shipping,
      totalPrice: total
    };

    try {
      const config = {
        headers: { Authorization: `Bearer ${token}` }
      };

      const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/orders`, orderData, config);
      
      if (response.status === 201) {
        clearCart();
        setStep(3); // Success Screen
      }
    } catch (error) {
      console.error("Checkout Error:", error.response?.data?.message || error.message);
      alert(error.response?.data?.message || "Payment processing failed.");
    } finally {
      setLoading(false);
    }
  };

  // 1. Guard: If cart is empty and not on success screen
  if (cartItems.length === 0 && step !== 3) {
    return (
      <div className="pt-40 pb-20 text-center px-6">
        <h2 className="text-3xl font-black text-slate-900 mb-4">Your cart is empty</h2>
        <button onClick={() => navigate('/')} className="text-blue-600 font-bold uppercase tracking-widest text-sm">
          Go find some gadgets →
        </button>
      </div>
    );
  }

  // 2. Guard: If not logged in
  if (!user && step !== 3) {
    return (
      <div className="pt-40 pb-20 text-center px-6">
        <h2 className="text-3xl font-black text-slate-900 mb-4">Identification Required</h2>
        <p className="text-slate-500 mb-8">Please login to access secure checkout.</p>
        <button onClick={() => navigate('/')} className="px-10 py-4 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest">
          Return to Home
        </button>
      </div>
    );
  }

  // 3. Success View
  if (step === 3) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="pt-40 pb-20 text-center px-6">
        <CheckCircleIcon className="h-24 w-24 text-emerald-500 mx-auto mb-6" />
        <h1 className="text-5xl font-black text-slate-900 mb-4 tracking-tighter">ORDER PLACED!</h1>
        <p className="text-slate-500 mb-10 max-w-md mx-auto font-medium">
          We've sent a confirmation email to <span className="text-slate-900 font-bold">{user.email}</span>. Your gadgets are being prepared for flight.
        </p>
        <button onClick={() => navigate('/')} className="px-10 py-4 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-blue-200">
          Continue Shopping
        </button>
      </motion.div>
    );
  }

  return (
    <div className="pt-32 pb-20 px-6 min-h-screen bg-slate-50">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Left Column: Input Sections */}
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Checkout</h1>
            <div className="flex items-center gap-2">
              <div className={`h-2 w-8 rounded-full ${step >= 1 ? 'bg-blue-600' : 'bg-slate-200'}`} />
              <div className={`h-2 w-8 rounded-full ${step >= 2 ? 'bg-blue-600' : 'bg-slate-200'}`} />
            </div>
          </div>

          {step === 1 ? (
            <motion.section initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
              <div className="flex items-center gap-3 text-xl font-bold text-slate-900 mb-8">
                <div className="p-2 bg-blue-50 rounded-lg"><TruckIcon className="h-6 w-6 text-blue-600" /></div>
                Shipping Destination
              </div>
              
              <div className="space-y-4">
                <input 
                  name="address" 
                  value={formData.address}
                  onChange={handleInputChange}
                  type="text" 
                  placeholder="Street Address" 
                  className="w-full px-6 py-4 bg-slate-50 rounded-2xl outline-none focus:ring-2 focus:ring-blue-600 font-bold" 
                />
                <div className="grid grid-cols-2 gap-4">
                  <input name="city" onChange={handleInputChange} placeholder="City" className="w-full px-6 py-4 bg-slate-50 rounded-2xl outline-none focus:ring-2 focus:ring-blue-600 font-bold" />
                  <input name="state" onChange={handleInputChange} placeholder="State" className="w-full px-6 py-4 bg-slate-50 rounded-2xl outline-none focus:ring-2 focus:ring-blue-600 font-bold" />
                </div>
                <input name="zip" onChange={handleInputChange} placeholder="ZIP Code" className="w-full px-6 py-4 bg-slate-50 rounded-2xl outline-none focus:ring-2 focus:ring-blue-600 font-bold" />
                
                <button 
                  onClick={() => setStep(2)}
                  disabled={!formData.address || !formData.city}
                  className="w-full mt-4 py-5 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-blue-600 transition-all disabled:opacity-30"
                >
                  Proceed to Payment
                </button>
              </div>
            </motion.section>
          ) : (
            <motion.section initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
               <div className="flex items-center gap-3 text-xl font-bold text-slate-900 mb-8">
                <div className="p-2 bg-blue-50 rounded-lg"><CreditCardIcon className="h-6 w-6 text-blue-600" /></div>
                Secure Payment
              </div>

              <div className="p-6 bg-slate-900 rounded-3xl mb-8 relative overflow-hidden">
                <div className="relative z-10">
                   <div className="flex justify-between items-start mb-12">
                      <div className="h-10 w-14 bg-yellow-400/20 rounded-md border border-yellow-400/30" />
                      <span className="text-white/40 font-black italic">VISA</span>
                   </div>
                   <input type="text" placeholder="•••• •••• •••• ••••" className="bg-transparent text-white text-2xl font-mono outline-none w-full mb-4" />
                   <div className="flex justify-between text-white/50 text-[10px] uppercase font-black">
                      <span>Card Holder: {user.name}</span>
                      <span>Expires: 12/28</span>
                   </div>
                </div>
                <div className="absolute -right-10 -bottom-10 h-40 w-40 bg-blue-600/20 rounded-full blur-3xl" />
              </div>

              <div className="flex gap-4">
                <button onClick={() => setStep(1)} className="p-5 bg-slate-100 text-slate-900 rounded-2xl font-black">
                  <ChevronLeftIcon className="h-6 w-6" />
                </button>
                <button 
                  onClick={handleCompleteOrder}
                  disabled={loading}
                  className="flex-1 py-5 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-widest shadow-lg shadow-blue-100 disabled:opacity-50"
                >
                  {loading ? 'Authorizing...' : `Pay $${total}`}
                </button>
              </div>
            </motion.section>
          )}
        </div>

        {/* Right Column: Sticky Summary */}
        <div className="lg:sticky lg:top-32 h-fit">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100">
            <h3 className="text-2xl font-black text-slate-900 mb-8">Order Summary</h3>
            <div className="space-y-6 mb-8 max-h-[300px] overflow-y-auto pr-2">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-4 items-center">
                  <img src={item.image} className="h-16 w-16 rounded-xl object-cover bg-slate-50" alt="" />
                  <div className="flex-1">
                    <h4 className="font-bold text-slate-900 text-sm line-clamp-1">{item.name}</h4>
                    <p className="text-slate-400 text-xs font-bold">QTY: {item.quantity}</p>
                  </div>
                  <span className="font-black text-slate-900">${item.price * item.quantity}</span>
                </div>
              ))}
            </div>
            
            <div className="space-y-3 pt-6 border-t border-slate-50">
              <div className="flex justify-between text-slate-500 font-bold text-sm uppercase">
                <span>Subtotal</span>
                <span>${subtotal}</span>
              </div>
              <div className="flex justify-between text-slate-500 font-bold text-sm uppercase">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'FREE' : `$${shipping}`}</span>
              </div>
              <div className="flex justify-between text-3xl font-black text-slate-900 pt-4">
                <span>Total</span>
                <span className="text-blue-600">${total}</span>
              </div>
            </div>

            <div className="mt-8 p-4 bg-emerald-50 rounded-2xl flex items-center gap-3">
              <ShieldCheckIcon className="h-5 w-5 text-emerald-600" />
              <span className="text-[10px] font-black text-emerald-700 uppercase tracking-widest">
                SSL Secured 256-bit Transaction
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;