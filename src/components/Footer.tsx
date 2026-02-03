import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

          {/* Brand Column */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white tracking-tight">
              Medi<span className="text-primary-500">Care</span>
            </h2>
            <p className="text-slate-400 leading-relaxed">
              Providing world-class healthcare with a focus on patient comfort and safety. Your health is our top priority.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="bg-slate-800 p-2 rounded-lg hover:bg-primary-600 hover:text-white transition-all transform hover:-translate-y-1"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6">Quick Links</h3>
            <ul className="space-y-4">
              {['About Us', 'Services', 'Our Doctors', 'Book Appointment', 'Contact'].map((item) => (
                <li key={item}>
                  <a href="#" className="flex items-center group hover:text-primary-400 transition-colors">
                    <ArrowRight size={16} className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6">Services</h3>
            <ul className="space-y-4">
              {['Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics', 'Dental Care'].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-primary-400 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6">Contact Us</h3>
            <ul className="space-y-6">
              <li className="flex items-start">
                <MapPin className="text-primary-500 mt-1 mr-3 shrink-0" size={20} />
                <span>123 Medical Center Dr,<br />Healthcare City, NY 10001</span>
              </li>
              <li className="flex items-center">
                <Phone className="text-primary-500 mr-3 shrink-0" size={20} />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center">
                <Mail className="text-primary-500 mr-3 shrink-0" size={20} />
                <span>contact@medicare.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-800 pt-8 mt-8 text-center text-sm text-slate-500 flex flex-col md:flex-row justify-between items-center">
          <p>&copy; {currentYear} MediCare. All rights reserved.</p>
          <div className="space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
