import React, { useState, useEffect } from 'react';
import { Menu, X, Calendar, Phone, Stethoscope } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-md shadow-md py-2' : 'bg-transparent py-4'
                }`}
        >
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex justify-between items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center space-x-2"
                    >
                        <div className="bg-primary-500 p-2 rounded-lg text-white">
                            <Stethoscope size={24} />
                        </div>
                        <span className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
                            Medi<span className="text-primary-600">Care</span>
                        </span>
                    </motion.div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        {['Home', 'Services', 'Doctors', 'Testimonials', 'Contact'].map((item, index) => (
                            <a
                                key={item}
                                href={`#${item.toLowerCase()}`}
                                className="text-slate-600 hover:text-primary-600 font-medium transition-colors"
                            >
                                {item}
                            </a>
                        ))}
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2.5 rounded-full font-medium flex items-center space-x-2 shadow-lg shadow-primary-500/30 transition-all"
                        >
                            <Calendar size={18} />
                            <span>Book Now</span>
                        </motion.button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-slate-600 hover:text-primary-600 p-2"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="md:hidden mt-4 bg-white rounded-2xl shadow-xl p-4 overflow-hidden"
                    >
                        <div className="flex flex-col space-y-4">
                            {['Home', 'Services', 'Doctors', 'Testimonials', 'Contact'].map((item) => (
                                <a
                                    key={item}
                                    href={`#${item.toLowerCase()}`}
                                    onClick={() => setIsOpen(false)}
                                    className="text-slate-600 hover:text-primary-600 font-medium py-2 px-4 hover:bg-slate-50 rounded-lg transition-colors"
                                >
                                    {item}
                                </a>
                            ))}
                            <button className="w-full bg-primary-600 text-white py-3 rounded-xl font-medium flex justify-center items-center space-x-2">
                                <Calendar size={18} />
                                <span>Book Appointment</span>
                            </button>
                        </div>
                    </motion.div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
