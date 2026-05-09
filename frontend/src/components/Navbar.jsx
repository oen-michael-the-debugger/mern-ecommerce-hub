/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable no-unused-vars */
// /* eslint-disable react-hooks/set-state-in-effect */
// import { useState, useEffect } from 'react';
// import { Link, useNavigate, useLocation } from 'react-router-dom';
// import { motion, AnimatePresence } from 'framer-motion';
// import { useAuthStore } from '../store/useAuthStore';
// import { useCartStore } from '../store/useCartStore';
// import { 
//   ShoppingBagIcon, 
//   Bars3BottomRightIcon, 
//   XMarkIcon,
//   ChevronDownIcon,
//   ChartBarIcon,
//   PlusIcon,
//   UserCircleIcon,
//   ArrowRightOnRectangleIcon,
//   HomeIcon
// } from '@heroicons/react/24/outline';

// const Navbar = () => {
//   const { user, logout } = useAuthStore();
//   const { toggleCart, cartItems } = useCartStore();
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);
//   const navigate = useNavigate();
//   const location = useLocation();

//   // Close menus on route change
//   useEffect(() => {
//     setIsMobileMenuOpen(false);
//     setIsDropdownOpen(false);
//   }, [location]);

//   const handleLogout = () => {
//     logout();
//     navigate('/login');
//   };

//   return (
//     <>
//       <nav className="fixed top-0 left-0 right-0 z-[100] px-4 py-4 md:px-8 md:py-6">
//         <div className="max-w-7xl mx-auto bg-white/90 backdrop-blur-xl border border-slate-200/50 shadow-xl shadow-slate-200/20 rounded-[2rem] px-6 py-3 flex justify-between items-center">
          
//           {/* LOGO */}
//           <Link to="/" className="flex items-center gap-2 group">
//             <div className="h-10 w-10 bg-slate-900 group-hover:bg-blue-600 rounded-2xl flex items-center justify-center transition-colors duration-500 shadow-lg shadow-slate-200">
//               <span className="text-white font-black text-xl italic tracking-tighter">E</span>
//             </div>
//             <span className="text-xl font-black tracking-tighter text-slate-900 uppercase hidden sm:block">
//               Electro<span className="text-blue-600 italic">Hub</span>
//             </span>
//           </Link>

//           {/* DESKTOP NAV */}
//           <div className="hidden md:flex items-center gap-10">
//             <Link to="/" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 hover:text-blue-600 transition-colors">
//               Explore
//             </Link>

//             {user ? (
//               <div className="relative">
//                 <button 
//                   onClick={() => setIsDropdownOpen(!isDropdownOpen)}
//                   className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 hover:text-blue-600 transition-all"
//                 >
//                   Dashboard Hub
//                   <ChevronDownIcon className={`h-3 w-3 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
//                 </button>

//                 {/* DROPDOWN MENU */}
//                 <AnimatePresence>
//                   {isDropdownOpen && (
//                     <motion.div 
//                       initial={{ opacity: 0, y: 10, scale: 0.95 }}
//                       animate={{ opacity: 1, y: 0, scale: 1 }}
//                       exit={{ opacity: 0, y: 10, scale: 0.95 }}
//                       className="absolute top-full right-0 mt-4 w-64 bg-white border border-slate-100 rounded-[2rem] shadow-2xl p-4 origin-top-right z-[110]"
//                     >
//                       <div className="space-y-1">
//                         <Link to="/dashboard" className="flex items-center gap-3 p-4 hover:bg-slate-50 rounded-2xl transition-colors group">
//                           <UserCircleIcon className="h-5 w-5 text-slate-400 group-hover:text-blue-600" />
//                           <span className="text-[10px] font-black uppercase tracking-widest text-slate-600">My Purchases</span>
//                         </Link>
//                         <div className="h-px bg-slate-50 mx-4 my-2" />
//                         <Link to="/vendor-analytics" className="flex items-center gap-3 p-4 hover:bg-slate-50 rounded-2xl transition-colors group">
//                           <ChartBarIcon className="h-5 w-5 text-slate-400 group-hover:text-blue-600" />
//                           <span className="text-[10px] font-black uppercase tracking-widest text-slate-600">Store Analytics</span>
//                         </Link>
//                         <Link to="/seller-hub" className="flex items-center gap-3 p-4 hover:bg-slate-50 rounded-2xl transition-colors group">
//                           <PlusIcon className="h-5 w-5 text-slate-400 group-hover:text-blue-600" />
//                           <span className="text-[10px] font-black uppercase tracking-widest text-slate-600">Manage Stock</span>
//                         </Link>
//                       </div>
//                     </motion.div>
//                   )}
//                 </AnimatePresence>
//               </div>
//             ) : (
//               <Link to="/login" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Sign In</Link>
//             )}
//           </div>

