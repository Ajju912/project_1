import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { fadeInUp, staggerContainer } from '../lib/animations';

interface PricingPlan {
  name: string;
  monthlyPrice: number;
  annualPrice: number;
  features: string[];
  cta: string;
  popular?: boolean;
}

const plans: PricingPlan[] = [
  {
    name: 'Starter',
    monthlyPrice: 0,
    annualPrice: 0,
    features: [
      '1 Digital Card',
      'Basic Templates',
      'QR Code Sharing',
      '100 Monthly Views',
      'Email Support',
    ],
    cta: 'Get Started',
  },
  {
    name: 'Professional',
    monthlyPrice: 12,
    annualPrice: 9,
    features: [
      '5 Digital Cards',
      'Premium Templates',
      'NFC Card Support',
      'QR Code Sharing',
      'Analytics Dashboard',
      'Custom Branding',
      'Priority Support',
    ],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    name: 'Enterprise',
    monthlyPrice: 39,
    annualPrice: 29,
    features: [
      'Unlimited Cards',
      'All Premium Features',
      'Team Management',
      'Lead Collection',
      'API Access',
      'Custom Domain',
      'Dedicated Account Manager',
      'SSO & Security',
    ],
    cta: 'Contact Sales',
  },
];

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <section id="pricing" className="bg-slate-50 py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-12"
        >
          <motion.span
            variants={fadeInUp}
            className="inline-block text-emerald-600 font-semibold text-sm tracking-widest uppercase mb-3"
          >
            PRICING
          </motion.span>
          <motion.h2
            variants={fadeInUp}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Simple, Transparent Pricing
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-lg text-slate-600 max-w-2xl mx-auto"
          >
            Start free and scale as you grow. No hidden fees, cancel anytime.
          </motion.p>

          {/* Billing toggle */}
          <motion.div
            variants={fadeInUp}
            className="flex items-center justify-center gap-3 mt-8"
          >
            <span
              className={`text-sm font-medium transition-colors ${
                !isAnnual ? 'text-slate-900' : 'text-slate-500'
              }`}
            >
              Monthly
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className={`relative w-14 h-7 rounded-full transition-colors duration-300 ${
                isAnnual ? 'bg-emerald-500' : 'bg-slate-300'
              }`}
              aria-label="Toggle billing period"
            >
              <span
                className={`absolute top-0.5 left-0.5 w-6 h-6 bg-white rounded-full shadow transition-transform duration-300 ${
                  isAnnual ? 'translate-x-7' : 'translate-x-0'
                }`}
              />
            </button>
            <span
              className={`text-sm font-medium transition-colors ${
                isAnnual ? 'text-slate-900' : 'text-slate-500'
              }`}
            >
              Annual
            </span>
            {isAnnual && (
              <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                Save 20%
              </span>
            )}
          </motion.div>
        </motion.div>

        {/* Pricing cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 max-w-5xl mx-auto items-start"
        >
          {plans.map((plan) => {
            const price = isAnnual ? plan.annualPrice : plan.monthlyPrice;

            return (
              <motion.div
                key={plan.name}
                variants={fadeInUp}
                className={`bg-white rounded-2xl p-8 card-shadow border relative ${
                  plan.popular
                    ? 'ring-2 ring-emerald-500 border-emerald-200 lg:scale-105'
                    : 'border-slate-100'
                }`}
              >
                {/* Most Popular badge */}
                {plan.popular && (
                  <span className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-primary text-white text-sm px-4 py-1 rounded-full font-medium whitespace-nowrap">
                    Most Popular
                  </span>
                )}

                {/* Plan name */}
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  {plan.name}
                </h3>

                {/* Price */}
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-5xl font-bold text-slate-900">
                    ${price}
                  </span>
                  <span className="text-sm text-slate-500">/month</span>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                      <span className="text-slate-600 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA button */}
                <button
                  className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 ${
                    plan.popular
                      ? 'bg-gradient-primary text-white hover:shadow-lg hover:shadow-emerald-500/25 hover:-translate-y-0.5'
                      : 'border-2 border-emerald-500 text-emerald-600 hover:bg-emerald-50'
                  }`}
                >
                  {plan.cta}
                </button>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
