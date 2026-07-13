import { motion } from 'framer-motion';
import { CreditCard, Wifi, QrCode, Check } from 'lucide-react';
import { fadeInUp, staggerContainer } from '../lib/animations';

const products = [
  {
    icon: CreditCard,
    iconBg: 'bg-gradient-to-br from-emerald-500 to-emerald-600',
    title: 'Digital Business Cards',
    description:
      'Create stunning digital profiles with all your contact info, social links, and portfolio. Share instantly with a single tap or click.',
    features: ['Custom domains', 'Multiple designs', 'Instant updates'],
  },
  {
    icon: Wifi,
    iconBg: 'bg-gradient-to-br from-cyan-500 to-cyan-600',
    title: 'Smart NFC Cards',
    description:
      'Premium physical cards embedded with NFC technology. Tap any smartphone to share your profile — no app needed for the recipient.',
    features: ['Tap to share', 'Premium materials', 'Custom printing'],
  },
  {
    icon: QrCode,
    iconBg: 'bg-gradient-to-br from-blue-500 to-blue-600',
    title: 'QR Code Sharing',
    description:
      'Generate dynamic QR codes that link to your always-updated profile. Perfect for events, presentations, and printed materials.',
    features: ['Dynamic codes', 'Scan analytics', 'Print-ready'],
  },
];

export default function ProductOverview() {
  return (
    <section id="overview" className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="text-center"
        >
          <span className="text-emerald-600 font-semibold text-sm tracking-wider uppercase">
            OUR PRODUCTS
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold text-slate-900 mt-3"
            style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
          >
            Everything You Need to Go Digital
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto mt-4">
            KlickCard combines digital profiles, NFC technology, and QR codes
            into one seamless networking solution.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16"
        >
          {products.map((product) => {
            const Icon = product.icon;
            return (
              <motion.div
                key={product.title}
                variants={fadeInUp}
                className="bg-white rounded-2xl p-8 card-shadow hover:card-shadow-hover hover:-translate-y-1 transition-all duration-300 border border-slate-100"
              >
                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-xl ${product.iconBg} flex items-center justify-center`}
                >
                  <Icon className="w-7 h-7 text-white" />
                </div>

                {/* Title & Description */}
                <h3 className="text-xl font-bold text-slate-900 mt-6">{product.title}</h3>
                <p className="text-slate-600 mt-3 leading-relaxed">{product.description}</p>

                {/* Features */}
                <ul className="mt-6 space-y-3">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <Check className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                      <span className="text-sm text-slate-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
