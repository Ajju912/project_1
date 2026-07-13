import { motion } from 'framer-motion';
import {
  Share2,
  Wifi,
  QrCode,
  RefreshCw,
  BarChart3,
  Users,
  UserPlus,
  Palette,
} from 'lucide-react';
import { fadeInUp, staggerContainer } from '../lib/animations';

const features = [
  {
    icon: Share2,
    title: 'Instant Sharing',
    description:
      'Share your profile via link, NFC, QR code, or text message in seconds.',
  },
  {
    icon: Wifi,
    title: 'NFC Technology',
    description:
      'Tap your card on any smartphone to instantly share your contact details.',
  },
  {
    icon: QrCode,
    title: 'QR Code',
    description:
      'Generate dynamic QR codes that always link to your latest profile.',
  },
  {
    icon: RefreshCw,
    title: 'Unlimited Updates',
    description:
      'Change your info anytime. Your card always shows the latest details.',
  },
  {
    icon: BarChart3,
    title: 'Analytics Dashboard',
    description:
      'Track views, taps, and saves. Know who is engaging with your profile.',
  },
  {
    icon: Users,
    title: 'Team Management',
    description:
      "Manage your entire team's digital cards from one central dashboard.",
  },
  {
    icon: UserPlus,
    title: 'Lead Collection',
    description:
      'Capture contact information from people who view your card.',
  },
  {
    icon: Palette,
    title: 'Custom Branding',
    description:
      'Match your card design to your brand with custom colors, logos, and layouts.',
  },
];

export default function Features() {
  return (
    <section id="features" className="bg-slate-50 py-20 lg:py-28">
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
            FEATURES
          </span>
          <h2
            className="text-3xl md:text-4xl font-bold text-slate-900 mt-3"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Powerful Features for Modern Networking
          </h2>
          <p className="text-slate-600 mt-4 text-lg leading-relaxed">
            Everything you need to create, share, and manage your professional
            digital identity.
          </p>
        </motion.div>

        {/* Feature Cards Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                className="bg-white rounded-2xl p-6 card-shadow hover:card-shadow-hover hover:-translate-y-1 transition-all duration-300 group border border-slate-100"
                variants={fadeInUp}
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-50 group-hover:bg-gradient-primary group-hover:text-white text-emerald-600 transition-all duration-300 flex items-center justify-center">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-lg mt-4 text-slate-900">
                  {feature.title}
                </h3>
                <p className="text-slate-600 text-sm mt-2 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
