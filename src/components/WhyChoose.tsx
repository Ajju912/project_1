import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Mail,
  Phone,
  Globe,
  Link2,
} from 'lucide-react';
import {
  fadeInUp,
  staggerContainer,
  slideInLeft,
  slideInRight,
} from '../lib/animations';

const benefits = [
  {
    title: 'No App Required',
    description:
      "Recipients don't need to download anything. Your card works in any mobile browser.",
  },
  {
    title: 'Update Anytime',
    description:
      'Changed jobs or got a new number? Update your card instantly — no reprinting needed.',
  },
  {
    title: 'Environment Friendly',
    description:
      'Save thousands of paper cards from the landfill. One digital card replaces them all.',
  },
  {
    title: 'Works on All Devices',
    description:
      'Compatible with every smartphone, tablet, and computer. iOS, Android, and desktop.',
  },
  {
    title: 'Professional Branding',
    description:
      'Custom designs that match your brand identity and leave a lasting impression.',
  },
  {
    title: 'Secure & Private',
    description:
      'Enterprise-grade security. You control who sees your information and when.',
  },
];

export default function WhyChoose() {
  return (
    <section id="why-choose" className="bg-slate-50 py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — Card Mockup Illustration */}
          <motion.div
            className="relative flex items-center justify-center"
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {/* Decorative blur circles */}
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-emerald-200/30 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-cyan-200/30 rounded-full blur-3xl" />

            <div className="relative">
              {/* Back card */}
              <div className="absolute -rotate-6 translate-x-6 -translate-y-4 w-72 h-44 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-500 text-white p-6 shadow-2xl">
                <div className="text-sm font-bold tracking-wide opacity-80">
                  KlickCard
                </div>
                <div className="mt-6">
                  <p className="text-lg font-semibold">Alex Rivera</p>
                  <p className="text-sm opacity-80">CTO & Co-Founder</p>
                </div>
                <div className="flex gap-3 mt-4">
                  <Mail className="w-4 h-4 opacity-60" />
                  <Phone className="w-4 h-4 opacity-60" />
                  <Globe className="w-4 h-4 opacity-60" />
                  <Link2 className="w-4 h-4 opacity-60" />
                </div>
              </div>

              {/* Front card */}
              <div className="relative z-10 w-72 h-44 rounded-2xl bg-gradient-primary text-white p-6 card-shadow">
                <div className="text-sm font-bold tracking-wide opacity-90">
                  KlickCard
                </div>
                <div className="mt-6">
                  <p className="text-lg font-semibold">Sarah Chen</p>
                  <p className="text-sm opacity-80">CEO &amp; Founder</p>
                </div>
                <div className="flex gap-3 mt-4">
                  <Mail className="w-4 h-4 opacity-70" />
                  <Phone className="w-4 h-4 opacity-70" />
                  <Globe className="w-4 h-4 opacity-70" />
                  <Link2 className="w-4 h-4 opacity-70" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right — Benefits */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            <span className="text-sm font-semibold uppercase tracking-wider text-emerald-600">
              WHY KLICKCARD
            </span>
            <h2
              className="text-3xl md:text-4xl font-bold text-slate-900 mt-3"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              The Smarter Way to Network
            </h2>
            <p className="text-slate-600 mt-4 text-lg leading-relaxed">
              KlickCard replaces outdated paper business cards with a powerful
              digital alternative. Share your professional identity instantly,
              update your details in real time, and make every connection count.
            </p>

            {/* Benefits List */}
            <motion.div
              className="mt-8 space-y-2"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
            >
              {benefits.map((benefit) => (
                <motion.div
                  key={benefit.title}
                  className="flex gap-4 p-4 rounded-xl hover:bg-white hover:card-shadow transition-all duration-300"
                  variants={fadeInUp}
                >
                  <div className="mt-0.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                  </div>
                  <div>
                    <h4 className="font-medium text-slate-900">
                      {benefit.title}
                    </h4>
                    <p className="text-sm text-slate-600 mt-0.5">
                      {benefit.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
