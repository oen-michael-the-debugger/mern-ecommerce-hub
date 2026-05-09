// import { useState } from 'react';
// // eslint-disable-next-line no-unused-vars
// import { motion, AnimatePresence } from 'framer-motion';
// import axios from 'axios';
// import { useAuthStore } from '../store/useAuthStore';
// import { XMarkIcon } from '@heroicons/react/24/outline';

// const AuthModal = ({ isOpen, onClose }) => {
//   const [isLogin, setIsLogin] = useState(true);
//   const [formData, setFormData] = useState({ name: '', email: '', password: '' });
//   const [error, setError] = useState('');
//   const setAuth = useAuthStore((state) => state.setAuth);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');
//     const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
    
//     try {
//       const { data } = await axios.post(`http://localhost:5000${endpoint}`, formData);
//       setAuth(data.user, data.token); // Save to Zustand & LocalStorage
//       onClose();
//     } catch (err) {
//       setError(err.response?.data?.message || "Something went wrong");
//     }
//   };

//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm">
//       <motion.div 
//         initial={{ opacity: 0, scale: 0.9, y: 20 }}
//         animate={{ opacity: 1, scale: 1, y: 0 }}
//         className="bg-white w-full max-w-md rounded-[2.5rem] p-10 relative shadow-2xl"
//       >
//         <button onClick={onClose} className="absolute top-6 right-6 p-2 hover:bg-slate-100 rounded-full">
//           <XMarkIcon className="h-6 w-6 text-slate-400" />
//         </button>

//         <h2 className="text-3xl font-black text-slate-900 mb-2">
//           {isLogin ? 'Welcome Back' : 'Join the Hub'}
//         </h2>
//         <p className="text-slate-500 mb-8 font-medium">
//           {isLogin ? 'Enter your tech credentials.' : 'Create an account to start shopping.'}
//         </p>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           {!isLogin && (
//             <input 
//               type="text" placeholder="Full Name" required
//               className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none font-bold"
//               onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//             />
//           )}
//           <input 
//             type="email" placeholder="Email Address" required
//             className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none font-bold"
//             onChange={(e) => setFormData({ ...formData, email: e.target.value })}
//           />
//           <input 
//             type="password" placeholder="Password" required
//             className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none font-bold"
//             onChange={(e) => setFormData({ ...formData, password: e.target.value })}
//           />
          
//           {error && <p className="text-red-500 text-xs font-bold px-2">{error}</p>}

//           <button type="submit" className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-slate-900 transition-all shadow-lg shadow-blue-200">
//             {isLogin ? 'Sign In' : 'Create Account'}
//           </button>
//         </form>

//         <button 
//           onClick={() => setIsLogin(!isLogin)}
//           className="w-full mt-6 text-sm font-bold text-slate-400 hover:text-blue-600 transition-colors"
//         >
//           {isLogin ? "Don't have an account? Sign Up" : "Already a member? Login"}
//         </button>
//       </motion.div>
//     </div>
//   );
// };

// export default AuthModal;

import { useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuthStore } from '../store/useAuthStore';
import { XMarkIcon, EnvelopeIcon, LockClosedIcon, UserIcon } from '@heroicons/react/24/outline';

const AuthModal = ({ isOpen, onClose }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { setAuth } = useAuthStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Determine endpoint based on mode
    const endpoint = isLogin ? 'login' : 'register';
    
    try {
      const { data } = await axios.post(`${import.meta.env.VITE_API_URL}/api/users/${endpoint}`, formData);
      
      setAuth(data.user, data.token);
      onClose(); // Close modal on success
      setFormData({ name: '', email: '', password: '' });
    } catch (err) {
      alert(err.response?.data?.message || "Authentication Failed");
    } finally {
      setLoading(false);
    }
  };
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[200]"
          />
          
          {/* Modal Container */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-0 m-auto w-full max-w-lg h-fit z-[201] p-4"
          >
            <div className="bg-white rounded-[3rem] shadow-2xl border border-slate-100 overflow-hidden">
              <div className="p-8 md:p-12">
                <div className="flex justify-between items-center mb-10">
                  <h2 className="text-4xl font-black text-slate-900 tracking-tighter italic">
                    {isLogin ? 'Sign' : 'Join'} <span className="text-blue-600">Hub.</span>
                  </h2>
                  <button onClick={onClose} className="p-2 bg-slate-50 rounded-full hover:bg-red-50 hover:text-red-500 transition-colors">
                    <XMarkIcon className="h-6 w-6" />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {!isLogin && (
                    <div className="relative">
                      <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                      <input 
                        type="text" placeholder="Full Name" required
                        className="w-full pl-12 pr-6 py-4 bg-slate-50 rounded-2xl outline-none focus:ring-2 ring-blue-500 transition-all font-bold text-sm"
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                      />
                    </div>
                  )}

                  <div className="relative">
                    <EnvelopeIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <input 
                      type="email" placeholder="Email Address" required
                      className="w-full pl-12 pr-6 py-4 bg-slate-50 rounded-2xl outline-none focus:ring-2 ring-blue-500 transition-all font-bold text-sm"
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>

                  <div className="relative">
                    <LockClosedIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <input 
                      type="password" placeholder="Password" required
                      className="w-full pl-12 pr-6 py-4 bg-slate-50 rounded-2xl outline-none focus:ring-2 ring-blue-500 transition-all font-bold text-sm"
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                    />
                  </div>

                  <button 
                    disabled={loading}
                    className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-blue-600 transition-all shadow-xl shadow-blue-100 disabled:opacity-50"
                  >
                    {loading ? 'Processing...' : isLogin ? 'Authorize Entry' : 'Create Merchant Account'}
                  </button>
                </form>

                <div className="mt-8 text-center">
                  <button 
                    onClick={() => setIsLogin(!isLogin)}
                    className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-blue-600 transition-colors"
                  >
                    {isLogin ? "Need an account? Join Hub" : "Already a member? Sign In"}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default AuthModal;