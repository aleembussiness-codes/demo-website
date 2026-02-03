import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Phone, ShieldCheck, Heart, Activity, Stethoscope } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative bg-gradient-to-br from-slate-50 to-white pt-12 pb-20 md:pt-24 md:pb-32 overflow-hidden">

      {/* Abstract Background Shapes */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-teal-50 rounded-full blur-3xl opacity-60 z-0" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-blue-50 rounded-full blur-3xl opacity-60 z-0" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-12">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="md:w-1/2 space-y-8 text-center md:text-left"
          >
            <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100 mx-auto md:mx-0">
              <span className="flex items-center justify-center w-6 h-6 bg-primary-100 text-primary-600 rounded-full">
                <ShieldCheck size={14} />
              </span>
              <span className="text-sm font-medium text-slate-600">Trusted by 10,000+ Patients</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-slate-900 tracking-tight">
              Expert Care for <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-primary-400">
                A Healthier You
              </span>
            </h1>

            <p className="text-lg text-slate-600 leading-relaxed max-w-lg mx-auto md:mx-0">
              Personalized medical attention from Dr. Smith. We combine compassion with advanced medical practices to ensure your well-being.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-primary-500/30 flex items-center justify-center space-x-2 transition-all"
              >
                <Calendar className="w-5 h-5" />
                <span>Book Appointment</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white hover:bg-slate-50 text-slate-700 px-8 py-4 rounded-2xl font-bold shadow-md border border-slate-100 flex items-center justify-center space-x-2 transition-all"
              >
                <Phone className="w-5 h-5" />
                <span>+91 98765 43210</span>
              </motion.button>
            </div>

            <div className="flex items-center justify-center md:justify-start gap-8 pt-4 text-sm font-medium text-slate-500">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Accepting New Patients</span>
              </div>
            </div>
          </motion.div>

          {/* Right Abstract Visual (No Image) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:w-1/2 relative flex justify-center"
          >
            <div className="relative w-80 h-80 md:w-96 md:h-96">
              {/* Central Circle */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-50 to-white rounded-full shadow-2xl border-4 border-white flex items-center justify-center z-10">
                <Stethoscope size={120} className="text-primary-500 opacity-80" />
              </div>

              {/* Orbiting Elements */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 z-0"
              >
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white p-3 rounded-2xl shadow-lg">
                  <Heart className="text-rose-500 w-8 h-8" />
                </div>
                <div className="absolute top-1/2 -right-4 -translate-y-1/2 bg-white p-3 rounded-2xl shadow-lg">
                  <Activity className="text-blue-500 w-8 h-8" />
                </div>
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white p-3 rounded-2xl shadow-lg">
                  <ShieldCheck className="text-green-500 w-8 h-8" />
                </div>
              </motion.div>

              {/* Decorative Pulse */}
              <div className="absolute inset-0 border-2 border-primary-100 rounded-full animate-ping opacity-20"></div>
              <div className="absolute inset-4 border border-primary-200 rounded-full opacity-30"></div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