//           {/* RIGHT ACTIONS */}
//           <div className="flex items-center gap-2">
//             <button 
//               onClick={toggleCart}
//               className="relative h-12 w-12 flex items-center justify-center bg-slate-50 rounded-2xl hover:bg-slate-900 hover:text-white transition-all group"
//             >
//               <ShoppingBagIcon className="h-5 w-5 group-hover:scale-110 transition-transform" />
//               {cartItems.length > 0 && (
//                 <span className="absolute -top-1 -right-1 h-5 w-5 bg-blue-600 text-white text-[10px] font-black rounded-full flex items-center justify-center border-2 border-white">
//                   {cartItems.length}
//                 </span>
//               )}
//             </button>

//             {/* MOBILE MENU TOGGLE */}
//             <button 
//               onClick={() => setIsMobileMenuOpen(true)}
//               className="md:hidden h-12 w-12 flex items-center justify-center bg-slate-900 text-white rounded-2xl"
//             >
//               <Bars3BottomRightIcon className="h-6 w-6" />
//             </button>

//             {user && (
//               <button 
//                 onClick={handleLogout}
//                 className="hidden md:flex h-12 w-12 items-center justify-center bg-red-50 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all ml-2"
//               >
//                 <ArrowRightOnRectangleIcon className="h-5 w-5" />
//               </button>
//             )}
//           </div>
//         </div>
//       </nav>

//       {/* MOBILE DRAWER */}
//       <AnimatePresence>
//         {isMobileMenuOpen && (
//           <>
//             <motion.div 
//               initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
//               onClick={() => setIsMobileMenuOpen(false)}
//               className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[150]"
//             />
//             <motion.div 
//               initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
//               transition={{ type: 'spring', damping: 25, stiffness: 200 }}
//               className="fixed right-0 top-0 h-full w-[80%] max-w-sm bg-white z-[160] p-8 shadow-2xl flex flex-col"
//             >
//               <div className="flex justify-between items-center mb-12">
//                 <span className="font-black italic text-xl">EH.</span>
//                 <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 bg-slate-50 rounded-xl">
//                   <XMarkIcon className="h-6 w-6" />
//                 </button>
//               </div>

//               <div className="flex-1 space-y-8">
//                 <MobileNavLink to="/" icon={<HomeIcon className="h-5 w-5" />} label="Marketplace" />
                
//                 {user ? (
//                   <>
//                     <div className="h-px bg-slate-100 w-10" />
//                     <MobileNavLink to="/dashboard" icon={<UserCircleIcon className="h-5 w-5" />} label="Orders" />
//                     <MobileNavLink to="/vendor-analytics" icon={<ChartBarIcon className="h-5 w-5" />} label="Analytics" />
//                     <MobileNavLink to="/seller-hub" icon={<PlusIcon className="h-5 w-5" />} label="Inventory" />
//                   </>
//                 ) : (
//                   <MobileNavLink to="/login" icon={<UserCircleIcon className="h-5 w-5" />} label="Sign In" />
//                 )}
//               </div>

