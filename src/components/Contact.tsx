import React from 'react';
import { Clock, MapPin, Phone, Mail, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact = () => {
    return (
        <section id="contact" className="py-20 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-16">
                    <span className="text-primary-600 font-semibold tracking-wide uppercase text-sm bg-primary-50 px-3 py-1 rounded-full">
                        Visit Us
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4">
                        Contact & Location
                    </h2>
                </div>

                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Contact Info & Timings */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="lg:w-1/3 space-y-8"
                    >
                        {/* Timings */}
                        <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
                            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
                                <Clock className="text-primary-600 mr-2" />
                                Opening Hours
                            </h3>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center border-b border-slate-200 pb-3">
                                    <span className="text-slate-600 font-medium">Monday - Friday</span>
                                    <span className="text-slate-900 font-bold">8:00 AM - 9:00 PM</span>
                                </div>
                                <div className="flex justify-between items-center border-b border-slate-200 pb-3">
                                    <span className="text-slate-600 font-medium">Saturday</span>
                                    <span className="text-slate-900 font-bold">9:00 AM - 7:00 PM</span>
                                </div>
                                <div className="flex justify-between items-center pb-1">
                                    <span className="text-slate-600 font-medium">Sunday</span>
                                    <span className="text-slate-900 font-bold">10:00 AM - 4:00 PM</span>
                                </div>
                            </div>
                            <div className="mt-8">
                                <button className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold hover:bg-slate-800 transition-colors flex items-center justify-center space-x-2">
                                    <Phone size={18} />
                                    <span>Emergency: 911</span>
                                </button>
                            </div>
                        </div>

                        {/* Quick Contact */}
                        <div className="space-y-4">
                            <div className="flex items-center p-4 bg-white shadow-md rounded-2xl border border-slate-100">
                                <div className="bg-green-100 p-3 rounded-xl text-green-600 mr-4">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Appointment Line</p>
                                    <p className="text-lg font-bold text-slate-900">+1 (555) 123-4567</p>
                                </div>
                            </div>
                            <div className="flex items-center p-4 bg-white shadow-md rounded-2xl border border-slate-100">
                                <div className="bg-blue-100 p-3 rounded-xl text-blue-600 mr-4">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Email Us</p>
                                    <p className="text-lg font-bold text-slate-900">care@medicare.com</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Map */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="lg:w-2/3"
                    >
                        <div className="w-full h-full min-h-[400px] rounded-3xl overflow-hidden shadow-xl border border-slate-200 relative">
                            <iframe
                                title="Google Map"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387190.2799160891!2d-74.25987584510527!3d40.69767006338158!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sin!4v1647248148813!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen={true}
                                loading="lazy"
                                className="absolute inset-0 w-full h-full"
                            ></iframe>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
