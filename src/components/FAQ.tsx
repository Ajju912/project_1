import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { fadeInUp, staggerContainer } from '../lib/animations';

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: 'What is KlickCard?',
    answer:
      'KlickCard is a digital business card platform that lets you create, customize, and share your professional profile instantly. Instead of paper cards, you share a smart link, QR code, or NFC-enabled card that recipients can save directly to their phone contacts.',
  },
  {
    question: 'How does NFC sharing work?',
    answer:
      "Our NFC-enabled cards contain a small chip that communicates with smartphones when tapped. Simply hold your KlickCard near someone's phone, and your profile opens automatically in their browser. No app download required for the recipient — it works with any modern smartphone.",
  },
  {
    question: 'Can I update my card after creating it?',
    answer:
      'Absolutely! One of the biggest advantages of KlickCard over traditional business cards is that you can update your information anytime. Changed your phone number, job title, or company? Just update your profile and all existing cards automatically reflect the changes.',
  },
  {
    question: 'Is KlickCard compatible with all phones?',
    answer:
      "Yes! Your digital profile works on any device with a web browser — iPhone, Android, tablets, and desktops. For NFC sharing, the recipient's phone needs NFC capability, which is standard on most modern smartphones manufactured after 2018.",
  },
  {
    question: 'What analytics can I track?',
    answer:
      "KlickCard's analytics dashboard shows you profile views, QR code scans, NFC taps, link clicks, and contact saves. You can see when and where people are engaging with your card, helping you measure the ROI of your networking efforts.",
  },
  {
    question: 'Is there a free plan available?',
    answer:
      "Yes! Our Starter plan is completely free and includes one digital card, basic templates, QR code sharing, and up to 100 monthly views. It's a great way to experience KlickCard before upgrading to access premium features like NFC support, analytics, and team management.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="bg-white py-20 lg:py-28">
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
            FAQ
          </motion.span>
          <motion.h2
            variants={fadeInUp}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Frequently Asked Questions
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-lg text-slate-600 max-w-2xl mx-auto"
          >
            Got questions? We&apos;ve got answers. If you can&apos;t find what
            you&apos;re looking for, reach out to our support team.
          </motion.p>
        </motion.div>

        {/* Accordion */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="max-w-3xl mx-auto mt-12"
        >
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="border border-slate-200 rounded-xl mb-3 overflow-hidden"
            >
              {/* Question button */}
              <button
                onClick={() => toggleItem(index)}
                className="w-full flex justify-between items-center p-5 text-left font-semibold text-slate-900 hover:bg-slate-50 transition"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-slate-500 shrink-0 ml-4 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Answer content */}
              <AnimatePresence mode="wait">
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <p className="p-5 pt-0 text-slate-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
