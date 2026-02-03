import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Trophy, Users, Clock } from 'lucide-react';

const stats = [
  { icon: <Users size={32} />, value: '15k+', label: 'Happy Patients' },
  { icon: <Trophy size={32} />, value: '25+', label: 'Years Experience' },
  { icon: <CheckCircle2 size={32} />, value: '50+', label: 'Expert Doctors' },
  { icon: <Clock size={32} />, value: '24/7', label: 'Emergency Care' },
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-20">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-3xl md:text-4xl font-bold leading-tight">
              Why Patients Choose <br />
              <span className="text-primary-400">MediCare Hospital</span>
            </h2>
            <p className="text-slate-300 text-lg leading-relaxed">
              We understand that your health is your most valuable asset. That's why we've dedicated ourselves to providing the highest standard of medical care using cutting-edge technology and a compassionate approach.
            </p>

            <ul className="space-y-4">
              {[
                "Advanced Robotic Surgery Facilities",
                "World-Class Diagnostic Center",
                "Dedicated Intensive Care Units",
                "Patient-Centric Approach"
              ].map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i }}
                  className="flex items-center space-x-3 text-slate-200"
                >
                  <CheckCircle2 className="text-primary-400 w-5 h-5 flex-shrink-0" />
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>

            <button className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-lg shadow-primary-500/20">
              Learn More About Us
            </button>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-700/50 hover:border-primary-500/50 transition-all text-center group"
              >
                <div className="inline-flex p-3 bg-slate-700 rounded-xl text-primary-400 mb-4 group-hover:bg-primary-500/20 group-hover:text-primary-300 transition-colors">
                  {stat.icon}
                </div>
                <h3 className="text-3xl font-bold text-white mb-1">{stat.value}</h3>
                <p className="text-slate-400 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
