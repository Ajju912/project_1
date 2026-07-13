import { motion } from 'framer-motion';
import { UserCircle, Paintbrush, Share2, TrendingUp } from 'lucide-react';
import { fadeInUp, staggerContainer } from '../lib/animations';

const steps = [
  {
    icon: UserCircle,
    title: 'Create Profile',
    description:
      'Sign up and build your digital profile with your contact details, bio, and social links.',
  },
  {
    icon: Paintbrush,
    title: 'Customize Card',
    description:
      'Choose from premium templates and customize colors, layout, and branding to match your style.',
  },
  {
    icon: Share2,
    title: 'Share via NFC or QR',
    description:
      'Share your card by tapping phones, scanning QR codes, or sending your personal link.',
  },
  {
    icon: TrendingUp,
    title: 'Grow Your Network',
    description:
      'Track engagement, collect leads, and build meaningful professional connections.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <span className="text-sm font-semibold uppercase tracking-wider text-emerald-600">
            HOW IT WORKS
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold text-slate-900 mt-3"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Get Started in Minutes
          </h2>
          <p className="text-slate-600 mt-4 text-lg leading-relaxed">
            Four simple steps to revolutionize your networking experience.
          </p>
        </motion.div>

        {/* Steps Timeline */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-16"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                className="relative text-center"
                variants={fadeInUp}
              >
                {/* Step Number with Connecting Line */}
                <div className="flex items-center justify-center relative">
                  <div className="w-8 h-8 rounded-full bg-gradient-primary text-white text-sm font-bold flex items-center justify-center z-10">
                    {index + 1}
                  </div>

                  {/* Connecting dashed line — visible on md+ for steps 1-3 */}
                  {index < steps.length - 1 && (
                    <div className="hidden md:block absolute left-[calc(50%+20px)] top-1/2 -translate-y-1/2 w-[calc(100%-40px+2rem)] border-t-2 border-dashed border-emerald-200" />
                  )}
                </div>

                {/* Icon */}
                <div className="w-16 h-16 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 mx-auto mt-6">
                  <Icon className="w-8 h-8" />
                </div>

                {/* Content */}
                <h3 className="font-semibold text-lg mt-4 text-slate-900">
                  {step.title}
                </h3>
                <p className="text-slate-600 text-sm mt-2 leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
