import React from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, Clock, Stethoscope, GraduationCap, Building2 } from 'lucide-react';

const DoctorProfile = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">

        <div className="flex flex-col md:flex-row items-start gap-12 bg-slate-50 rounded-3xl p-8 md:p-12 border border-slate-100 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-50 rounded-full blur-3xl -mr-16 -mt-16 opacity-50"></div>

          {/* Avatar / Identity Column */}
          <div className="w-full md:w-1/3 flex flex-col items-center text-center relative z-10">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="w-40 h-40 bg-gradient-to-br from-primary-100 to-white rounded-full flex items-center justify-center mb-6 shadow-inner border-4 border-white"
            >
              <Stethoscope size={64} className="text-primary-600" />
            </motion.div>

            <h2 className="text-3xl font-bold text-slate-900">Dr. Robert Smith</h2>
            <p className="text-primary-600 font-bold mb-4">MBBS, MD (General Medicine)</p>

            <div className="flex gap-2 mb-6">
              <span className="px-3 py-1 bg-white rounded-full text-xs font-semibold text-slate-600 border border-slate-200 shadow-sm">
                20+ Years Exp.
              </span>
              <span className="px-3 py-1 bg-white rounded-full text-xs font-semibold text-slate-600 border border-slate-200 shadow-sm">
                Gold Medalist
              </span>
            </div>

            <button className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold hover:bg-slate-800 transition-colors shadow-lg">
              Book Consultation
            </button>
          </div>

          {/* Info Column */}
          <div className="w-full md:w-2/3 relative z-10">
            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
              <Award className="text-primary-500 mr-2" />
              About The Doctor
            </h3>
            <p className="text-slate-600 leading-relaxed mb-8 text-lg">
              Dr. Robert Smith is a highly respected specialist with over two decades of clinical experience.
              Dedicated to providing holistic patient care, he focuses on accurate diagnosis and personalized treatment plans using the latest medical advancements.
              His approachable nature and commitment to patient education make him a preferred choice for families.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                <div className="flex items-center mb-3 text-primary-600">
                  <GraduationCap size={24} className="mr-2" />
                  <h4 className="font-bold">Education</h4>
                </div>
                <ul className="text-sm text-slate-600 space-y-2">
                  <li>• MBBS - City Medical College</li>
                  <li>• MD - National Institute of Health</li>
                  <li>• Fellowship in Advanced Care</li>
                </ul>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
                <div className="flex items-center mb-3 text-primary-600">
                  <Building2 size={24} className="mr-2" />
                  <h4 className="font-bold">Affiliations</h4>
                </div>
                <ul className="text-sm text-slate-600 space-y-2">
                  <li>• Member of Medical Council</li>
                  <li>• Senior Consultant at City Hospital</li>
                  <li>• Visiting Faculty at Med School</li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default DoctorProfile;
