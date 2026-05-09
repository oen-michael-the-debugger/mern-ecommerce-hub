/* eslint-disable no-unused-vars */
import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import {
  ArrowRightIcon,
  ArrowLeftIcon,
  ChatBubbleLeftRightIcon,
  GlobeAltIcon,
  UserGroupIcon,
  BoltIcon,
  SparklesIcon,
  ChevronLeftIcon,
  ChevronRightIcon
} from '@heroicons/react/24/outline';

const testimonials = [
  { id: 1, name: "Alex Rivera", role: "UI Designer", text: "The quality of gear here is unmatched. My MacBook arrived in perfect condition.", avatar: "https://i.pravatar.cc/150?u=alex" },
  { id: 2, name: "Sarah Chen", role: "Software Engineer", text: "Fast shipping and the merchant dashboard is so easy to use as a seller.", avatar: "https://i.pravatar.cc/150?u=sarah" },
  { id: 3, name: "James Wilson", role: "Producer", text: "Found rare studio monitors here that were sold out everywhere else. 10/10.", avatar: "https://i.pravatar.cc/150?u=james" },
  { id: 4, name: "Elena Rodriguez", role: "Digital Artist", text: "The interface is beautiful. It makes shopping for tech actually enjoyable.", avatar: "https://i.pravatar.cc/150?u=elena" },
  { id: 5, name: "Marcus Thorne", role: "Tech Reviewer", text: "ElectroHub is my go-to for checking the latest market prices for GPUs.", avatar: "https://i.pravatar.cc/150?u=marcus" },
];

