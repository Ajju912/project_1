
import { motion } from 'framer-motion';
import { ArrowRight, Calendar } from 'lucide-react';
import { fadeInUp, staggerContainer } from '../lib/animations';

const CTA = () => {
  return (
    <section className="bg-gradient-cta py-20 lg:py-28 relative overflow-hidden">
      {/* Decorative gradient circles */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="relative z-10 max-w-4xl mx-auto px-6 text-center"
      >
        <motion.h2
          variants={fadeInUp}
          className="text-3xl md:text-5xl font-bold text-white"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          Ready to Modernize Your Networking?
        </motion.h2>

        <motion.p
          variants={fadeInUp}
          className="text-lg text-slate-300 mt-6 max-w-2xl mx-auto"
        >
          Join thousands of professionals who have already made the switch to
          smarter, digital networking.
        </motion.p>

        <motion.div
          variants={fadeInUp}
          className="flex flex-col sm:flex-row items-center justify-center mt-10 gap-4"
        >
          <button className="bg-gradient-primary text-white rounded-full px-8 py-4 font-semibold hover:shadow-lg hover:shadow-emerald-500/25 transition-all inline-flex items-center gap-2">
            Create Your Card
            <ArrowRight className="w-5 h-5" />
          </button>
          <button className="border-2 border-white/20 text-white rounded-full px-8 py-4 font-semibold hover:bg-white/10 transition-all inline-flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Book a Demo
          </button>
        </motion.div>

        <motion.p
          variants={fadeInUp}
          className="text-sm text-slate-400 mt-8"
        >
          No credit card required · Free 14-day trial · Cancel anytime
        </motion.p>
      </motion.div>
    </section>
  );
};

export default CTA;
