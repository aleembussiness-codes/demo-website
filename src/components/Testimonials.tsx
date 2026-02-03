import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote, User } from 'lucide-react';

const testimonials = [
    {
        id: 1,
        name: "Michael Roberts",
        initials: "MR",
        role: "Full Body Checkup",
        text: "The level of care I received was absolutely outstanding. The doctor was not only professional but really listened to my concerns. I felt safe and well-cared for throughout my consultation.",
        rating: 5,
        color: "bg-blue-100 text-blue-600"
    },
    {
        id: 2,
        name: "Jennifer Law",
        initials: "JL",
        role: "Pediatric Consultation",
        text: "Care here is exceptional. Dr. Smith made my daughter feel so comfortable during her treatment. The facilities are clean, modern, and very kid-friendly.",
        rating: 5,
        color: "bg-rose-100 text-rose-600"
    },
    {
        id: 3,
        name: "David Chen",
        initials: "DC",
        role: "Emergency Care",
        text: "Efficient, professional, and world-class. From booking the appointment to the final check-up, everything was seamless. Highly recommend this clinic to anyone.",
        rating: 5,
        color: "bg-amber-100 text-amber-600"
    }
];

const Testimonials = () => {
    const [current, setCurrent] = useState(0);

    const next = () => setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    const prev = () => setCurrent((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));

    return (
        <section id="testimonials" className="py-20 bg-slate-50 relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-16">
                    <span className="text-primary-600 font-semibold tracking-wide uppercase text-sm">Testimonials</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">What Our Patients Say</h2>
                </div>

                <div className="max-w-4xl mx-auto relative">
                    <AnimatePresence mode='wait'>
                        <motion.div
                            key={current}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.5 }}
                            className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-slate-100 text-center"
                        >
                            <div className="flex justify-center mb-6 text-primary-300">
                                <Quote size={48} />
                            </div>

                            <p className="text-lg md:text-2xl text-slate-700 italic leading-relaxed mb-8">
                                "{testimonials[current].text}"
                            </p>

                            <div className="flex justify-center items-center space-x-1 mb-6">
                                {[...Array(testimonials[current].rating)].map((_, i) => (
                                    <Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />
                                ))}
                            </div>

                            <div className="flex items-center justify-center gap-4">
                                {/* Replaced Image with Initials Avatar */}
                                <div className={`w-14 h-14 rounded-full flex items-center justify-center font-bold text-lg border-2 border-white shadow-sm ${testimonials[current].color}`}>
                                    {testimonials[current].initials}
                                </div>

                                <div className="text-left">
                                    <h4 className="font-bold text-slate-900">{testimonials[current].name}</h4>
                                    <p className="text-slate-500 text-sm">{testimonials[current].role}</p>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation Buttons */}
                    <div className="flex justify-center gap-4 mt-8 md:absolute md:top-1/2 md:w-full md:justify-between md:-ml-0 md:-mr-0 md:transform md:-translate-y-1/2 pointer-events-none">
                        {/* Creating a container for buttons to sit outside on desktop */}
                        <div className="md:w-[calc(100%+6rem)] md:-ml-12 flex justify-between pointer-events-auto w-full max-w-xs md:max-w-none">
                            <button
                                onClick={prev}
                                className="p-3 rounded-full bg-white shadow-lg text-slate-600 hover:text-primary-600 hover:scale-110 transition-all border border-slate-100"
                            >
                                <ChevronLeft size={24} />
                            </button>
                            <button
                                onClick={next}
                                className="p-3 rounded-full bg-white shadow-lg text-slate-600 hover:text-primary-600 hover:scale-110 transition-all border border-slate-100"
                            >
                                <ChevronRight size={24} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