const LandingPage = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/api/products`);
        setFeaturedProducts(data.slice(0, 4));
      } catch (err) {
        console.error("Failed to fetch featured gear", err);
      }
    };
    fetchFeatured();
  }, []);

  // Automatic Testimonial Slider Logic

  const handleNext = () => setIndex((prev) => (prev + 1) % testimonials.length);
  const handlePrev = () => setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [index]);

  return (
    <div className="pt-20 bg-white">

      {/* 1. HERO SECTION */}
      <section className="px-6 py-24 md:py-32">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-[10px] font-black uppercase tracking-[0.3em] mb-8">
              <SparklesIcon className="h-4 w-4" /> 2026 Next-Gen Tech Store
            </div>
            <h1 className="text-6xl md:text-9xl font-black text-slate-900 tracking-tighter mb-8 italic leading-none">
              Future <span className="text-slate-300 italic underline decoration-blue-600/20">Now.</span>
            </h1>
            <p className="max-w-2xl mx-auto text-slate-500 font-medium text-lg md:text-xl mb-12 leading-relaxed">
              The premier marketplace for elite hardware. Buy, sell, and upgrade your digital ecosystem with verified performance gear.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/marketplace" className="w-full sm:w-auto px-12 py-6 bg-slate-900 text-white rounded-[2rem] font-black uppercase text-xs tracking-[0.2em] hover:bg-blue-600 transition-all shadow-2xl shadow-blue-100 flex items-center justify-center gap-3 group">
                Explore Shop <ArrowRightIcon className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. STATS BAR */}
      <section className="py-20 px-6 border-y border-slate-50">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-12">
          <StatBox icon={<UserGroupIcon className="h-5 w-5" />} value="50K+" label="Global Users" />
          <StatBox icon={<GlobeAltIcon className="h-5 w-5" />} value="120+" label="Verified Vendors" />
          <StatBox icon={<BoltIcon className="h-5 w-5" />} value="24h" label="Instant Logistics" />
          <StatBox icon={<ChatBubbleLeftRightIcon className="h-5 w-5" />} value="99%" label="Success Rate" />
        </div>
      </section>

      {/* 3. FEATURED PREVIEW GRID */}
      <section className="px-6 py-32 bg-slate-50 rounded-[5rem] my-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-16 px-4">
            <div>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter italic uppercase">Featured Gear.</h2>
              <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mt-3">Elite selections for this week</p>
            </div>
            <Link to="/marketplace" className="hidden sm:flex items-center gap-2 text-blue-600 font-black uppercase text-[10px] tracking-[0.2em] group">
              View Collection <ArrowRightIcon className="h-4 w-4 group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. TESTIMONIALS SLIDER - Industry Standard Manual Controls */}
      <section className="py-32 px-6 bg-slate-900 text-white relative overflow-hidden">
        {/* Ambient background glow */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-1/4 h-full bg-slate-100/5 blur-[100px] rounded-full pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <span className="text-blue-500 font-black uppercase text-[10px] tracking-[0.5em] block">Verified User Reviews</span>
          </div>

          <div className="relative flex items-center">
            {/* Manual Slider Buttons - Styled for Dark UI */}
            <button
              onClick={handlePrev}
              className="hidden lg:flex absolute -left-12 xl:-left-20 z-20 h-14 w-14 items-center justify-center rounded-full bg-white/5 border border-white/10 text-white backdrop-blur-xl hover:bg-blue-600 hover:border-blue-600 transition-all group shadow-2xl"
            >
              <ChevronLeftIcon className="h-6 w-6 group-hover:-translate-x-1 transition-transform" />
            </button>

            <div className="w-full min-h-[350px] flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95, x: 20 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 1.05, x: -20 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="max-w-4xl text-center px-6"
                >
                  <p className="text-2xl md:text-5xl font-black tracking-tight italic leading-tight text-slate-100 mb-12">
                    "{testimonials[index].text}"
                  </p>
                  <div className="flex items-center justify-center gap-5">
                    <div className="relative">
                      <img src={testimonials[index].avatar} className="w-16 h-16 rounded-2xl object-cover grayscale group-hover:grayscale-0 transition-all border-2 border-white/10" alt="Client" />
                      <div className="absolute -bottom-2 -right-2 bg-blue-600 p-1 rounded-lg">
                        <SparklesIcon className="h-3 w-3 text-white" />
                      </div>
                    </div>
                    <div className="text-left">
                      <p className="text-white font-black uppercase text-sm tracking-widest">{testimonials[index].name}</p>
                      <p className="text-blue-500 font-bold text-[10px] uppercase tracking-widest mt-1">{testimonials[index].role}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              onClick={handleNext}
              className="hidden lg:flex absolute -right-12 xl:-right-20 z-20 h-14 w-14 items-center justify-center rounded-full bg-white/5 border border-white/10 text-white backdrop-blur-xl hover:bg-blue-600 hover:border-blue-600 transition-all group shadow-2xl"
            >
              <ChevronRightIcon className="h-6 w-6 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Progress Indicators & Mobile Controls */}
          <div className="flex flex-col items-center gap-8 mt-12">
            <div className="flex justify-center gap-3">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`h-1.5 transition-all duration-700 rounded-full ${i === index ? 'w-12 bg-blue-600' : 'w-3 bg-slate-700 hover:bg-slate-500'}`}
                />
              ))}
            </div>

            {/* Mobile-only Manual Buttons */}
            <div className="flex lg:hidden gap-4">
              <button onClick={handlePrev} className="p-4 bg-white/5 border border-white/10 rounded-2xl text-white active:bg-blue-600 transition-all">
                <ChevronLeftIcon className="h-5 w-5" />
              </button>
              <button onClick={handleNext} className="p-4 bg-white/5 border border-white/10 rounded-2xl text-white active:bg-blue-600 transition-all">
                <ChevronRightIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FOOTER CALL TO ACTION */}
      <section className="py-32 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter italic mb-10 leading-none uppercase">
            Ready to <span className="text-blue-600">Join</span> the Hub?
          </h2>
          <Link to="/marketplace" className="inline-flex items-center gap-4 px-14 py-7 bg-slate-900 text-white rounded-[2.5rem] font-black uppercase text-xs tracking-[0.2em] hover:bg-blue-600 transition-all shadow-3xl shadow-blue-100 hover:scale-105 active:scale-95">
            Launch Marketplace <ArrowRightIcon className="h-5 w-5" />
          </Link>
          <p className="mt-8 text-slate-400 font-bold text-[10px] uppercase tracking-widest italic">Free shipping on your first order • 24/7 Support</p>
        </div>
      </section>
    </div>
  );
};

const StatBox = ({ icon, value, label }) => (
  <motion.div
    whileInView={{ opacity: 1, y: 0 }}
    initial={{ opacity: 0, y: 20 }}
    viewport={{ once: true }}
    className="text-center group"
  >
    <div className="w-12 h-12 bg-slate-50 text-slate-900 rounded-2xl flex items-center justify-center mx-auto mb-5 border border-slate-100 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-500">
      {icon}
    </div>
    <h3 className="text-4xl font-black text-slate-900 tracking-tighter mb-1">{value}</h3>
    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">{label}</p>
  </motion.div>
);

export default LandingPage;