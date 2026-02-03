import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Heart, Brain, Bone, Eye, Baby, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: <Heart className="w-8 h-8" />,
    title: 'Cardiology',
    description: 'Expert care for your heart with advanced diagnostics and treatment plans tailored to you.',
    color: 'bg-rose-100 text-rose-600',
  },
  {
    icon: <Brain className="w-8 h-8" />,
    title: 'Neurology',
    description: 'Comprehensive care for neurological disorders with state-of-the-art brain mapping technology.',
    color: 'bg-indigo-100 text-indigo-600',
  },
  {
    icon: <Bone className="w-8 h-8" />,
    title: 'Orthopedics',
    description: 'Advanced treatments for bone and joint health, including minimally invasive surgeries.',
    color: 'bg-amber-100 text-amber-600',
  },
  {
    icon: <Eye className="w-8 h-8" />,
    title: 'Ophthalmology',
    description: 'Complete eye care services ranging from routine checkups to complex surgeries.',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    icon: <Baby className="w-8 h-8" />,
    title: 'Pediatrics',
    description: 'Compassionate care for your little ones, ensuring their healthy growth and development.',
    color: 'bg-teal-100 text-teal-600',
  },
  {
    icon: <Activity className="w-8 h-8" />,
    title: 'General checkup',
    description: 'Regular health screenings to monitor your well-being and catch issues early.',
    color: 'bg-green-100 text-green-600',
  },
];

const Services = () => {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary-600 font-semibold tracking-wide uppercase text-sm bg-primary-50 px-3 py-1 rounded-full"
          >
            Our Expertise
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-slate-900 mt-4 mb-6"
          >
            Specialized Medical Services
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 text-lg"
          >
            We offer a wide range of specialized medical services to ensure you receive the best possible care for your specific needs.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 group cursor-pointer"
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${service.color}`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-primary-600 transition-colors">
                {service.title}
              </h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                {service.description}
              </p>
              <div className="flex items-center text-primary-600 font-medium group-hover:gap-2 transition-all">
                <span>Learn more</span>
                <ArrowRight size={16} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