//               {user && (
//                 <button 
//                   onClick={handleLogout}
//                   className="mt-auto flex items-center justify-center gap-3 w-full py-5 bg-red-50 text-red-600 rounded-[2rem] font-black uppercase text-[10px] tracking-widest"
//                 >
//                   <ArrowRightOnRectangleIcon className="h-4 w-4" /> Sign Out
//                 </button>
//               )}
//             </motion.div>
//           </>
//         )}
//       </AnimatePresence>
//     </>
//   );
// };

// // Sub-component for Mobile Navigation Links
// const MobileNavLink = ({ to, icon, label }) => (
//   <Link to={to} className="flex items-center gap-4 group">
//     <div className="h-10 w-10 flex items-center justify-center bg-slate-50 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-all">
//       {icon}
//     </div>
//     <span className="font-black text-slate-900 uppercase text-xs tracking-widest">{label}</span>
//   </Link>
// );

// export default Navbar;

import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuthStore } from '../store/useAuthStore';
import { useCartStore } from '../store/useCartStore';
import AuthModal from './AuthModal';
import { 
  ShoppingBagIcon, 
  Bars3BottomRightIcon, 
  XMarkIcon,
  ChevronDownIcon,
  ChartBarIcon,
  PlusIcon,
  UserCircleIcon,
  ArrowRightOnRectangleIcon,
  HomeIcon,
  CubeIcon // Changed from ShoppingBoxIcon to CubeIcon
} from '@heroicons/react/24/outline';

