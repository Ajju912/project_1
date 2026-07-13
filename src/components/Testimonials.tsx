import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { fadeInUp, staggerContainer } from '../lib/animations';

interface Testimonial {
  initials: string;
  name: string;
  company: string;
  stars: number;
  review: string;
}

const testimonials: Testimonial[] = [
  {
    initials: 'JW',
    name: 'James Wilson',
    company: 'CEO at TechStart',
    stars: 5,
    review:
      'KlickCard transformed how our team networks at conferences. We\'ve seen a 3x increase in follow-up meetings since switching from paper cards. The analytics dashboard alone is worth it.',
  },
  {
    initials: 'SP',
    name: 'Sarah Patel',
    company: 'Marketing Director at Bloom',
    stars: 5,
    review:
      'The NFC cards are a game-changer. I just tap my card on someone\'s phone and they have all my info. The look on people\'s faces when it works is priceless. Professional and impressive.',
  },
  {
    initials: 'MR',
    name: 'Michael Rodriguez',
    company: 'Freelance Consultant',
    stars: 5,
    review:
      'As a freelancer, first impressions matter. KlickCard gives me a polished, professional presence. I can update my portfolio links instantly and track who\'s viewing my profile.',
  },
];

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <motion.div
      variants={fadeInUp}
      className="bg-white rounded-2xl p-8 card-shadow border border-slate-100 relative"
    >
      {/* Quote icon */}
      <Quote className="absolute top-6 right-6 w-10 h-10 text-emerald-100" />

      {/* Star rating */}
      <div className="flex gap-1">
        {Array.from({ length: testimonial.stars }).map((_, i) => (
          <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
        ))}
      </div>

      {/* Review text */}
      <p className="text-slate-600 mt-4 leading-relaxed italic">
        &ldquo;{testimonial.review}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center gap-3 mt-6">
        <div className="w-12 h-12 rounded-full bg-gradient-primary text-white flex items-center justify-center font-bold text-sm">
          {testimonial.initials}
        </div>
        <div>
          <p className="font-semibold text-slate-900">{testimonial.name}</p>
          <p className="text-sm text-slate-500">{testimonial.company}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-advance carousel every 5 seconds (mobile only, but runs always — harmless on desktop)
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-16"
        >
          <motion.span
            variants={fadeInUp}
            className="inline-block text-emerald-600 font-semibold text-sm tracking-widest uppercase mb-3"
          >
            TESTIMONIALS
          </motion.span>
          <motion.h2
            variants={fadeInUp}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Loved by Professionals Worldwide
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="text-lg text-slate-600 max-w-2xl mx-auto"
          >
            See what our users have to say about their KlickCard experience.
          </motion.p>
        </motion.div>

        {/* Desktop: 3-column grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="hidden lg:grid grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial, i) => (
            <TestimonialCard key={i} testimonial={testimonial} />
          ))}
        </motion.div>

        {/* Mobile: single-card carousel */}
        <div className="lg:hidden">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <TestimonialCard
              key={activeIndex}
              testimonial={testimonials[activeIndex]}
            />
          </motion.div>

          {/* Dot indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  i === activeIndex
                    ? 'bg-emerald-500 w-8'
                    : 'bg-slate-300 hover:bg-slate-400'
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
