import { motion } from 'framer-motion';
import { RocketLaunchIcon, SparklesIcon } from '@heroicons/react/24/outline';

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden">
      {/* Abstract Background Accents */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[60%] bg-blue-100/50 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-[-5%] w-[30%] h-[50%] bg-indigo-50 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-600 mb-8"
        >
          <SparklesIcon className="h-4 w-4" />
          <span className="text-[10px] font-black uppercase tracking-[0.2em]">Future of Tech is Here</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-6xl md:text-8xl font-black text-slate-900 tracking-tighter leading-[0.9] mb-8"
        >
          EVOLVE YOUR <br /> 
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">
            DIGITAL LIFESTYLE.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl text-lg text-slate-500 font-medium leading-relaxed mb-10"
        >
          Explore our curated collection of over 60 next-gen gadgets. 
          From titanium-built smartphones to AI-powered workstations, 
          we bring the future to your doorstep.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <button 
            onClick={() => window.scrollTo({ top: 800, behavior: 'smooth' })}
            className="px-10 py-5 bg-slate-900 text-white rounded-[2rem] font-black uppercase tracking-widest text-xs hover:bg-blue-600 transition-all shadow-2xl shadow-slate-200"
          >
            Start Exploring
          </button>
          <div className="flex items-center gap-3 px-8 py-5 bg-white border border-slate-100 rounded-[2rem] font-black uppercase tracking-widest text-xs text-slate-400">
            <RocketLaunchIcon className="h-5 w-5 text-blue-500" />
            Fast Delivery
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;