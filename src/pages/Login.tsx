import { motion } from 'framer-motion';
import { Zap, ArrowLeft, Mail, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { fadeInUp, slideInLeft, slideInRight } from '../lib/animations';

const Login = () => {
  return (
    <div className="min-h-screen flex bg-slate-50 relative overflow-hidden">
      {/* Back button */}
      <div className="absolute top-8 left-8 z-20">
        <Link to="/" className="flex items-center gap-2 text-slate-600 hover:text-emerald-600 transition-colors bg-white/80 backdrop-blur-md px-4 py-2 rounded-full card-shadow-sm">
          <ArrowLeft className="w-4 h-4" />
          <span className="font-medium text-sm">Back to Home</span>
        </Link>
      </div>

      {/* Left side - Branding/Image (hidden on small screens) */}
      <motion.div 
        initial="hidden"
        animate="visible"
        variants={slideInLeft}
        className="hidden lg:flex w-1/2 bg-gradient-cta relative items-center justify-center p-12 overflow-hidden"
      >
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
        
        <div className="relative z-10 text-white max-w-lg">
          <Link to="/" className="flex items-center gap-2 text-3xl font-bold mb-12">
            <Zap className="w-8 h-8 text-emerald-400" />
            KlickCard
          </Link>
          <h1 className="text-4xl font-bold font-[var(--font-display)] leading-tight mb-6">
            Welcome back to the future of networking.
          </h1>
          <p className="text-lg text-slate-400 mb-8 leading-relaxed">
            Log in to manage your digital business cards, track analytics, and grow your professional network seamlessly.
          </p>
          
          <div className="flex gap-4 items-center p-4 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
            <div className="flex -space-x-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full bg-slate-800 border-2 border-slate-900 flex items-center justify-center text-xs font-bold text-slate-400">
                  U{i}
                </div>
              ))}
            </div>
            <p className="text-sm text-slate-300 font-medium">Join 10,000+ professionals</p>
          </div>
        </div>
      </motion.div>

      {/* Right side - Form */}
      <motion.div 
        initial="hidden"
        animate="visible"
        variants={slideInRight}
        className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12"
      >
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 text-2xl font-bold mb-10 justify-center">
            <Zap className="w-6 h-6 text-emerald-500" />
            KlickCard
          </div>

          <motion.div variants={fadeInUp}>
            <h2 className="text-3xl font-bold font-[var(--font-display)] text-slate-900 mb-2">Sign In</h2>
            <p className="text-slate-500 mb-8">Enter your credentials to access your account</p>

            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-slate-400" />
                  </div>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all bg-white"
                    placeholder="name@company.com"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label htmlFor="password" className="block text-sm font-medium text-slate-700">Password</label>
                  <a href="#" className="text-sm font-semibold text-emerald-600 hover:text-emerald-700 transition-colors">Forgot password?</a>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-slate-400" />
                  </div>
                  <input 
                    type="password" 
                    id="password" 
                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all bg-white"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div className="flex items-center mt-4">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-emerald-600 focus:ring-emerald-500 border-slate-300 rounded cursor-pointer"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-600 cursor-pointer">
                  Remember me
                </label>
              </div>

              <button 
                type="submit"
                className="w-full bg-gradient-primary text-white rounded-xl py-3.5 font-semibold shadow-md shadow-emerald-500/20 hover:shadow-lg hover:shadow-emerald-500/30 transition-all mt-6"
              >
                Sign In
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-slate-200 text-center">
              <p className="text-slate-600 text-sm">
                Don't have an account?{' '}
                <a href="#" className="font-semibold text-emerald-600 hover:text-emerald-700 transition-colors">
                  Sign up for free
                </a>
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
