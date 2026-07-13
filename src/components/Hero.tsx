import { motion } from 'framer-motion';
import {
  ArrowRight,
  Play,
  User,
  Phone,
  Mail,
  Link2,
  Globe,
  Wifi,
  QrCode,
  BarChart3,
  Leaf,
} from 'lucide-react';
import { staggerContainer, fadeInUp, fadeIn } from '../lib/animations';

const stats = [
  { value: '10K+', label: 'Users' },
  { value: '50K+', label: 'Cards Shared' },
  { value: '99.9%', label: 'Uptime' },
];

const qrPattern = [
  [1, 1, 1, 0, 1],
  [1, 0, 1, 1, 0],
  [1, 1, 1, 0, 1],
  [0, 1, 0, 1, 1],
  [1, 0, 1, 1, 1],
];

export default function Hero() {
  return (
    <section id="hero" className="bg-gradient-hero min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div variants={fadeInUp}>
              <span className="inline-block bg-emerald-50 text-emerald-700 rounded-full px-4 py-2 text-sm font-medium">
                ✨ The Future of Networking
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              variants={fadeInUp}
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 mt-6 leading-tight"
              style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
            >
              Your Digital Business Card That Makes{' '}
              <span className="text-gradient">Every Connection</span> Count
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={fadeInUp}
              className="text-lg lg:text-xl text-slate-600 mt-6 max-w-xl mx-auto lg:mx-0"
            >
              Share your professional profile instantly with one smart link or
              NFC-enabled digital business card.
            </motion.p>

            {/* Buttons */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap gap-4 mt-8 justify-center lg:justify-start"
            >
              <button className="bg-gradient-primary text-white rounded-full px-8 py-4 font-semibold shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:shadow-emerald-500/30 transition-all inline-flex items-center gap-2">
                Get Started Free
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="border-2 border-slate-200 rounded-full px-8 py-4 font-semibold hover:border-emerald-500 transition-all inline-flex items-center gap-2">
                <Play className="w-5 h-5" />
                Watch Demo
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={fadeInUp}
              className="flex gap-8 mt-12 justify-center lg:justify-start"
            >
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
                  <div className="text-sm text-slate-500">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Side — Phone Mockup */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            className="relative flex justify-center"
          >
            {/* Phone */}
            <div className="w-[280px] h-[560px] rounded-[3rem] border-[8px] border-slate-800 bg-white overflow-hidden shadow-2xl animate-float">
              {/* Gradient Header */}
              <div className="bg-gradient-primary h-24 flex items-end justify-center pb-3">
                <div className="w-20 h-1 rounded-full bg-white/30" />
              </div>

              {/* Profile Content */}
              <div className="px-5 text-center">
                {/* Avatar */}
                <div className="w-16 h-16 rounded-full bg-gradient-primary mx-auto -mt-8 border-4 border-white flex items-center justify-center">
                  <User className="w-7 h-7 text-white" />
                </div>

                <h3 className="font-bold text-slate-900 mt-3">Alex Morgan</h3>
                <p className="text-xs text-slate-500 mt-0.5">Product Designer at TechCo</p>

                {/* Action Buttons */}
                <div className="flex justify-center gap-3 mt-4">
                  {[
                    { Icon: Phone, bg: 'bg-emerald-100 text-emerald-600' },
                    { Icon: Mail, bg: 'bg-cyan-100 text-cyan-600' },
                    { Icon: Link2, bg: 'bg-blue-100 text-blue-600' },
                    { Icon: Globe, bg: 'bg-purple-100 text-purple-600' },
                  ].map(({ Icon, bg }, i) => (
                    <div
                      key={i}
                      className={`w-10 h-10 rounded-full ${bg} flex items-center justify-center`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                  ))}
                </div>

                {/* QR Section */}
                <div className="mt-6 bg-slate-50 rounded-xl p-4">
                  <div className="inline-grid grid-cols-5 gap-1">
                    {qrPattern.flat().map((cell, i) => (
                      <div
                        key={i}
                        className={`w-3 h-3 rounded-sm ${
                          cell ? 'bg-slate-800' : 'bg-transparent'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-[10px] text-slate-400 mt-2">Scan to connect</p>
                </div>
              </div>
            </div>

            {/* Floating Badges */}
            <div className="absolute -top-4 -right-8 glass rounded-xl px-4 py-2 card-shadow animate-float-delayed flex items-center gap-2">
              <Wifi className="w-4 h-4 text-emerald-500" />
              <span className="text-xs font-medium text-slate-700">NFC Enabled</span>
            </div>
            <div className="absolute -bottom-4 -left-12 glass rounded-xl px-4 py-2 card-shadow animate-float-slow flex items-center gap-2">
              <QrCode className="w-4 h-4 text-cyan-500" />
              <span className="text-xs font-medium text-slate-700">QR Sharing</span>
            </div>
            <div className="absolute top-1/4 -left-16 glass rounded-xl px-4 py-2 card-shadow animate-float flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-blue-500" />
              <span className="text-xs font-medium text-slate-700">Analytics</span>
            </div>
            <div className="absolute bottom-1/4 -right-12 glass rounded-xl px-4 py-2 card-shadow animate-float-delayed flex items-center gap-2">
              <Leaf className="w-4 h-4 text-emerald-500" />
              <span className="text-xs font-medium text-slate-700">Eco-Friendly</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