const Navbar = () => {
  const { user, logout } = useAuthStore();
  const { toggleCart, cartItems } = useCartStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsDropdownOpen(false);
  }, [location]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-[100] px-4 py-4 md:px-8 md:py-6">
        <div className="max-w-7xl mx-auto bg-white/90 backdrop-blur-2xl border border-slate-200/60 shadow-2xl shadow-slate-200/30 rounded-[2.5rem] px-6 py-3 flex justify-between items-center">
          
          {/* BRAND LOGO */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="h-10 w-10 bg-slate-900 group-hover:bg-blue-600 rounded-2xl flex items-center justify-center transition-all duration-500 shadow-lg shadow-slate-200">
              <span className="text-white font-black text-xl italic">E</span>
            </div>
            <span className="text-xl font-black tracking-tighter text-slate-900 uppercase hidden sm:block">
              Electro<span className="text-blue-600 italic">Hub</span>
            </span>
          </Link>

          {/* DESKTOP CENTER NAVIGATION */}
          <div className="hidden md:flex items-center gap-10">
            <Link to="/" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 hover:text-blue-600 transition-colors">
              All Products
            </Link>
            <Link to="/explore-stores" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 hover:text-blue-600 transition-colors">
              Stores
            </Link>

            {user ? (
              <div className="relative">
                <button 
                  onMouseEnter={() => setIsDropdownOpen(true)}
                  className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 hover:text-blue-600 transition-all"
                >
                  Dashboard Hub
                  <ChevronDownIcon className={`h-3 w-3 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* DASHBOARD DROPDOWN */}
                <AnimatePresence>
                  {isDropdownOpen && (
                    <motion.div 
                      onMouseLeave={() => setIsDropdownOpen(false)}
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute top-full right-0 mt-4 w-64 bg-white border border-slate-100 rounded-[2.5rem] shadow-2xl p-4 z-[110]"
                    >
                      <div className="space-y-1">
                        <DropdownLink to="/dashboard" icon={<UserCircleIcon className="h-5 w-5" />} label="Order History" />
                        <div className="h-px bg-slate-50 mx-4 my-2" />
                        <DropdownLink to="/vendor-analytics" icon={<ChartBarIcon className="h-5 w-5" />} label="Store Revenue" />
                        <DropdownLink to="/seller-hub" icon={<PlusIcon className="h-5 w-5" />} label="Manage Inventory" />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <button 
                onClick={() => setIsAuthModalOpen(true)}
                className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 hover:text-blue-600"
              >
                Sign In
              </button>
            )}
          </div>

          {/* ACTION BUTTONS */}
          <div className="flex items-center gap-2">
            <button 
              onClick={toggleCart}
              className="relative h-12 w-12 flex items-center justify-center bg-slate-50 rounded-2xl hover:bg-slate-900 hover:text-white transition-all group"
            >
              <ShoppingBagIcon className="h-5 w-5 group-hover:scale-110 transition-transform" />
              {cartItems.length > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 bg-blue-600 text-white text-[10px] font-black rounded-full flex items-center justify-center border-2 border-white">
                  {cartItems.length}
                </span>
              )}
            </button>

            {user ? (
              <button 
                onClick={handleLogout}
                className="hidden md:flex h-12 w-12 items-center justify-center bg-red-50 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all ml-2"
              >
                <ArrowRightOnRectangleIcon className="h-5 w-5" />
              </button>
            ) : (
              <button 
                onClick={() => setIsAuthModalOpen(true)}
                className="hidden md:block px-6 py-3 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-slate-200 hover:bg-blue-600 transition-all"
              >
                Join Hub
              </button>
            )}

            {/* MOBILE TOGGLE */}
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden h-12 w-12 flex items-center justify-center bg-slate-900 text-white rounded-2xl"
            >
              <Bars3BottomRightIcon className="h-6 w-6" />
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[150]"
            />
            <motion.div 
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              className="fixed right-0 top-0 h-full w-[80%] max-w-sm bg-white z-[160] p-8 shadow-2xl flex flex-col"
            >
              <div className="flex justify-between items-center mb-12">
                <span className="font-black italic text-xl">EH.</span>
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 bg-slate-50 rounded-xl">
                  <XMarkIcon className="h-6 w-6" />
                </button>
              </div>

              <div className="flex-1 space-y-6">
                <MobileLink to="/" label="Marketplace" icon={<HomeIcon className="h-5 w-5"/>} />
                {user ? (
                  <>
                    <div className="pt-4 border-t border-slate-100" />
                    <MobileLink to="/dashboard" label="Order History" icon={<UserCircleIcon className="h-5 w-5"/>} />
                    <MobileLink to="/vendor-analytics" label="Revenue Stats" icon={<ChartBarIcon className="h-5 w-5"/>} />
                    <MobileLink to="/seller-hub" label="Inventory Management" icon={<PlusIcon className="h-5 w-5"/>} />
                  </>
                ) : (
                  <button onClick={() => { setIsAuthModalOpen(true); setIsMobileMenuOpen(false); }} className="flex items-center gap-4 w-full p-4 bg-slate-50 rounded-2xl font-black uppercase text-[10px] tracking-widest text-slate-600">
                    <UserCircleIcon className="h-5 w-5" /> Sign In
                  </button>
                )}
              </div>

              {user && (
                <button onClick={handleLogout} className="mt-auto flex items-center justify-center gap-3 w-full py-5 bg-red-50 text-red-600 rounded-[2rem] font-black uppercase text-[10px] tracking-widest">
                   Sign Out
                </button>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </>
  );
};

// HELPER COMPONENTS
const DropdownLink = ({ to, icon, label }) => (
  <Link to={to} className="flex items-center gap-3 p-4 hover:bg-slate-50 rounded-2xl transition-colors group">
    <div className="text-slate-400 group-hover:text-blue-600 transition-colors">{icon}</div>
    <span className="text-[10px] font-black uppercase tracking-widest text-slate-600">{label}</span>
  </Link>
);

const MobileLink = ({ to, icon, label }) => (
  <Link to={to} className="flex items-center gap-4 p-4 hover:bg-slate-50 rounded-2xl transition-all">
    <div className="h-10 w-10 flex items-center justify-center bg-slate-50 rounded-xl text-slate-400">{icon}</div>
    <span className="font-black text-slate-900 uppercase text-xs tracking-widest">{label}</span>
  </Link>
);

export default Navbar;